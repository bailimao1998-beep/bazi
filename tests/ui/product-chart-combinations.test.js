import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { buildNatalPillars, parseBirth } from '../../js/domain/bazi/pillarMath.js';
import { buildBaziRelations } from '../../js/domain/bazi/relations.js';
import { buildProductChartCombinations } from '../../js/ui/product/productChartCombinations.js';

const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/chart-combinations.json', import.meta.url)));
const buildWorkspace = (birthDate, birthTime) => buildBaziWorkspace({
  input: { birthDate, birthTime, gender: 'male', trueSolarTime: false, targetYear: 2026 },
});

test('年干和时干同透同一个印星时，按实际命盘给出两处命中依据', () => {
  const original = buildWorkspace('1998-09-11', '00:30');
  const combos = buildProductChartCombinations(original, catalog);
  const match = combos.find(combo => combo.id === 'same-end-resource');
  assert.ok(match);
  assert.equal(match.title, '印星两头挂');
  assert.deepEqual(match.nodes, ['y-s', 'h-s']);
  assert.equal(match.evidence, '年干戊为正印，时干戊为正印');
  assert.match(match.source.label, /原典待核/);
  assert.match(match.interpretation, /乐意教几步/);

  const newYear = rebuildBaziWorkspaceTransit({ workspace: original, input: { targetYear: 2036 } });
  assert.deepEqual(buildProductChartCombinations(newYear, catalog), combos);
});

test('年干与时干分别为正印和偏印时不命中印星两头挂', () => {
  const ws = buildWorkspace('1998-09-11', '02:30');
  const { pillars } = ws.baseBaziViewModel;
  assert.equal(pillars.find(pillar => pillar.key === 'year').stemTenGod, '正印');
  assert.equal(pillars.find(pillar => pillar.key === 'hour').stemTenGod, '偏印');
  assert.ok(!buildProductChartCombinations(ws, catalog).some(combo => combo.id === 'same-end-resource'));
});

test('未提供时分时不会把排盘的默认时辰或未生成的时柱算为命中', () => {
  const ws = buildWorkspace('1998-09-11', '');
  assert.equal(ws.baseBaziViewModel.pillars.find(pillar => pillar.key === 'hour').stem, '戊');
  assert.deepEqual(buildProductChartCombinations(ws, catalog), []);
  const partial = {
    baseBaziViewModel: { pillars: ws.baseBaziViewModel.pillars.filter(pillar => pillar.key !== 'hour') },
  };
  assert.deepEqual(buildProductChartCombinations(partial, catalog), []);
});

test('食神和财同透时匹配实有两柱，日干、藏干和流年不参与', () => {
  const ws = buildWorkspace('2001-07-17', '10:00');
  const match = buildProductChartCombinations(ws, catalog).find(combo => combo.id === 'visible-output-wealth');
  assert.ok(match);
  assert.deepEqual(match.nodes, ['m-s', 'h-s']);
  assert.equal(match.evidence, '月干乙为偏财，时干癸为食神');
  const partial = {
    baseBaziViewModel: { pillars: ws.baseBaziViewModel.pillars.filter(pillar => pillar.key !== 'hour') },
  };
  assert.deepEqual(buildProductChartCombinations(partial, catalog), []);
});

test('月支次要藏干不能替代本气，年时隔柱与日干成合也不计入月时双合', () => {
  const hiddenOfficer = buildWorkspace('1998-01-07', '12:30');
  const month = hiddenOfficer.baseBaziViewModel.pillars.find(pillar => pillar.key === 'month');
  assert.equal(month.branchMainTenGod, '正财');
  assert.ok(month.hiddenStems.some(stem => stem.tenGod === '正官'));
  assert.equal(hiddenOfficer.baseBaziViewModel.pillars[0].stemTenGod, '伤官');
  assert.ok(!buildProductChartCombinations(hiddenOfficer, catalog).some(match => match.id === 'month-officer-hurting'));

  const remote = buildWorkspace('1998-01-05', '14:30');
  const partners = remote.chart.relations.filter(relation => relation.type === '天干五合' && relation.pillars.includes('日柱'));
  assert.deepEqual(partners.map(relation => relation.pillars), [['年柱', '日柱'], ['日柱', '时柱']]);
  assert.ok(!buildProductChartCombinations(remote, catalog).some(match => match.id === 'adjacent-day-stem-combination'));
});

test('组合库的每条规则都能用实际生日和时分命中', () => {
  const examples = {
    'adjacent-day-stem-combination': ['1998-01-11', '02:30', ['m-s', 'd-s', 'h-s'], '月干癸、时干癸均与日干戊成五合配对', '00:30'],
    'month-officer-hurting': ['1998-01-15', '10:30', ['m-b', 'h-s'], '月支丑本气己为正官，时干乙为伤官', '00:30'],
    'month-killing-food': ['1998-02-10', '16:30', ['m-b', 'h-s'], '月支寅本气甲为七杀，时干庚为食神', '08:30'],
    'month-killing-resource': ['1998-02-10', '08:30', ['m-b', 'h-s'], '月支寅本气甲为七杀，时干丙为偏印', '16:30'],
    'month-resource-killing': ['1998-01-13', '00:30', ['m-b', 'h-s'], '月支丑本气己为正印，时干丙为七杀', '04:30'],
    'month-food-indirect-resource': ['1999-01-15', '00:30', ['m-b', 'm-s'], '月支丑本气己为食神，月干乙为偏印'],
    'month-hurting-wealth': ['1998-06-06', '06:30', ['m-b', 'y-s', 'm-s'], '月支午本气丁为伤官，年干戊为偏财，月干戊为偏财'],
    'month-wealth-peer': ['1999-01-12', '00:30', ['m-b', 'm-s', 'h-s'], '月支丑本气己为正财，月干乙为劫财，时干甲为比肩'],
    'visible-hurting-officer': ['1996-01-01', '04:30', ['m-s', 'h-s'], '月干戊为伤官，时干壬为正官', '00:30'],
    'visible-killing-resource': ['1996-01-01', '06:30', ['y-s', 'h-s'], '年干乙为偏印，时干癸为七杀', '00:30'],
    'visible-wealth-officer': ['1996-01-02', '00:30', ['y-s', 'h-s'], '年干乙为正官，时干壬为偏财', '04:30'],
    'visible-wealth-killing': ['1996-01-03', '16:30', ['y-s', 'h-s'], '年干乙为七杀，时干壬为正财', '00:30'],
    'visible-rob-wealth': ['1996-01-03', '16:30', ['m-s', 'h-s'], '月干戊为劫财，时干壬为正财', '00:30'],
    'visible-officer-killing': ['1996-01-02', '04:30', ['y-s', 'h-s'], '年干乙为正官，时干甲为七杀', '00:30'],
    'visible-indirect-resource-food': ['1996-01-01', '18:30', ['y-s', 'h-s'], '年干乙为偏印，时干己为食神', '00:30'],
    'visible-hurting-killing': ['1996-01-01', '06:30', ['m-s', 'h-s'], '月干戊为伤官，时干癸为七杀', '00:30'],
    'visible-food-officer': ['1996-01-02', '16:30', ['y-s', 'h-s'], '年干乙为正官，时干庚为食神', '00:30'],
    'same-end-resource': ['1998-09-11', '00:30', ['y-s', 'h-s']],
    'same-end-peer': ['1998-01-19', '18:30', ['y-s', 'h-s']],
    'same-end-output': ['1998-01-27', '06:30', ['y-s', 'h-s']],
    'same-end-wealth': ['1998-02-27', '04:30', ['y-s', 'h-s']],
    'same-end-authority': ['1998-01-03', '02:30', ['y-s', 'h-s']],
    'visible-officer-resource': ['1998-01-03', '04:30', ['y-s', 'h-s']],
    'visible-output-wealth': ['2001-07-17', '10:00', ['m-s', 'h-s']],
    'visible-food-killing': ['1998-01-03', '00:30', ['m-s', 'h-s']],
    'visible-hurting-resource': ['1998-01-11', '18:30', ['y-s', 'h-s']],
    'visible-wealth-resource': ['1998-01-11', '00:30', ['y-s', 'm-s', 'h-s']],
  };
  assert.deepEqual(Object.keys(examples).sort(), catalog.rules.map(rule => rule.id).sort());
  function findMatch(id, birthDate, birthTime) {
    const input = { birthDate, birthTime, trueSolarTime: false };
    const rawPillars = buildNatalPillars(parseBirth(input));
    const pillars = Object.entries(rawPillars).map(([key, pillar]) => ({ key, ...pillar }));
    const chart = { relations: buildBaziRelations(rawPillars) };
    return buildProductChartCombinations({ input, chart, baseBaziViewModel: { pillars } }, catalog)
      .find(combo => combo.id === id);
  }
  for (const [id, [birthDate, birthTime, nodes, evidence, nearMissTime]] of Object.entries(examples)) {
    const match = findMatch(id, birthDate, birthTime);
    assert.deepEqual(match?.nodes, nodes, id);
    if (evidence) assert.equal(match.evidence, evidence, id);
    if (nearMissTime) assert.equal(findMatch(id, birthDate, nearMissTime), undefined, id);
  }
});
