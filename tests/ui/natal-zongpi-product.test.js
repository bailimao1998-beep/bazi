import test from "node:test";
import assert from "node:assert/strict";

import { calculateBazi } from "../../js/domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../js/domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalImageReport } from "../../js/domain/natal/reports/buildNatalImageReport.js";
import { renderNatalImagePanel } from "../../js/ui/natal/natalImagePanel.js";

function buildReferenceReport() {
  const chart = calculateBazi({
    name: "基准命盘",
    birthDate: "1998-09-11",
    birthTime: "00:30",
    birthProvince: "河北省",
    birthplace: "石家庄",
    gender: "male",
    calendarType: "solar",
    trueSolarTime: true,
  });

  return buildNatalImageReport({
    chart,
    viewModel: buildBaseBaziViewModel(chart),
  });
}

function renderToHtml(report) {
  const root = {
    innerHTML: "",
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener: () => {},
  };
  renderNatalImagePanel(root, report, {});
  return root.innerHTML;
}

test("总批引擎输出定盘句且总评封顶两句", () => {
  const summary = buildReferenceReport().masterSummary;

  assert.ok(summary.verdictLine, "verdictLine missing");
  assert.match(summary.verdictLine, /（初判）$/);
  assert.match(summary.verdictLine, /做工主线|静待岁运引动/);

  const sentences =
    String(summary.conclusion).match(/[^。！？；]+[。！？；]?/g) ?? [];
  assert.ok(sentences.length <= 2, `conclusion has ${sentences.length} sentences`);
});

test("总批卡渲染定盘句与七段分卷，旧四点栅格移除", () => {
  const html = renderToHtml(buildReferenceReport());

  assert.ok(html.includes("natal-zongpi-verdict"));
  assert.ok(html.includes("natal-zongpi-grid"));

  const scrolls =
    html.match(/class="natal-zongpi-scroll"/g) ?? [];
  assert.ok(scrolls.length >= 5, `only ${scrolls.length} scrolls rendered`);

  assert.match(html, /卷一 · /);
  assert.equal(html.includes("natal-integrated-overview-grid"), false);
  assert.equal(html.includes("主线取象"), false);
  assert.ok(
    html.indexOf("一句话总览") < html.indexOf("证据链 · 原局结构") &&
    html.indexOf("证据链 · 原局结构") < html.indexOf("专业复核卡片"),
    "原局页面应按总览、证据链、专业复核卡片排列",
  );
});

test("十二领域书证不在不同卡片重复展示同一条", () => {
  const html = renderToHtml(buildReferenceReport());
  const names = [...html.matchAll(/natal-book-name">([^<]+)</g)]
    .map((match) => match[1].trim())
    .filter(Boolean);

  assert.ok(names.length > 0, "book evidence missing");
  assert.equal(new Set(names).size, names.length, "book evidence is duplicated across domains");
  assert.doesNotMatch(html, /一定|必定|绝对|必然|必离婚|必发财|必有灾|必坐牢|必死亡/);
});

test("婚恋案件取用在证据链中展示人物线、夫妻宫与互动线", () => {
  const html = renderToHtml(buildReferenceReport());

  assert.match(html, /婚恋案件取用/);
  assert.match(html, /人物线：/);
  assert.match(html, /互动线：/);
  assert.match(html, /查看依据/);
  assert.doesNotMatch(html, /三法有分歧/);
  assert.ok(
    html.indexOf("婚恋案件取用") < html.indexOf("专业复核卡片"),
    "婚恋案件取用应位于专业复核卡片之前",
  );
});
