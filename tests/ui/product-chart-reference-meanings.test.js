import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildBaziWorkspace } from '../../js/application/baziWorkspace.js';
import { calculateBazi } from '../../js/domain/bazi/calculateBazi.js';
import { baziShenshaRuleSet } from '../../js/domain/bazi/shenshaRules.js';
import { describeProductChartReference, renderProductChartReference } from '../../js/ui/product/productChartReferences.js';

const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));

test('全部内置神煞只显示当前柱位的详解', () => {
  const names = baziShenshaRuleSet.rules.map(rule => rule.name);
  assert.deepEqual(Object.keys(catalog.spiritInterpretations).sort(), [...names].sort());
  assert.equal(new Set(Object.values(catalog.spiritInterpretations).map(entry => entry.text)).size, names.length);
  const pillars = [{
    key: 'month', name: '月柱', pillar: '辛酉',
    shensha: names.map(name => ({ name, target: '酉', aliases: ['其他神煞别名'] })),
  }];

  for (const [index, name] of names.entries()) {
    const detail = describeProductChartReference(pillars, `spirit:month:${index}`, catalog);
    assert.equal(detail.title, name);
    assert.equal(detail.location, '月柱 · 神煞');
    assert.ok(detail.interpretation.text.trim(), name);
    const html = renderProductChartReference(detail, 'ready');
    assert.match(html, /本盘解读/);
    assert.match(html, /常见表现[\s\S]*?什么时候更容易发挥[\s\S]*?需要注意/);
    assert.doesNotMatch(html, /查看取法|本软件查法|典籍怎么说|参考出处|其他柱位|命中[^<]*（酉）/);
  }

  assert.equal(describeProductChartReference(pillars, 'spirit:year:0', catalog), null);
  assert.equal(describeProductChartReference(pillars, 'spirit:month:', catalog), null);
  const nationalSeal = describeProductChartReference(pillars, `spirit:month:${names.indexOf('国印')}`, catalog);
  assert.ok(nationalSeal.sources.some(source => source.title.includes('神峰通考')));
  assert.match(renderProductChartReference(nationalSeal, 'ready'), /签验收、调用预算/);
  assert.doesNotMatch(renderProductChartReference(nationalSeal, 'ready'), /参考出处|神峰通考/);
  assert.doesNotMatch(renderProductChartReference(nationalSeal, 'ready'), /查法/);
});

test('辛日酉月和酉日同见禄神，各柱解释不同并共享实际取法', () => {
  const workspace = buildBaziWorkspace({
    input: { birthDate: '1998-09-11', birthTime: '00:30', gender: 'male', trueSolarTime: false, targetYear: 2026 },
  });
  const { pillars } = workspace.baseBaziViewModel;
  function lu(key) {
    const index = pillars.find(pillar => pillar.key === key).shensha.findIndex(item => item.name === '禄神');
    assert.notEqual(index, -1);
    return describeProductChartReference(pillars, `spirit:${key}:${index}`, catalog);
  }
  const month = lu('month');
  const day = lu('day');
  assert.equal(month.match, '月柱辛酉命中禄神（酉）。日干辛的禄地为酉。');
  assert.equal(day.match, '日柱辛酉命中禄神（酉）。日干辛的禄地为酉。');
  assert.match(month.interpretation.text, /学习或工作.*接手做到交付/);
  assert.notEqual(month.interpretation.text, day.interpretation.text);
  assert.match(month.sources[0].title, /论十干禄/);
  assert.match(renderProductChartReference(month, 'ready'), /月柱与日柱都见禄神/);
  assert.match(month.classical[0].meaning, /辛日所见的这柱就是辛酉[\s\S]*?正禄/);
  assert.doesNotMatch(renderProductChartReference(day, 'ready'), /日干辛的禄地为酉/);
});

test('三十种纳音覆盖实际排出的六十甲子，并同时呈现对应物象和释义', () => {
  const labels = new Set();
  for (let year = 1924; year < 1984; year += 1) {
    const chart = calculateBazi({ birthDate: `${year}-06-15`, birthTime: '12:00', gender: 'male' });
    const name = chart.auxiliary.nayin.year;
    labels.add(name);
    const detail = describeProductChartReference([{
      key: 'year', name: '年柱', pillar: chart.pillars.year.label, nayin: name,
    }], 'nayin:year:value', catalog);
    assert.equal(detail.title, name);
    assert.ok(detail.match.includes(chart.pillars.year.label));
    assert.equal(detail.interpretation.text, catalog.nayin.entries[name]);
    const html = renderProductChartReference(detail, 'ready');
    assert.match(html, /本盘解读[\s\S]*?常见表现[\s\S]*?需要注意/);
    assert.ok(html.includes(catalog.applications.nayin[name].pillars.year));
    assert.ok(!html.includes(catalog.applications.nayin[name].pillars.month));
    assert.doesNotMatch(html, /六十甲子纳音对应|查看取法|参考出处/);
  }
  assert.equal(labels.size, 30);
  assert.deepEqual([...labels].sort(), Object.keys(catalog.nayin.interpretations).sort());
});
