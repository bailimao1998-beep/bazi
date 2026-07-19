import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  classifyPixelElement,
  analyzeAvatarPixels,
  isMonochromeAvatar,
} from "../../js/domain/avatar/avatarColorAnalysis.js";
import {
  tenGodOfElement,
  resolveTaijiPoint,
  computeTenGodShares,
  evaluateDomainCondition,
  buildAvatarLocalReport,
  ZONE_GUA_ORDER,
} from "../../js/domain/avatar/buildAvatarLocalReport.js";
import { buildAvatarAiPrompt } from "../../js/services/ai/avatar/buildAvatarAiPrompt.js";
import {
  AVATAR_AUTO_RECOGNITION_RULES,
  buildAvatarRecognitionPrompt,
  buildAvatarRuleVerificationPrompt,
  parseRecognitionMatches,
  parseRecognitionHits,
  parseRecognitionObservations,
  parseVerifiedRuleMatches,
} from "../../js/services/ai/avatar/buildAvatarRecognitionPrompt.js";
import { buildAvatarReviewReport } from "../../js/domain/avatar/buildAvatarReviewReport.js";
import { buildAvatarReadingReport } from "../../js/domain/avatar/buildAvatarReadingReport.js";
import { AVATAR_RULE_PACK } from "../../js/generated/avatarRuleBundle.js";

/* 构造纯色图：width×height 全填一种颜色 */
function solidPixels(r, g, b, width = 30, height = 30) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i += 1) {
    data[i * 4] = r; data[i * 4 + 1] = g; data[i * 4 + 2] = b; data[i * 4 + 3] = 255;
  }
  return { width, height, data };
}

test("颜色归类依书口径：白金红火黄土绿木黑蓝水", () => {
  assert.equal(classifyPixelElement(250, 250, 250).element, "金");
  assert.equal(classifyPixelElement(200, 30, 30).element, "火");
  assert.equal(classifyPixelElement(160, 60, 200).element, "火"); // 紫
  assert.equal(classifyPixelElement(220, 180, 40).element, "土");
  assert.equal(classifyPixelElement(40, 160, 60).element, "木");
  assert.equal(classifyPixelElement(30, 60, 200).element, "水"); // 蓝
  assert.equal(classifyPixelElement(10, 10, 10).element, "水"); // 黑
});

test("单色统御须排除显著第二主色，夜景背景不能压掉人物颜色", () => {
  const width = 20;
  const height = 20;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let index = 0; index < width * height; index += 1) {
    const offset = index * 4;
    const [r, g, b] = index < 380 ? [20, 50, 120] : [200, 45, 35];
    data[offset] = r;
    data[offset + 1] = g;
    data[offset + 2] = b;
    data[offset + 3] = 255;
  }
  const mixedNight = analyzeAvatarPixels({ width, height, data });
  assert.ok(mixedNight.elementShares.水 >= 0.9);
  assert.ok(mixedNight.elementShares.火 >= 0.04);
  assert.equal(isMonochromeAvatar(mixedNight), false);
  assert.equal(isMonochromeAvatar(analyzeAvatarPixels(solidPixels(20, 50, 120))), true);
});

test("头像用户侧断语不暴露书页编号", () => {
  const report = buildAvatarLocalReport({
    gender: "male",
    ownPhoto: false,
    colorAnalysis: analyzeAvatarPixels(solidPixels(20, 50, 120)),
  });
  assert.doesNotMatch(JSON.stringify(report), /书p\d+/);
});

test("太极点三定法：男图金、女图水、本人照土", () => {
  assert.equal(resolveTaijiPoint({ gender: "male", ownPhoto: false }).element, "金");
  assert.equal(resolveTaijiPoint({ gender: "female", ownPhoto: false }).element, "水");
  assert.equal(resolveTaijiPoint({ gender: "male", ownPhoto: true }).element, "土");
  assert.equal(resolveTaijiPoint({ gender: "female", ownPhoto: true }).element, "土");
});

test("十神定位：以太极点为我（男金：火克我=官杀，木我克=财）", () => {
  assert.equal(tenGodOfElement("金", "火"), "官杀");
  assert.equal(tenGodOfElement("金", "木"), "财");
  assert.equal(tenGodOfElement("金", "土"), "印");
  assert.equal(tenGodOfElement("金", "水"), "食伤");
  assert.equal(tenGodOfElement("金", "金"), "比劫");
});

test("九宫落图顺序：巽离坤/震中兑/艮坎乾", () => {
  assert.deepEqual(ZONE_GUA_ORDER, ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"]);
});

test("红图男命：官杀主色断语+离宫无色克宫误报", () => {
  const analysis = analyzeAvatarPixels(solidPixels(200, 30, 30));
  assert.equal(analysis.yinYang, "阴"); // 深红亮度低
  const report = buildAvatarLocalReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
  });
  const joined = report.verdicts.map((v) => v.text).join("\n");
  assert.match(joined, /太极点五行是金/);
  assert.match(joined, /官杀/);
  assert.match(joined, /事业、工作/);
  /* 红(火)克兑/乾(金)：书口径色克宫应报之 */
  assert.match(joined, /色克宫/);
});

test("九宫颜色图展示与本地色宫断法使用同一套关系", () => {
  const analysis = analyzeAvatarPixels(solidPixels(200, 30, 30));
  const report = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
  });
  const qian = report.palaceReadings.find((item) => item.gua === "乾");
  const xun = report.palaceReadings.find((item) => item.gua === "巽");
  assert.equal(qian.colorInfo.element, "火");
  assert.equal(qian.colorInfo.palaceElement, "金");
  assert.equal(qian.colorInfo.relation, "火色克金宫");
  assert.equal(qian.colorInfo.relationType, "相克：色克宫");
  assert.deepEqual(qian.colorInfo.taijiRelation, { relation: "火克金", tenGod: "官杀" });
  assert.equal(xun.colorInfo.relation, "木宫生火色（气向外泄）");
  assert.equal(xun.colorInfo.relationType, "相生：宫生色（泄）");
  assert.match(qian.colorInfo.brightnessLabel, /偏暗|明暗适中|较明/);
  assert.equal(qian.palaceInfo.wuxing, "阳金");
  assert.match(qian.palaceInfo.direction, /西北/);
});

test("九宫颜色教学完整展示宫克色关系", () => {
  const analysis = analyzeAvatarPixels(solidPixels(220, 180, 40));
  const report = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
  });
  const xun = report.palaceReadings.find((item) => item.gua === "巽");
  assert.equal(xun.colorInfo.relation, "木宫克土色");
  assert.equal(xun.colorInfo.relationType, "相克：宫克色");
  assert.match(xun.colorInfo.relationGuide, /宫克色/);
});

test("九宫关系图结论区只显示实际断事，不把太极关系伪装成断语", () => {
  const workbenchSource = readFileSync(new URL("../../js/ui/avatar/avatarWorkbench.js", import.meta.url), "utf8");
  assert.match(workbenchSource, /本宫断/);
  assert.match(workbenchSource, /补断/);
  assert.match(workbenchSource, /conciseColorVerdict/);
  assert.doesNotMatch(workbenchSource, /label: "太极断"/);
  assert.match(workbenchSource, /avatar-relation-conclusions/);
});

test("领域断语条件求值：可判则判、不可判返回null跳过", () => {
  const context = {
    gender: "male", ownPhoto: false,
    tenGodShares: { 财: 0.3, 官杀: 0.05, 比劫: 0.2, 食伤: 0.1, 印: 0.1 },
    yinYang: "阳", selectedObjectNames: ["龙（腾龙）"],
  };
  assert.equal(evaluateDomainCondition({ gender: "male" }, context), true);
  assert.equal(evaluateDomainCondition({ gender: "female" }, context), false);
  assert.equal(evaluateDomainCondition({ tenGodStrong: "财" }, context), true);
  assert.equal(evaluateDomainCondition({ tenGodWeak: "官杀" }, context), true);
  assert.equal(evaluateDomainCondition({ tenGod: "官杀/印" }, context), false);
  assert.equal(evaluateDomainCondition({ object: "龙" }, context), true);
  assert.equal(evaluateDomainCondition({ palaceBroken: "兑" }, context), null);
});

test("物体断语勾选直查书库并入断语", () => {
  const someRule = AVATAR_RULE_PACK.objects.rules[0];
  const analysis = analyzeAvatarPixels(solidPixels(240, 240, 240));
  const report = buildAvatarLocalReport({
    gender: "female", ownPhoto: false, colorAnalysis: analysis,
    selectedObjectIds: [someRule.id],
  });
  const joined = report.verdicts.map((v) => v.text).join("\n");
  assert.ok(joined.includes(someRule.object));
});

test("识图提示词：AI只认物、只输出编号JSON、宁缺勿滥", () => {
  const rules = AVATAR_RULE_PACK.objects.rules;
  const prompt = buildAvatarRecognitionPrompt(rules);
  assert.match(prompt.system, /只输出JSON/);
  assert.match(prompt.system, /宁缺勿滥/);
  assert.ok(prompt.user.includes(`1.${rules[0].object}`));
  /* 解析：标准JSON、越界编号丢弃、去重 */
  assert.deepEqual(
    parseRecognitionHits(`{"hits":[1,2,1,99999]}`, rules),
    [rules[0].id, rules[1].id],
  );
  /* 解析：非纯JSON返回也能兜底提数字 */
  assert.deepEqual(parseRecognitionHits(`识别结果 {"hits": [3]} 完毕`, rules), [rules[2].id]);
  assert.deepEqual(parseRecognitionHits(`{"hits":[{"id":2,"confidence":0.98}]}`, rules), [rules[1].id]);
  assert.deepEqual(
    parseRecognitionMatches(`{"hits":[{"id":2,"evidence":"画面左侧有清晰物体"}]}`, rules),
    [{ id: rules[1].id, evidence: "画面左侧有清晰物体" }],
  );
  assert.deepEqual(
    parseRecognitionMatches(`{"hits":[{"id":2,"evidence":"画面上方有清晰物体","zone":"离"}]}`, rules),
    [{ id: rules[1].id, evidence: "画面上方有清晰物体", zone: "离" }],
  );
  assert.deepEqual(parseRecognitionHits("看不懂", rules), []);
});

test("头像解读报告给出命中物象的主断、象义与成立条件", () => {
  const rule = AVATAR_RULE_PACK.objects.rules.find((entry) => entry.id === "obj_crescent_moon");
  const report = buildAvatarReviewReport({
    observations: ["夜空", "月牙"],
    colorAnalysis: analyzeAvatarPixels(solidPixels(40, 80, 180)),
    confirmedRuleIds: [rule.id],
    matchEvidenceById: { [rule.id]: "画面上方有清晰月牙" },
  });
  assert.deepEqual(report.facts, ["夜空", "月牙"]);
  assert.equal(report.cards.length, 1);
  assert.match(report.cards[0].visibleEvidence, /月牙/);
  assert.match(report.cards[0].condition, /画面中/);
  assert.match(report.cards[0].result, /不圆满/);
  assert.match(report.cards[0].symbolism, /凶象/);
  assert.equal(report.palaceCards.length, 9);
  assert.match(report.palaceCards.find((card) => card.title.startsWith("乾宫")).symbolism, /父亲/);
});

test("头像解读的领域断事必须经过第二轮画面核验才显示", () => {
  const hair = AVATAR_RULE_PACK.objects.rules.find((entry) => entry.id === "obj_wavy_hair");
  const report = buildAvatarReviewReport({
    colorAnalysis: analyzeAvatarPixels(solidPixels(40, 160, 60)),
    confirmedRuleIds: [hair.id],
    gender: "male",
    ownPhoto: false,
  });
  assert.match(report.cards[0].result, /感情婚姻不稳定/);
  assert.equal(report.domainCards.length, 0);
  assert.ok(report.domainCandidates.some((card) => /感情婚姻·桃花/.test(card.title)));
  assert.ok(report.domainCandidates.every((card) => card.verificationRequirement));
  const verified = buildAvatarReviewReport({
    colorAnalysis: analyzeAvatarPixels(solidPixels(40, 160, 60)),
    confirmedRuleIds: [hair.id], gender: "male", ownPhoto: false,
    verifiedDomainRuleIds: [report.domainCandidates[0].id],
    domainEvidenceById: { [report.domainCandidates[0].id]: "画面条件完整可见" },
  });
  assert.equal(verified.domainCards.length, 1);
  assert.match(verified.domainCards[0].visibleEvidence, /完整可见/);
});

test("第二轮核验提示词只允许命中完整画面条件", () => {
  const candidates = [{ id: "rule_hand", verificationRequirement: "两只手掌明显相合，作合十状" }];
  const prompt = buildAvatarRuleVerificationPrompt(candidates);
  assert.match(prompt.system, /单手当成双手合十/);
  assert.deepEqual(
    parseVerifiedRuleMatches('{"hits":[{"id":"rule_hand","evidence":"两只手掌相合"},{"id":"bad"}]}', candidates),
    [{ id: "rule_hand", evidence: "两只手掌相合" }],
  );
});

test("自动识图只匹配可见物体，颜色态和背景断语留给人工复核", () => {
  assert.ok(AVATAR_AUTO_RECOGNITION_RULES.some((rule) => rule.id === "obj_crescent_moon"));
  assert.ok(!AVATAR_AUTO_RECOGNITION_RULES.some((rule) => rule.id === "obj_night_impure_dark"));
  assert.ok(!AVATAR_AUTO_RECOGNITION_RULES.some((rule) => rule.id === "obj_bg_dark_messy"));
  assert.deepEqual(
    parseRecognitionObservations('{"observations":["夜空","两只坐着的猫","月牙"],"hits":[]}'),
    ["夜空", "两只坐着的猫", "月牙"],
  );
});

test("命像合参：身强日主遇泄耗主色=养人，遇帮扶主色=相悖换图", () => {
  const dark = analyzeAvatarPixels(solidPixels(30, 60, 200)); // 蓝=水
  const strongJin = { dayStem: "辛", dayElement: "金", strengthLevel: "strong" };
  const fit = buildAvatarLocalReport({ gender: "male", colorAnalysis: dark, bazi: strongJin });
  const fitText = fit.verdicts.filter((v) => v.group === "命像合参").map((v) => v.text).join("\n");
  assert.match(fitText, /辛金日主，强弱初判身强/);
  assert.match(fitText, /正合命局.*此像养人/); // 身强金遇水=泄，合
  const white = analyzeAvatarPixels(solidPixels(250, 250, 250)); // 白=金帮身
  const clash = buildAvatarLocalReport({ gender: "male", colorAnalysis: white, bazi: strongJin });
  const clashText = clash.verdicts.filter((v) => v.group === "命像合参").map((v) => v.text).join("\n");
  assert.match(clashText, /相悖.*换图可往/);
  /* 不给bazi则无此组 */
  const none = buildAvatarLocalReport({ gender: "male", colorAnalysis: dark });
  assert.equal(none.verdicts.some((v) => v.group === "命像合参"), false);
});

test("头像从参考年向前回看十二年；未填生辰仍按头像太极点取象", () => {
  const analysis = analyzeAvatarPixels(solidPixels(240, 240, 240));
  const report = buildAvatarLocalReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
    avatarStartYear: 2026, currentYear: 2026,
  });
  assert.equal(report.yearTimeline.length, 12);
  assert.match(report.yearTimeline[0].title, /2026丙午年/);
  assert.match(report.yearTimeline[0].basis, /官杀/); // 男金太极点：丙午皆火=官杀
  assert.match(report.yearTimeline.at(-1).title, /2015/);
});

test("填写生日时，十二年应期会把日主、大运与九宫当值宫逐年叠加", () => {
  const analysis = analyzeAvatarPixels(solidPixels(240, 240, 240));
  const report = buildAvatarLocalReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis, currentYear: 2026,
    bazi: {
      dayStem: "辛", dayElement: "金", strengthLevel: "strong",
      luckCycles: [{ label: "甲子", stem: "甲", branch: "子", startYear: 2020, endYear: 2029 }],
    },
  });
  assert.equal(report.yearTimeline.length, 12);
  assert.match(report.yearTimeline[0].basis, /日主辛/);
  assert.match(report.yearTimeline[0].basis, /甲子大运/);
});

test("头像全盘会把规则收成感情、财运、事业等重点断事", () => {
  const analysis = analyzeAvatarPixels(solidPixels(200, 30, 30));
  const report = buildAvatarLocalReport({ gender: "male", ownPhoto: false, colorAnalysis: analysis });
  assert.ok(report.eventSummary.some((item) => item.title === "感情·关系"));
  assert.ok(report.eventSummary.some((item) => item.title === "财运·收入"));
  assert.ok(report.eventSummary.some((item) => item.title === "事业·工作"));
  assert.ok(report.eventSummary.some((item) => item.title === "子女·下属·产出"));
  assert.match(report.eventSummary.find((item) => item.title === "事业·工作").verdict, /事业|工作/);
  assert.equal(report.palaceEvents.length, 9);
  assert.ok(report.overallSummary?.verdict);
});

test("重构后的头像结果以命中的书条、九宫断事与十二年落宫为主", () => {
  const analysis = analyzeAvatarPixels(solidPixels(200, 30, 30));
  const report = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis, avatarStartYear: 2026,
  });
  assert.match(report.overall.verdict, /事业·工作|受牵扯|直接命中/);
  assert.equal(report.domains.length, 6);
  assert.ok(report.domains.find((item) => item.title === "事业·工作").directRuleCount > 0);
  assert.equal(report.palaceReadings.length, 9);
  assert.match(report.palaceReadings.find((item) => item.gua === "巽").representation, /收入、回款/);
  assert.match(report.palaceReadings.find((item) => item.gua === "巽").pictureInfo, /单色口径/);
  assert.equal(report.years.length, 12);
  assert.equal(report.years[0].palace, "离");
  assert.match(report.years[0].title, /2026丙午年/);
  assert.match(report.years[0].verdict, /工作责任|竞争|职位/);
  assert.doesNotMatch(JSON.stringify(report), /书p\d+/);
  const wealthYear = report.years.find((item) => item.year === 2023);
  assert.match(wealthYear.verdict, /桃花|感情接触|项目收入/);
  assert.match(wealthYear.verdict, /图片左方/);
});

test("单色图不把九宫拆成九种人事，避免与单色统御相矛盾", () => {
  const analysis = analyzeAvatarPixels(solidPixels(20, 50, 120));
  const report = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
    selectedObjectIds: ["obj_crescent_moon"],
  });
  assert.ok(report.palaceReadings.every((item) => /单色/.test(item.verdict)));
  assert.ok(report.palaceReadings.every((item) => /单色/.test(item.basis)));
  assert.match(report.lifeProfiles.find((item) => item.key === "work").verdict, /技能、表达、内容、服务、技术或项目交付/);
});

test("简化头像工作台只保留图片、图像类型和性别，并输出完整生活画像", () => {
  const analysis = analyzeAvatarPixels(solidPixels(200, 30, 30));
  const report = buildAvatarReadingReport({
    gender: "male", ownPhoto: false, colorAnalysis: analysis, currentYear: 2026,
  });
  assert.deepEqual(
    report.lifeProfiles.map((item) => item.title),
    ["感情状态", "身体状态", "工作与职业方向", "收入与钱", "父母与家庭", "子女与小辈"],
  );
  assert.match(report.lifeProfiles.find((item) => item.key === "relationship").verdict, /单身|关系/);
  assert.match(report.lifeProfiles.find((item) => item.key === "health").verdict, /身体|脾胃|头目/);
  assert.match(report.lifeProfiles.find((item) => item.key === "work").verdict, /工作|岗位|项目/);
  assert.match(report.lifeProfiles.find((item) => item.key === "children").details.join("；"), /孩子数|子女数量|不凭颜色/);
  const workbenchSource = readFileSync(new URL("../../js/ui/avatar/avatarWorkbench.js", import.meta.url), "utf8");
  assert.doesNotMatch(workbenchSource, /avatarStartYear|avatarBirthKnown|avatarBirthForm/);
  assert.doesNotMatch(workbenchSource, /calculateBazi|buildNatalFeatureVector|renderBirthForm/);
  assert.match(workbenchSource, /图片上明显体现的信息/);
  assert.match(workbenchSource, /九宫八卦：每一格代表什么，这张图又显示了什么/);
  assert.match(workbenchSource, /十二年年份取象/);
  assert.match(workbenchSource, /图片里的特殊东西命中了什么规则/);
  assert.doesNotMatch(workbenchSource, /avatar-verdict-group-title">先说结论/);
  assert.doesNotMatch(workbenchSource, /avatar-verdict-group-title">这个人整体怎么样/);
});

test("AI提示词：含体系纪律+本地测量+先说事后讲理结构", () => {
  const analysis = analyzeAvatarPixels(solidPixels(40, 160, 60));
  const report = buildAvatarLocalReport({ gender: "male", ownPhoto: false, colorAnalysis: analysis });
  const prompt = buildAvatarAiPrompt({
    gender: "male", ownPhoto: false, colorAnalysis: analysis,
    objectTagLabels: ["绿色的树（健康、鲜绿、面积大）"], localReport: report,
  });
  assert.match(prompt.system, /太极点/);
  assert.match(prompt.system, /先说事后讲理/);
  assert.match(prompt.system, /追问：/);
  assert.match(prompt.user, /五行占比/);
  assert.match(prompt.user, /绿色的树/);
});
