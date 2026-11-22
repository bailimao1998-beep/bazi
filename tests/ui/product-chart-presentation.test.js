import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { renderChart } from '../../js/ui/product/productChartView.js';

const input = { name: '合成排盘显示验收', birthDate: '1998-09-11', birthTime: '00:30', gender: 'male', birthProvince: '河南省', birthplace: '郑州', birthLongitude: 113.6254, trueSolarTime: true, targetYear: 2026, selectedMonth: 11 };
const base = buildBaziWorkspace({ input });
const plain = html => html.replace(/<details class="p-details p-reference">[\s\S]*?<\/details>/g, '').replace(/<[^>]+>/g, ' ');

test('四柱表有明确项目标签，神煞、日主十二长生和本柱旬空保持原值', () => {
  const html = renderChart(base, true);
  assert.match(html, /<table[^>]*p-chart-table p-pillars[^>]*>/);
  for (const label of ['天干<br>十神', '天干', '地支', '藏干', '主气<br>十神', '十二<br>长生', '本柱<br>旬空']) assert.ok(html.includes(label), label);
  for (const p of base.baseBaziViewModel.pillars) {
    assert.ok(html.includes(p.stem)); assert.ok(html.includes(p.branch));
    assert.ok(html.includes(p.nayin)); assert.ok(html.includes(p.twelveGrowth));
    for (const item of p.hiddenStems) assert.ok(html.includes(`${item.stem}</span><span>${item.tenGod}`));
  }
});

test('真太阳时与跨日排盘并列显示原始时刻和实际排盘时刻', () => {
  for (const changes of [{}, { birthplace: '乌鲁木齐', birthLongitude: 87.6168 }]) {
    const workspace = buildBaziWorkspace({ input: { ...input, ...changes } });
    const before = JSON.stringify(workspace);
    const html = renderChart(workspace, true), calendar = workspace.chart.calendar;
    assert.equal(calendar.trueSolarTime.applied, true);
    assert.ok(html.includes(`${calendar.originalSolarDate} ${calendar.originalTime}`));
    assert.ok(html.includes(`${calendar.solarDate} ${calendar.time}`));
    assert.match(html, /真太阳时已校正/);
    assert.equal(JSON.stringify(workspace), before, '显示不能改变计算结果');
  }
});

test('未应用真太阳时与单独夏令时还原不会显示成已作真太阳时校正', () => {
  const unmatched = buildBaziWorkspace({ input: { ...input, birthLongitude: undefined, birthplace: '未匹配地点' } });
  const unmatchedHtml = renderChart(unmatched, true);
  assert.equal(unmatched.chart.calendar.trueSolarTime.applied, false);
  assert.match(unmatchedHtml, /真太阳时未校正/);
  assert.doesNotMatch(unmatchedHtml, /真太阳时已校正/);
  const summer = buildBaziWorkspace({ input: { ...input, birthDate: '1988-07-10', birthTime: '08:00', birthProvince: '北京市', birthplace: '北京', birthLongitude: 116.4074, trueSolarTime: false } });
  const html = renderChart(summer, true);
  assert.equal(summer.chart.calendar.daylightSaving.applied, true);
  assert.match(html, /夏令时已还原/);
  assert.ok(html.includes('1988-07-10 08:00'));
  assert.ok(html.includes('1988-07-10 07:00'));
  assert.doesNotMatch(html, /真太阳时已校正/);
});

test('跨角色重复的同一证据只显示一次，标题与依据中的内部等级不进入正文', () => {
  const html = renderChart(base, true), ids = [...html.matchAll(/data-chart-disclosure="evidence:([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  assert.ok(ids.length > 0);
  assert.doesNotMatch(plain(html), /\bstrong\b|\bweak\b|\babsent\b|workChains|weightedCount|\[object Object\]/);
  assert.doesNotMatch(html, /<dd>\s*<\/dd>/);
});

test('领域限制不会冒充正向成立条件，限制与反证重合时保留含义并合并展示', () => {
  const workspace = { ...base, natalImageReport: { ...base.natalImageReport, twelveDomains: [{ key: 'self', title: '合成限制验收', judgement: '主断倾向需复核', manifestation: '现实应象需对照', condition: ['作用路径仍可能被阻断'], counterEvidence: ['作用路径仍可能被阻断'], evidence: ['原始聚合记录'], checkPoints: [] }] } };
  const html = renderChart(workspace, true);
  const review = html.slice(html.indexOf('data-chart-disclosure="review:self"'), html.indexOf('id="productChartTransit"'));
  assert.match(review, /待核限制与反证线索/);
  assert.equal((review.match(/作用路径仍可能被阻断/g) || []).length, 1);
  assert.match(review, /当前数据未单独列出正向成立条件/);
  assert.doesNotMatch(review, /<dt>成立条件<\/dt>/);
  assert.match(review, /原始聚合资料/);
});

test('出生前、起运前和超出已排范围不套用首运解读，也不能生成失配的岁运报告', () => {
  for (const [targetYear, label] of [[1990, '出生年份之前'], [1999, '起运前'], [2200, '已超出已排大运范围']]) {
    const workspace = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear } });
    const html = renderChart(workspace, true);
    assert.ok(html.includes(label));
    assert.doesNotMatch(html, /class="p-chart-year-overview"/);
    assert.doesNotMatch(html, /class="p-scroll-row p-chart-year-options"/);
    for (const scope of ['luck', 'year']) {
      const trigger = html.match(new RegExp(`<button[^>]*data-scope="${scope}"[^>]*>`))?.[0];
      assert.ok(trigger && /\bdisabled(?:\s|>)/.test(trigger), `${scope} report is disabled outside its scope`);
    }
    const natalButton = html.match(/<button[^>]*data-scope="natal"[^>]*>/)?.[0];
    assert.ok(natalButton && !/\bdisabled/.test(natalButton));
  }
  const normal = renderChart(base, true);
  assert.match(normal, /class="p-chart-year-overview"/);
  assert.match(normal, /2026 年/);
});

// selectedMonth is a solar-term month index: 10 maps to November, 11 to December.
test('交运月沿用内核流月序号，不把第11流月误当公历11月', () => {
  const before = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear: 2007, selectedMonth: 10 } });
  const after = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear: 2007, selectedMonth: 11 } });
  assert.equal(before.luckImageReport.luckItems.some(item => item.isCurrent), false);
  assert.match(renderChart(before, true), /起运前/);
  assert.equal(after.luckImageReport.luckItems.find(item => item.isCurrent)?.ganZhi, '壬戌');
  const html = renderChart(after, true);
  assert.match(html, /行运定位参考：2007年12月/);
  assert.match(html, /class="p-chart-year-overview"/);
});
