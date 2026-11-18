import test from "node:test";
import assert from "node:assert/strict";
import { buildBaziWorkspace } from "../../js/application/baziWorkspace.js";
import { createChatActions } from "../../js/app/chatActions.js";
import { getCurrentTransitSelection } from "../../js/domain/transit/currentTransitSelection.js";
import { setActiveLicense } from "../../js/services/activation/licenseState.js";
import { collectLifetimeTimingCases } from "../../js/application/lifetimeTimingReview.js";

test("婚期问答覆盖完整既往、区分未来，并能复核指定婚史年份", async (t) => {
  const currentYear = getCurrentTransitSelection().targetYear;
  const state = buildBaziWorkspace({ input: {
    birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false,
    targetYear: currentYear + 9,
  } });
  const store = { state, currentInput: state.input, chatState: { messages: [] } };
  setActiveLicense({ tier: "pro" });
  t.after(() => setActiveLicense(null));
  const fetch = t.mock.method(globalThis, "fetch", () => {
    throw new Error("婚期复核不应请求外部 AI");
  });
  const { askAiQuestion } = createChatActions({ store, renderBaseOnly() {} });
  async function ask(question) {
    await askAiQuestion(question);
    assert.equal(store.chatState.error, "");
    const message = store.chatState.messages.at(-1);
    assert.equal(message.question, question);
    return message.answer;
  }

  const whole = await ask("这个人一生什么时候结婚？");
  assert.match(whole, /从 2014 年逐年复核/);
  assert.match(whole, /既往婚史复核[\s\S]*未来婚恋窗口/);

  const history = await ask("我是哪年结婚的？");
  assert.match(history, new RegExp(`2014 年逐年复核至 ${currentYear} 年`));
  assert.doesNotMatch(history, /未来婚恋窗口/);
  for (const match of history.matchAll(/\*\*(\d{4}) 年/g)) {
    assert.ok(Number(match[1]) <= currentYear);
  }

  const selected = await ask("是不是 2024 年结的婚？");
  assert.match(selected, /2024 年 甲辰｜关系推进候选/);
  assert.match(selected, /婚期证据仍不足/);
  assert.doesNotMatch(selected, /2033 年|2036 年/);

  const divorced = await ask("我已经离婚了，帮我看看哪年结婚的？");
  assert.match(divorced, /既往婚史复核/);
  assert.doesNotMatch(divorced, /未来婚恋窗口/);

  const future = await ask("我还没结婚，未来哪年结婚？");
  assert.match(future, /未来婚恋窗口/);
  assert.doesNotMatch(future, /既往婚史复核/);

  const thisYear = await ask("今年会结婚吗？");
  assert.match(thisYear, new RegExp(`本次核对 ${currentYear} 年`));
  assert.doesNotMatch(thisYear, new RegExp(`本次核对 ${state.input.targetYear} 年`));

  const majorEvents = await ask("这个人一生什么时候会出什么大事？");
  assert.match(majorEvents, /从 1998 年逐年比较至 2107 年/);
  assert.match(majorEvents, /既往应期复核[\s\S]*当前流年复核[\s\S]*未来应期候选/);
  assert.match(majorEvents, /事业与官职/);
  assert.match(majorEvents, /财富与现金流/);

  const birthHistory = await ask("这个人哪年生的孩子？");
  assert.match(birthHistory, /子女与后辈/);
  assert.match(birthHistory, /怀孕或出生年份需以实际记录确认/);
  assert.doesNotMatch(birthHistory, /未来应期候选/);
  const afterOldLimit = await ask("2070 年事业有没有大变动？");
  assert.match(afterOldLimit, /2070 年 庚寅｜事业与官职/);
  assert.doesNotMatch(afterOldLimit, /\*\*(?!2070)\d{4} 年/);
  const lastYear = await ask("2107 年事业有什么变动？");
  assert.match(lastYear, /2107 年 丁卯｜事业与官职/);
  assert.equal(fetch.mock.callCount(), 0);
});

test("逐年比较从出生开始，并保留旧年龄上限之外的大运年度", () => {
  const workspace = buildBaziWorkspace({ input: {
    birthDate: "1949-10-01", birthTime: "00:00", gender: "male",
  } });
  const review = collectLifetimeTimingCases({
    workspace, domains: ["study", "marriage"], currentYear: 2026, marriageOnly: true,
  });
  assert.ok(review.lastYear > 2026);
  const studyYears = review.cases.find(({ domain }) => domain === "study").timeline.map(({ year }) => year);
  assert.deepEqual(studyYears, Array.from({ length: review.lastYear - 1949 + 1 }, (_, i) => 1949 + i));
  const marriage = review.cases.find(({ domain }) => domain === "relationship");
  assert.equal(marriage.timeline[0].year, 1965);
  assert.equal(marriage.timeline.at(-1).year, review.lastYear);
});
