import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { buildProductChartRelationFacts, productChartRelationTypes } from '../../js/ui/product/productChartRelationFacts.js';
import { describeMatchedProductChartRelations, explainProductChartRelation, explainProductChartRelationImpact } from '../../js/ui/product/productChartRelationExplanation.js';

const input = {
  birthDate: '1971-10-03', birthTime: '00:40', gender: 'male', trueSolarTime: false,
  targetYear: 2026, selectedMonth: 10,
};
const workspace = buildBaziWorkspace({ input });
const selectTransit = (targetYear, selectedMonth = 10) => rebuildBaziWorkspaceTransit({
  workspace, input: { ...input, targetYear, selectedMonth },
});
const find = (facts, group, title) => facts.find(card => card.group === group && card.title === title);
const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));

test('原局同字不同柱保留各自位置，藏干自合与十神各有来源', () => {
  const facts = buildProductChartRelationFacts(workspace);
  assert.deepEqual(find(facts, 'natal', '子酉破').pairs, [
    { nodes: ['h-b', 'm-b'], label: '时支子 × 月支酉' },
    { nodes: ['h-b', 'd-b'], label: '时支子 × 日支酉' },
  ]);
  assert.deepEqual(find(facts, 'natal', '酉酉自刑').pairs[0].nodes, ['m-b', 'd-b']);
  assert.deepEqual(find(facts, 'hidden', '戊癸自合').pairs, [
    { nodes: ['h-s', 'h-b'], label: '时干戊 × 时支子所藏的癸' },
  ]);
  assert.deepEqual(find(facts, 'ten', '比肩').pairs, [
    { nodes: ['y-s', 'd-s'], label: '年干辛 → 日主辛' },
  ]);
});

test('切换流年刷新流年与岁运相互关系，合化条件和相克方向分别保留', () => {
  const current = buildProductChartRelationFacts(workspace);
  const next = buildProductChartRelationFacts(selectTransit(2027));
  assert.equal(find(current, 'luck', '辰酉六合').pairs.length, 2);
  assert.equal(find(current, 'year', '丙辛合').pairs.length, 2);
  assert.equal(find(current, 'year', '丙辛合').note, '化水待核');
  assert.deepEqual(find(current, 'cross', '壬克丙').pairs, [
    { nodes: ['luck-s', 'year-s'], label: '大运干壬 → 流年干丙' },
  ]);
  assert.ok(find(current, 'year', '子午冲'));
  assert.ok(find(next, 'year', '子未害'));
  assert.ok(find(next, 'cross', '丁壬合'));
  assert.equal(find(next, 'cross', '壬克丙'), undefined);
  assert.deepEqual(find(next, 'natal', '子酉破'), find(current, 'natal', '子酉破'));
});

test('同一年跨交运月刷新大运，起运前或排运范围外的流年不套用大运', () => {
  const beforeSwitch = buildProductChartRelationFacts(selectTransit(2029, 10));
  const afterSwitch = buildProductChartRelationFacts(selectTransit(2029, 11));
  assert.ok(find(beforeSwitch, 'cross', '辰酉六合'));
  assert.equal(find(afterSwitch, 'cross', '辰酉六合'), undefined);
  assert.ok(find(afterSwitch, 'cross', '卯酉冲'));
  assert.deepEqual(find(afterSwitch, 'luck', '天克地冲').pairs[0].nodes, ['luck-s', 'luck-b', 'm-s', 'm-b']);
  for (const targetYear of [1972, 2200]) {
    const facts = buildProductChartRelationFacts(selectTransit(targetYear));
    assert.ok(facts.some(card => card.group === 'year'));
    assert.ok(facts.every(card => !['luck', 'cross'].includes(card.group)));
    assert.ok(facts.every(card => card.pairs.every(pair => pair.nodes.every(node => !node.startsWith('luck-')))));
  }
  const beforeBirth = buildProductChartRelationFacts(selectTransit(1970));
  assert.ok(beforeBirth.every(card => card.pairs.every(pair => pair.nodes.every(node => !node.startsWith('year-')))));
});

test('简释按当前落点、藏干与岁运来源写明触发条件', () => {
  const facts = buildProductChartRelationFacts(workspace);
  const explanation = (group, title, records = facts) => explainProductChartRelation(find(records, group, title));
  const natalBreak = find(facts, 'natal', '子酉破');
  assert.equal(explanation('natal', '子酉破'), '时支子分别与月支酉、日支酉配成地支六破。');
  assert.equal(explainProductChartRelation({ ...natalBreak, pairs: [natalBreak.pairs[0]] }), '时支子与月支酉配成地支六破。');
  assert.equal(explanation('hidden', '戊癸自合'), '时干戊与同柱时支子所藏的癸相合，属于柱内自合。');
  assert.match(explanation('year', '丙辛合'), /构成天干五合，是否化水仍需核对。$/);
  assert.equal(explanation('cross', '壬克丙'), '大运干壬克流年干丙，对应水克火。');
  assert.match(explanation('ten', '比肩'), /同五行、同阴阳/);
  assert.match(explanation('natal', '酉酉自刑'), /月支酉.*日支酉.*同支自刑/);
  assert.match(explanation('luck', '子辰半合'), /中间一支.*水局墓地半合/);

  const laterFacts = buildProductChartRelationFacts(selectTransit(2029));
  assert.equal(explanation('natal', '子酉破', laterFacts), explanation('natal', '子酉破'));
  assert.match(explanation('year', '子酉破', laterFacts), /流年支酉.*时支子/);

  for (const year of [1970, 1972, 2026, 2027, 2029, 2200]) {
    for (const card of buildProductChartRelationFacts(selectTransit(year))) {
      const description = explainProductChartRelation(card);
      assert.ok(description, card.title);
      assert.doesNotMatch(description, /undefined|断法依据|现实应象|必然|一定/);
    }
  }
  assert.equal(explainProductChartRelation(undefined), '');
});


test('六合影响跟随当前所选落点、日主根气和实际冲破', () => {
  const facts = buildProductChartRelationFacts(workspace);
  const relation = find(facts, 'luck', '辰酉六合');
  const impact = explainProductChartRelationImpact(relation, workspace, facts);
  assert.match(impact, /月支酉、日支酉都藏辛（比肩）.*辛日主的根气/);
  assert.match(impact, /工作协作、伴侣相处.*同辈协作与分工/);
  assert.match(impact, /时支子分别与月支酉、日支酉还见子酉破/);
  assert.match(impact, /酉月.*天干上也有辛.*能否化金/);

  const hidden = find(facts, 'hidden', '戊癸自合');
  assert.doesNotMatch(explainProductChartRelationImpact(hidden, workspace, facts), /流年|子午冲/);
  assert.match(explainProductChartRelationImpact(find(facts, 'cross', '壬克丙'), workspace, facts), /岗位职责与规则/);
  const monthOnly = explainProductChartRelationImpact({ ...relation, pairs: [relation.pairs[0]] }, workspace, facts);
  assert.match(monthOnly, /月支酉藏辛/);
  assert.doesNotMatch(monthOnly, /日支酉|伴侣相处/);

  const switched = selectTransit(2029, 11);
  const switchedFacts = buildProductChartRelationFacts(switched);
  const clashImpact = explainProductChartRelationImpact(find(switchedFacts, 'cross', '卯酉冲'), switched, switchedFacts);
  assert.match(clashImpact, /重排/);
  assert.doesNotMatch(clashImpact, /化金|月支酉|日支酉/);
  assert.equal(explainProductChartRelationImpact(find(switchedFacts, 'cross', '辰酉六合'), switched, switchedFacts), '');

  for (const card of facts.filter(item => item.group !== 'ten')) {
    assert.ok(explainProductChartRelationImpact(card, workspace, facts), card.title);
  }
});

test('详解数据库覆盖关系种类，所选子酉破的两条配对各有实际场景', () => {
  assert.deepEqual(Object.keys(catalog.relationDetails.profiles).sort(), [...productChartRelationTypes].sort());
  const facts = buildProductChartRelationFacts(workspace);
  const relation = find(facts, 'natal', '子酉破');
  const readings = describeMatchedProductChartRelations(relation, workspace, catalog, facts);
  assert.deepEqual(readings.map(reading => reading.label), relation.pairs.map(pair => pair.label));
  const [month, day] = readings;
  assert.notEqual(month.summary, day.summary);
  assert.match(month.summary, /验收|交付/);
  assert.match(day.summary, /家务|相处|日程|见面/);
  assert.match(month.check, /团队临时换了验收人/);
  assert.doesNotMatch(month.check, /家务|两个人/);
  assert.match(day.check, /家务安排/);
  assert.doesNotMatch(day.check, /验收人/);
  assert.deepEqual(describeMatchedProductChartRelations({ ...relation, pairs: [relation.pairs[0]] }, workspace, catalog, facts), [month]);
  assert.deepEqual(describeMatchedProductChartRelations(undefined, workspace, catalog, facts), []);

  for (const card of facts) {
    const details = describeMatchedProductChartRelations(card, workspace, catalog, facts);
    assert.equal(details.length, card.pairs.length, card.title);
    assert.ok(details.every(item => item.overview && item.check && item.support && item.risks), card.title);
  }
});

test('丙辛合只在配到辛日主时提示本人职责，岁运切换按实际配对解释', () => {
  const facts = buildProductChartRelationFacts(workspace);
  const relation = find(facts, 'year', '丙辛合');
  const [year, day] = describeMatchedProductChartRelations(relation, workspace, catalog, facts);
  assert.match(year.label, /年干辛/);
  assert.doesNotMatch(year.check, /考核是否直接落到自己身上/);
  assert.match(day.label, /日主辛/);
  assert.match(day.check, /考核是否直接落到自己身上/);
  assert.match(day.overview, /^在2026年/);

  const switched = selectTransit(2029, 11);
  const switchedFacts = buildProductChartRelationFacts(switched);
  const updated = find(switchedFacts, 'year', '子酉破');
  const [reading] = describeMatchedProductChartRelations(updated, switched, catalog, switchedFacts);
  assert.match(reading.overview, /^在2029年/);
  assert.match(reading.label, /时支子/);
  assert.match(reading.check, /后段任务/);
  assert.doesNotMatch(reading.check, /团队临时换了验收人/);
});

test('详解只用所选大运，单柱藏干自合保留两个落点', () => {
  const luck = workspace.luckImageReport.luckItems.find(item => item.ganZhi === '乙未');
  assert.equal(luck.isCurrent, false);
  const facts = buildProductChartRelationFacts(workspace, { luck });
  const harm = find(facts, 'luck', '子未害');
  const [selected] = describeMatchedProductChartRelations(harm, workspace, catalog, facts, { luck });
  assert.match(selected.overview, /^在乙未大运期间/);
  assert.doesNotMatch(selected.overview, /壬辰|2026/);
  assert.match(selected.label, /大运支未/);

  const self = find(facts, 'hidden', '戊癸自合');
  const [selfReading] = describeMatchedProductChartRelations(self, workspace, catalog, facts, { luck });
  assert.match(selfReading.label, /时干戊 × 时支子所藏的癸/);
  assert.match(selfReading.check, /收尾/);
  assert.doesNotMatch(selfReading.overview, /大运|2026/);
});
