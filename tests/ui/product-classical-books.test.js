import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildBaseBaziViewModel } from '../../js/domain/bazi/buildBaseBaziViewModel.js';
import { calculateBazi } from '../../js/domain/bazi/calculateBazi.js';
import { describeProductChartReference, renderProductChartReference } from '../../js/ui/product/productChartReferences.js';
import { findProductClassicalNotes, findProductClimateNote } from '../../js/ui/product/productClassicalBooks.js';
import { branches, stems } from '../../js/domain/bazi/tenGods.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/content/reference/${name}.json`, import.meta.url)));
const catalog = read('classical-chart');
const library = read('classical-book-notes');

function birthPillars(birthDate, birthTime) {
  return buildBaseBaziViewModel(calculateBazi({ birthDate, birthTime, gender: 'male', trueSolarTime: false })).pillars;
}

test('十天干与十二节令月支逐一有且仅有一则调候参照', () => {
  for (const stem of stems) {
    for (const branch of branches) {
      const key = `climate:${stem}:${branch}`;
      const notes = findProductClassicalNotes(library, [key]);
      assert.equal(notes.length, 1, key);
      assert.match(notes[0].book, /穷通宝鉴/);
      assert.equal(findProductClimateNote(library, stem, branch)?.id, notes[0].id);
    }
  }
  assert.equal(findProductClimateNote(library, '壬', '2'), null);
});

test('公历同一天跨过立春节气，月柱释义按实际月支找不同原文章节', () => {
  const before = describeProductChartReference(birthPillars('2000-02-04', '00:30'), 'pillar:month:value', catalog, library);
  const after = describeProductChartReference(birthPillars('2000-02-04', '22:30'), 'pillar:month:value', catalog, library);
  assert.match(before.interpretation.text, /月支丑的本气己/);
  assert.match(after.interpretation.text, /月支寅的本气甲/);
  assert.equal(before.climate.id, 'qt-ren-chou');
  assert.equal(after.climate.id, 'qt-ren-yin');
  assert.equal(after.climateReading.meaning, after.climate.text);
  const html = renderProductChartReference(after, 'ready');
  assert.doesNotMatch(html, /参考出处|本月调候|三春壬水|三冬壬水/);
});

test('国印、六破与对应暗合的补充出处按真实对象匹配', () => {
  const [state] = findProductClassicalNotes(library, ['spirit:国印']);
  assert.match(state.text, /古书表从年干起查，软件以本盘日干/);
  const [broken] = findProductClassicalNotes(library, ['relation:地支六破']);
  assert.match(broken.text, /子酉、午卯/);
  assert.equal(broken.book, '《太黅》');
  assert.ok(findProductClassicalNotes(library, ['relation:午亥暗合']).some(note => note.id === 'sanming-hidden-combinations-examples'));
  assert.deepEqual(findProductClassicalNotes(library, ['relation:寅丑暗合']), []);
  assert.deepEqual(findProductClassicalNotes(library, ['combination:same-end-resource']), []);
});

test('纳音古籍解读只在盘上同时有城头土时展示石榴木的相应配合', () => {
  const pillars = birthPillars('1998-09-11', '00:30');
  const matched = describeProductChartReference(pillars, 'nayin:month:value', catalog, library);
  assert.equal(matched.title, '石榴木');
  assert.match(matched.classical[0].meaning, /这张盘的石榴木与城头土确实同见/);
  assert.equal(matched.classical[0].evidence, '月柱辛酉为石榴木，年柱戊寅为城头土');
  const partial = pillars.filter(item => item.key !== 'year');
  const single = describeProductChartReference(partial, 'nayin:month:value', catalog, library);
  assert.doesNotMatch(single.classical[0].meaning, /确实同见/);
  assert.equal(single.classical[0].url, matched.classical[0].url);
  const samePolarity = pillars.map(item => item.key === 'month' ? { ...item, pillar: '庚申' } : item);
  assert.equal(describeProductChartReference(samePolarity, 'nayin:month:value', catalog).signals.length, 0);
});

test('同为正官、七杀，分柱古籍解读随所点位置和当盘财印改变', () => {
  const early = birthPillars('1998-02-02', '00:30');
  const late = birthPillars('1998-02-02', '16:30');
  const original = describeProductChartReference(early, 'ten-god:year:stem', catalog, library);
  const revised = describeProductChartReference(late, 'ten-god:year:stem', catalog, library);
  assert.equal(original.title, '正官');
  assert.match(original.classical[0].title, /岁德正官/);
  assert.match(original.classical[0].meaning, /祖辈已有职分.*得到荫助/);
  assert.ok(original.classical.some(note => note.evidence === '年干丁见正官，年支丑的本气为正印'));
  assert.ok(original.classical.every(note => !note.evidence?.includes('偏财')));
  assert.ok(revised.classical.some(note => note.evidence === '年干丁见正官，时干甲见偏财'));

  const roles = birthPillars('1998-02-03', '04:30');
  const earlyKilling = describeProductChartReference(roles, 'ten-god:year:stem', catalog, library);
  const seatedOfficer = describeProductChartReference(roles, 'ten-god:day:main', catalog, library);
  assert.match(earlyKilling.classical[0].title, /年上七煞/);
  assert.ok(earlyKilling.classical.some(note => note.evidence === '年干丁见七杀，年支丑的本气为偏印'));
  assert.match(seatedOfficer.classical[0].title, /天元坐禄/);
  assert.ok(seatedOfficer.classical.every(note => !note.title.includes('岁德')));
  assert.match(describeProductChartReference(early, 'ten-god:hour:stem', catalog, library).classical[0].title, /时上一位贵/);
});

test('古籍存档不进入弹框，分柱详解只显示实际同见', () => {
  const { bookInterpretations, ...plainCatalog } = catalog;
  const early = birthPillars('1998-02-02', '00:30');
  const late = birthPillars('1998-02-02', '16:30');
  const example = describeProductChartReference(early, 'ten-god:year:stem', plainCatalog);
  const richer = describeProductChartReference(late, 'ten-god:year:stem', plainCatalog);
  const html = renderProductChartReference(example, 'ready');
  assert.match(html, /年干丁为正官[\s\S]*?小时候[\s\S]*?正官见印星[\s\S]*?年支丑本气见正印/);
  assert.match(html, /常见表现[\s\S]*?什么时候更容易发挥[\s\S]*?需要注意/);
  assert.doesNotMatch(html, /参考出处|其他柱位|正官见财星|时干甲见偏财/);
  assert.match(renderProductChartReference(richer, 'ready'), /正官见财星[\s\S]*?时干甲见偏财/);

  const day = describeProductChartReference(birthPillars('1998-02-03', '04:30'), 'ten-god:day:main', plainCatalog);
  assert.match(day.interpretation.text, /亲近关系[\s\S]*?承诺/);
  assert.doesNotMatch(day.interpretation.text, /师长|家教|早年/);
  assert.ok(day.signals.some(signal => signal.title === '正官与七杀同见' && signal.text.includes('照护分工')));
  const source = renderProductChartReference(describeProductChartReference(early, 'ten-god:year:stem', catalog), 'ready');
  assert.equal(source, html);
});

test('年干正财与年支本气正财匹配独立条目，月干正财内容不混入', () => {
  const annual = birthPillars('1998-01-15', '00:30');
  const seated = birthPillars('1998-09-11', '00:30');
  const monthly = birthPillars('2000-02-04', '00:30');
  const match = (pillars, position) => describeProductChartReference(pillars, `ten-god:${position}`, catalog);
  const visible = match(annual, 'year:stem');
  const main = match(seated, 'year:main');
  const month = match(monthly, 'month:stem');
  assert.deepEqual([visible.title, main.title, month.title], ['正财', '正财', '正财']);
  assert.equal(visible.interpretation.text, catalog.tenGodInterpretations.正财.year.stem);
  assert.equal(main.interpretation.text, catalog.tenGodInterpretations.正财.year.main);
  const html = renderProductChartReference(visible, 'ready');
  assert.match(html, /年干丁为正财[\s\S]*?小时候[\s\S]*?正财同见比劫[\s\S]*?月干癸见劫财/);
  assert.doesNotMatch(html, /其他柱位|参考出处|月干丁为正财|正财同见食伤/);
  assert.ok(!html.includes(month.interpretation.text));
});
