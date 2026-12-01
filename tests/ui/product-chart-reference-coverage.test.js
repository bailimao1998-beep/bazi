import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildBaseBaziViewModel } from '../../js/domain/bazi/buildBaseBaziViewModel.js';
import { calculateBazi } from '../../js/domain/bazi/calculateBazi.js';
import { baziShenshaRuleSet } from '../../js/domain/bazi/shenshaRules.js';
import { TWELVE_GROWTH_STAGES } from '../../js/domain/bazi/specialStateTables.js';
import { describeProductChartReference, renderProductChartReference } from '../../js/ui/product/productChartReferences.js';

const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));

test('用完整命盘逐项核对已启用的神煞、纳音、十二长生、旬空和十神柱位', () => {
  const spirits = new Set(), nayin = new Set(), growth = new Set(), voids = new Set(), tenGodPillars = new Set();
  const monthProfiles = new Set(), dayStems = new Set();
  for (let index = 0; index < 192; index += 1) {
    const birthDate = new Date(Date.UTC(1950, 0, 1 + index * 141 + index % 13)).toISOString().slice(0, 10);
    const birthTime = String(index * 7 % 24).padStart(2, '0') + ':30';
    const gender = index % 2 ? 'female' : 'male';
    const { pillars } = buildBaseBaziViewModel(calculateBazi({ birthDate, birthTime, gender, trueSolarTime: false }));

    for (const pillar of pillars) {
      const { key, name } = pillar;
      function check(kind, part, expectedTitle) {
        const id = `${kind}:${key}:${part}`;
        const detail = describeProductChartReference(pillars, id, catalog);
        assert.equal(detail?.title, expectedTitle, `${birthDate} ${id}`);
        assert.ok(detail.location.startsWith(kind === 'pillar' ? pillar.pillar : name), id);
        assert.ok(detail.interpretation?.text.trim(), `${id} ${expectedTitle} 缺少解读`);
        if (kind !== 'void' || detail.signals.length) {
          assert.ok(detail.application?.use.trim(), `${id} ${expectedTitle} 缺少实际用法`);
          assert.ok(detail.application?.review.trim(), `${id} ${expectedTitle} 缺少复核条件`);
        }
        return detail;
      }

      check('pillar', 'value', name);
      for (const [part, god] of [
        ['stem', pillar.stemTenGod], ['main', pillar.branchMainTenGod],
        ...pillar.hiddenStems.map((item, i) => [i, item.tenGod]),
      ]) {
        const term = check('ten-god', part, god);
        if (term.dayStem) dayStems.add(term.dayStem);
        if (term.monthProfile) monthProfiles.add(term.monthProfile.name);
        tenGodPillars.add(`${key}:${god}`);
      }

      const tone = check('nayin', 'value', pillar.nayin);
      assert.ok(tone.match.includes(pillar.pillar));
      assert.equal(tone.interpretation.check, catalog.applications.nayin[tone.title].pillars[key]);
      assert.equal(tone.interpretation.summary, catalog.applications.nayin[tone.title].summaries[key]);
      nayin.add(tone.title);
      const phase = check('growth', 'value', pillar.twelveGrowth);
      assert.equal(phase.interpretation.check, catalog.applications.growth[phase.title].pillars[key]);
      assert.equal(phase.interpretation.summary, catalog.applications.growth[phase.title].summaries[key]);
      growth.add(phase.title);
      const emptyBranches = pillar.voidBranches.join('、');
      check('void', 'value', `${emptyBranches}旬空`);
      voids.add(emptyBranches);

      for (const [part, item] of pillar.shensha.entries()) {
        const term = check('spirit', part, item.name);
        assert.equal(term.interpretation.text, catalog.spiritInterpretations[term.title].pillars[key].text);
        assert.ok(term.match.includes(item.target), `${name} ${item.name} 缺少命中位置`);
        for (const source of item.sourcePillars || []) {
          assert.ok(term.match.includes(source.pillarLabel + source.pillar));
        }
        if (!spirits.has(term.title)) {
          const html = renderProductChartReference(term, 'ready');
          assert.match(html, /本盘解读/);
          assert.doesNotMatch(html, /取法|典籍怎么说|本软件查法为/);
          assert.ok(term.classical.length > 0);
          assert.ok(term.sources.length > 0);
        }
        spirits.add(term.title);
      }
    }
  }

  assert.deepEqual(spirits, new Set(baziShenshaRuleSet.rules.map(rule => rule.name)));
  assert.deepEqual(nayin, new Set(Object.keys(catalog.nayin.entries)));
  assert.deepEqual(growth, new Set(TWELVE_GROWTH_STAGES));
  assert.equal(voids.size, 6);
  assert.deepEqual(monthProfiles, new Set(Object.keys(catalog.tenGods).filter(name => name !== '日主')));
  assert.deepEqual(dayStems, new Set(Object.keys(catalog.applications.dayStems)));
  assert.deepEqual(tenGodPillars, new Set(['day:日主', ...Object.entries(catalog.tenGodInterpretations)
    .flatMap(([god, places]) => Object.keys(places).map(place => `${place}:${god}`))]));
});

test('月令正官的四段解读只用于实际月支本气及月柱总入口', () => {
  function month(birthDate) {
    const { pillars } = buildBaseBaziViewModel(calculateBazi({ birthDate, birthTime: '10:30', gender: 'male', trueSolarTime: false }));
    const pillar = pillars.find(item => item.key === 'month');
    return [part => describeProductChartReference(pillars, `ten-god:month:${part}`, catalog), pillar,
      describeProductChartReference(pillars, 'pillar:month:value', catalog)];
  }

  const [main, firstMonth, overview] = month('1998-01-15');
  assert.equal(firstMonth.stemTenGod, '劫财');
  assert.equal(main('main').monthProfile.name, '正官');
  assert.equal(overview.monthProfile.name, '正官');
  const mainHidden = firstMonth.hiddenStems.findIndex(item => item.stem === '己');
  assert.deepEqual(main(mainHidden).monthProfile, main('main').monthProfile);
  const panel = renderProductChartReference(overview, 'ready');
  assert.match(panel, /本盘解读[\s\S]*?月令正官[\s\S]*?职业方向[\s\S]*?公共服务[\s\S]*?需要注意[\s\S]*?时干乙见伤官/);
  assert.doesNotMatch(panel, /这一处怎么读|查看取法|所以排作|典籍怎么说|参考出处/);
  assert.ok(overview.sources.some(source => source.title === '《子平真诠》〈论正官〉'));

  const [visible] = month('1998-04-14');
  assert.equal(visible('stem').title, '正官');
  assert.equal(visible('stem').monthProfile, null);
  assert.equal(visible('main').monthProfile.name, '正印');

  const [hidden, thirdMonth] = month('1998-01-07');
  const hiddenOfficer = thirdMonth.hiddenStems.findIndex(item => item.tenGod === '正官');
  assert.equal(hidden(hiddenOfficer).title, '正官');
  assert.equal(hidden(hiddenOfficer).monthProfile, null);
  assert.equal(hidden('main').monthProfile.name, '正财');

  const [both] = month('1998-02-11');
  assert.match(both('main').monthProfile.location, /本气也透在月干/);
  assert.equal(both('stem').monthProfile, null);
});

test('固定实算样本逐一命中神煞资料库支持的柱位', () => {
  const hit = new Set();
  const start = Date.UTC(1901, 2, 7);
  let seed = 2528345;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  for (let index = 0; index < 74; index += 1) {
    const birthDate = new Date(start + Math.floor(random() * 36500) * 86400000).toISOString().slice(0, 10);
    const birthTime = `${String(Math.floor(random() * 24)).padStart(2, '0')}:30`;
    const gender = random() < 0.5 ? 'male' : 'female';
    const { pillars } = buildBaseBaziViewModel(calculateBazi({ birthDate, birthTime, gender, trueSolarTime: false }));
    for (const pillar of pillars) {
      for (const [part, marker] of pillar.shensha.entries()) {
        const detail = describeProductChartReference(pillars, `spirit:${pillar.key}:${part}`, catalog);
        const expected = catalog.spiritInterpretations[marker.name].pillars[pillar.key];
        assert.ok(expected, `${marker.name}:${pillar.key}`);
        assert.equal(detail.interpretation.text, expected.text);
        assert.equal(detail.interpretation.summary, expected.summary);
        hit.add(`${marker.name}:${pillar.key}`);
      }
    }
  }
  const expected = Object.entries(catalog.spiritInterpretations).flatMap(([marker, entry]) =>
    Object.keys(entry.pillars).map(key => `${marker}:${key}`));
  assert.deepEqual(hit, new Set(expected));
});

test('月令正官只显示一块可直接阅读的本盘解读，搭配随盘变化', () => {
  function read(birthTime) {
    const chart = calculateBazi({ birthDate: '1998-01-15', birthTime, gender: 'male', trueSolarTime: false });
    const view = buildBaseBaziViewModel(chart);
    const detail = describeProductChartReference(view.pillars, 'ten-god:month:main', catalog, undefined, view.relations);
    return renderProductChartReference(detail, 'ready');
  }
  const withHurting = read('10:30');
  assert.deepEqual(withHurting.match(/<h3>本盘解读<\/h3>/g), ['<h3>本盘解读</h3>']);
  assert.match(withHurting, /月令正官[\s\S]*?做事正直负责，讲规矩、重信用。/);
  assert.match(withHurting, /同见伤官[\s\S]*?和原来的标准顶上/);
  assert.doesNotMatch(withHurting, /<details|展开详解|data-chart-reading-summary/);
  assert.doesNotMatch(read('00:30'), /同见伤官|和原来的标准顶上/);
});

test('时支卯帝旺直接讲状态、时柱例子和全盘判断条件', () => {
  const chart = calculateBazi({ birthDate: '1998-09-04', birthTime: '06:30', gender: 'male', trueSolarTime: false });
  const { pillars } = buildBaseBaziViewModel(chart);
  const reading = describeProductChartReference(pillars, 'growth:hour:value', catalog);
  assert.equal(reading.title, '帝旺');
  const html = renderProductChartReference(reading, 'ready');
  assert.match(html, /本盘解读[\s\S]*?时支卯为帝旺[\s\S]*?十二长生里力量最旺的一段[\s\S]*?一门手艺做熟了还想继续练[\s\S]*?出生月份和其他干支/);
  assert.doesNotMatch(html, /展开详解|<details|疏泄|承接|旺势/);
});

test('同是月令正官，换时辰后只显示新命盘真正出现的配合', () => {
  function read(birthTime) {
    const chart = calculateBazi({ birthDate: '1998-01-15', birthTime, gender: 'male', trueSolarTime: false });
    const view = buildBaseBaziViewModel(chart);
    return describeProductChartReference(view.pillars, 'pillar:month:value', catalog, undefined, view.relations).monthProfile;
  }
  const morning = read('10:30');
  const midnight = read('00:30');
  const afternoon = read('14:30');
  assert.equal(morning.name, '正官');
  assert.equal(midnight.name, '正官');
  assert.ok(morning.signals.some(signal => signal.evidence === '时干乙见伤官' && signal.text.includes('谁能改标准')));
  assert.ok(morning.signals.some(signal => signal.evidence === '时干乙见伤官' && signal.classical.meaning.includes('约束伤官')));
  assert.ok(midnight.signals.every(signal => !signal.evidence.includes('伤官')));
  assert.ok(midnight.signals.some(signal => signal.evidence.includes('年干丁见正财')));
  assert.ok(midnight.signals.every(signal => !signal.classical.meaning.includes('约束伤官')));
  assert.ok(midnight.signals.some(signal => signal.evidence.includes('年干丁见正财') && signal.classical.meaning.includes('财能接续去生官')));
  assert.ok(afternoon.signals.some(signal => signal.evidence === '月支丑与时支未相冲' && signal.text.includes('重新商定权限')));
  assert.ok(morning.signals.every(signal => !signal.evidence.includes('相冲')));
});
