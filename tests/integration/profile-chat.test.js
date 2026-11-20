import test from "node:test";
import assert from "node:assert/strict";
import { createProfileChat } from "../../js/app/product/profileChat.js";
import { createProductSession } from "../../js/app/product/productSession.js";
import { createLocalArchive } from "../../js/services/product/localArchive.js";

function setup() {
  const values = new Map();
  let sequence = 0;
  const archive = createLocalArchive({
    storage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); }, removeItem: key => { values.delete(key); } },
    now: () => "2026-11-20T08:00:00.000Z", makeId: () => `record-${++sequence}`,
  });
  const a = archive.upsertProfile({ input: { name: "档案甲", birthDate: "1998-09-11", birthTime: "00:30", gender: "male", trueSolarTime: false, targetYear: 2026 } });
  const b = archive.upsertProfile({ input: { name: "档案乙", birthDate: "1992-02-04", birthTime: "18:00", gender: "female", trueSolarTime: false, targetYear: 2026 } });
  return { archive, a, b };
}
function factory(options = {}) {
  const instances = [];
  const create = payload => {
    const store = {
      currentInput: { ...payload.input },
      chatState: { question: "", loading: false, error: "", messages: payload.history.messages.slice(-8).map(({ question, answer }) => ({ question, answer })) },
    };
    const session = {
      store, payload, busy: () => store.chatState.loading,
      async ask(question) {
        store.chatState = { ...store.chatState, question, loading: true, error: "" };
        payload.onChange({ streaming: true });
        if (options.wait) await options.wait();
        if (options.reject) throw new Error("模拟网络失败");
        if (options.error) store.chatState = { ...store.chatState, loading: false, error: "模拟生成失败" };
        else store.chatState = { question: "", loading: false, error: "", messages: [...store.chatState.messages, { question, answer: options.answer ?? `${payload.input.name} / ${payload.input.birthDate} / ${question}` }].slice(-8) };
        payload.onChange();
        return store.chatState;
      },
    };
    instances.push(session);
    return session;
  };
  return { create, instances };
}

test("程序内容与未知JSON不作为成功问答写入历史，旧回答仍保留", async () => {
  for (const answer of ['```js\nconst rawFactPack = {};\n```', '{"debug":{"value":1}}', '{"answer":']) {
    const { archive, a } = setup();
    archive.appendMessage(a.id, { question: "旧问题", answer: "旧回答供复核" });
    const chat = createProfileChat({ archive, sessionFactory: factory({ answer }).create });
    chat.select(a.id);
    const result = await chat.ask("新问题");
    assert.match(result.error, /未能整理/);
    assert.equal(archive.get(a.id).messages.length, 1);
    assert.deepEqual(result.messages, [{ question: "旧问题", answer: "旧回答供复核" }]);
    assert.equal(chat.busy(), false);
  }
});

test("可识别的旧式JSON回答保留原始记录，由展示层转换为正文", async () => {
  const { archive, a } = setup();
  const answer = JSON.stringify({ answer: "主断倾向需结合实际记录复核。" });
  const chat = createProfileChat({ archive, sessionFactory: factory({ answer }).create });
  chat.select(a.id);
  const result = await chat.ask("新问题");
  assert.equal(result.error, "");
  assert.equal(archive.get(a.id).messages.at(-1).answer, answer);
});

test("未选已保存档案不能提问，示例对象和不存在ID不能绕过选择", async () => {
  const { archive } = setup();
  const f = factory();
  const chat = createProfileChat({ archive, sessionFactory: f.create });
  assert.equal(chat.getProfile(), null);
  assert.equal(chat.getSession(), null);
  assert.equal(chat.busy(), false);
  assert.deepEqual(chat.messages(), []);
  await assert.rejects(chat.ask("看看婚期"), { code: "PROFILE_CHAT_NO_SELECTION" });
  assert.throws(() => chat.select({ input: { birthDate: "1998-09-11" } }), { code: "PROFILE_CHAT_NO_SELECTION" });
  assert.throws(() => chat.select("unsaved-example"), /未找到/);
  assert.equal(f.instances.length, 0);
});

test("两份档案的输入、问答和实例隔离，复选只恢复近8轮上下文并展示全部历史", async () => {
  const { archive, a, b } = setup();
  for (let i = 0; i < 10; i++) archive.appendMessage(a.id, { question: `甲旧问题${i}`, answer: `甲旧回答${i}` });
  archive.appendMessage(b.id, { question: "乙旧问题", answer: "乙旧回答" });
  const f = factory();
  const locations = { cities: [] };
  const chat = createProfileChat({ archive, locations, sessionFactory: f.create });
  chat.select(a.id);
  const first = chat.getSession();
  assert.equal(first.payload.locations, locations);
  assert.equal(first.payload.history.messages.length, 8);
  assert.equal(first.store.chatState.messages[0].question, "甲旧问题2");
  assert.equal(chat.messages().length, 10);
  await chat.ask("甲的新问题");
  assert.equal(archive.get(a.id).messages.length, 11);
  chat.select(b.id);
  assert.notEqual(chat.getSession(), first);
  assert.equal(chat.getSession().store.currentInput.birthDate, "1992-02-04");
  assert.equal(chat.getSession().store.chatState.messages[0].answer, "乙旧回答");
  assert.equal(chat.messages().length, 1);
  await chat.ask("乙的新问题");
  assert.match(archive.get(b.id).messages.at(-1).answer, /档案乙 \/ 1992-02-04/);
  assert.equal(archive.get(a.id).messages.length, 11);
  chat.select(a.id);
  assert.notEqual(chat.getSession(), first);
  assert.equal(chat.getSession().store.chatState.messages.length, 8);
  assert.equal(chat.getSession().store.chatState.messages.at(-1).question, "甲的新问题");
  assert.equal(chat.messages().length, 11);
  const detached = chat.getProfile(); detached.input.name = "外部改动";
  assert.equal(chat.getSession().store.currentInput.name, "档案甲");
});

test("提问锁住切档、清选中和并发请求，回答只写入启动时的档案", async () => {
  const { archive, a, b } = setup();
  let complete;
  const promise = new Promise(resolve => { complete = resolve; });
  const f = factory({ wait: () => promise });
  const chat = createProfileChat({ archive, sessionFactory: f.create });
  chat.select(a.id);
  const asking = chat.ask("开始请求");
  assert.equal(chat.busy(), true);
  assert.throws(() => chat.select(b.id), { code: "PROFILE_CHAT_BUSY" });
  assert.throws(() => chat.clearSelection(), { code: "PROFILE_CHAT_BUSY" });
  assert.throws(() => chat.forgetProfile(a.id), { code: "PROFILE_CHAT_BUSY" });
  assert.throws(() => chat.forgetProfile(b.id), { code: "PROFILE_CHAT_BUSY" });
  await assert.rejects(chat.ask("第二个请求"), { code: "PROFILE_CHAT_BUSY" });
  complete(); await asking;
  assert.equal(chat.busy(), false);
  assert.equal(archive.get(a.id).messages.length, 1);
  assert.equal(archive.get(b.id).messages.length, 0);
  chat.clearSelection();
  assert.equal(chat.getProfile(), null);
  assert.equal(chat.getSession(), null);
  assert.deepEqual(chat.messages(), []);
  assert.equal(archive.get(a.id).messages.length, 1, "清选择不删除档案或历史");
});

test("保存失败保留临时回答供复制，切档不串入其他档案且复选可继续使用", async () => {
  const { archive: real, a, b } = setup();
  let failSave = true;
  const archive = {
    get: id => real.get(id),
    appendMessage(id, value) { if (failSave) throw new Error("存储空间不足"); return real.appendMessage(id, value); },
  };
  const f = factory();
  const chat = createProfileChat({ archive, sessionFactory: f.create });
  chat.select(a.id);
  const failed = await chat.ask("未保存的问题");
  assert.equal(failed.error, "");
  assert.match(failed.saveError, /未保存.*存储空间不足/);
  assert.equal(real.get(a.id).messages.length, 0);
  assert.equal(chat.messages()[0].unsaved, true);
  assert.match(chat.messages()[0].answer, /未保存的问题/);
  chat.select(b.id);
  assert.deepEqual(chat.messages(), []);
  chat.select(a.id);
  assert.equal(chat.getSession().store.chatState.messages[0].question, "未保存的问题");
  assert.equal(chat.messages()[0].unsaved, true);
  failSave = false;
  const success = await chat.ask("后续成功的问题");
  assert.equal(success.saveError, undefined);
  assert.equal(real.get(a.id).messages.length, 1);
  assert.equal(chat.messages()[0].question, "未保存的问题");
  assert.equal(chat.messages()[1].question, "后续成功的问题");
  assert.equal(chat.messages()[1].unsaved, undefined);
});

test("生成失败不重复保存旧回答，已删除档案不再产生新请求，过期会话通知不污染当前页面", async () => {
  const { archive, a, b } = setup();
  archive.appendMessage(a.id, { question: "旧问题", answer: "旧回答" });
  const f = factory({ error: true });
  const events = [];
  const chat = createProfileChat({ archive, sessionFactory: f.create, onChange: event => events.push(event) });
  chat.select(a.id);
  const old = chat.getSession();
  const failed = await chat.ask("新问题");
  assert.match(failed.error, /生成失败/);
  assert.equal(archive.get(a.id).messages.length, 1);
  chat.select(b.id);
  const count = events.length;
  old.payload.onChange({ fromOld: true });
  assert.equal(events.length, count);
  archive.deleteProfile(b.id);
  await assert.rejects(chat.ask("不应发送"), /未找到/);
  assert.equal(chat.busy(), false);
});

test("明确清除选中档案后丢弃其临时回答，删除再导入同ID也不会复活", async () => {
  const { archive: real, a } = setup();
  const backup = { version: 1, profiles: [real.get(a.id)] };
  const archive = { get: id => real.get(id), appendMessage() { throw new Error("模拟写入失败"); } };
  const chat = createProfileChat({ archive, sessionFactory: factory().create });
  chat.select(a.id);
  await chat.ask("不应复活的临时问题");
  assert.equal(chat.messages()[0].unsaved, true);
  real.deleteProfile(a.id);
  chat.clearSelection();
  real.importData(backup);
  chat.select(a.id);
  assert.deepEqual(chat.messages(), []);
  assert.deepEqual(chat.getSession().store.chatState.messages, []);
  assert.deepEqual(real.get(a.id).messages, []);
});

test("忘记非当前档案只清该档临时回答，删除后恢复同ID不复活且不打断另一档", async () => {
  const { archive: real, a, b } = setup();
  const backup = { version: 1, profiles: [real.get(a.id)] };
  const archive = { get: id => real.get(id), appendMessage() { throw new Error("模拟写入失败"); } };
  const chat = createProfileChat({ archive, sessionFactory: factory().create });
  chat.select(a.id);
  await chat.ask("A 的临时问题");
  chat.select(b.id);
  await chat.ask("B 的临时问题");
  const bSession = chat.getSession();
  real.deleteProfile(a.id);
  chat.forgetProfile(a.id);
  assert.equal(chat.getProfile().id, b.id);
  assert.equal(chat.getSession(), bSession);
  assert.equal(chat.messages()[0].question, "B 的临时问题");
  real.importData(backup);
  chat.select(a.id);
  assert.deepEqual(chat.messages(), []);
  assert.deepEqual(chat.getSession().store.chatState.messages, []);
  chat.select(b.id);
  chat.forgetProfile(b.id);
  assert.equal(chat.getProfile(), null);
  assert.equal(chat.getSession(), null);
  assert.deepEqual(chat.messages(), []);
  assert.equal(real.get(b.id).input.name, "档案乙", "忘记会话不删除保存的档案");
});

test("排盘页另一个session变化不会改变已选档问答上下文，异常抛出后也能解除忙碌", async () => {
  const { archive, a } = setup();
  const main = factory().create({ input: { ...a.input }, history: { messages: [] }, onChange() {} });
  const f = factory({ reject: true });
  const chat = createProfileChat({ archive, sessionFactory: f.create });
  chat.select(a.id);
  assert.notEqual(chat.getSession(), main);
  main.store.currentInput.birthDate = "2000-01-01";
  assert.equal(chat.getSession().store.currentInput.birthDate, "1998-09-11");
  await assert.rejects(chat.ask("模拟异常"), /网络失败/);
  assert.equal(chat.busy(), false);
  assert.equal(chat.getSession().store.chatState.loading, false);
  chat.clearSelection();
  assert.equal(archive.get(a.id).messages.length, 0);
});

test("真实1998已保存档案的婚期复核沿用完整年限，且不调用外部AI", async t => {
  const { archive, a } = setup();
  const fetch = t.mock.method(globalThis, "fetch", () => { throw new Error("本地婚期复核不应联网"); });
  const chartPage = createProductSession({ input: { ...a.input, birthDate: "1992-02-04", gender: "female", targetYear: 2035 } });
  const chat = createProfileChat({ archive });
  chat.select(a.id);
  assert.notEqual(chat.getSession(), chartPage);
  const result = await chat.ask("这个人一生什么时候结婚？");
  assert.equal(result.error, "");
  assert.equal(result.saveError, undefined);
  assert.match(result.messages.at(-1).answer, /从 2014 年逐年复核/);
  assert.match(result.messages.at(-1).answer, /既往婚史复核[\s\S]*未来婚恋窗口/);
  assert.match(archive.get(a.id).messages[0].answer, /从 2014 年逐年复核/);
  assert.equal(chat.getSession().store.currentInput.birthDate, "1998-09-11");
  assert.equal(chartPage.store.currentInput.birthDate, "1992-02-04");
  assert.equal(fetch.mock.callCount(), 0);
});
