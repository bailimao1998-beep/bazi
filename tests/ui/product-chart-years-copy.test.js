import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { renderProductChartYears } from '../../js/ui/product/productChartYears.js';

const base = buildBaziWorkspace({
  input: {
    birthDate: '1971-10-03', birthTime: '00:40', gender: 'male', birthplace: '北京',
    trueSolarTime: false, targetYear: 2026, selectedMonth: 10,
  },
});
const select = (targetYear, selectedMonth) => rebuildBaziWorkspaceTransit({
  workspace: base, input: { ...base.input, targetYear, selectedMonth },
});

function render(workspace) {
  const luck = workspace.luckImageReport.luckItems.find(item => item.isCurrent);
  return renderProductChartYears(workspace, { available: Boolean(luck), luck, message: '暂无可用大运' });
}

const years = html => [...html.matchAll(/data-chart-year-summary="(\d+)"/g)].map(match => Number(match[1]));
const decade = html => html.match(/<section[^>]+data-chart-luck-summary>[\s\S]*?<\/section>/)?.[0];
const annual = html => html.match(/<li[^>]+data-chart-year-summary="[\d]+"[^>]*>[\s\S]*?<\/li>/)?.[0];
const reflections = html => [...html.matchAll(/<p class="p-chart-year-reflection">([^<]+)<\/p>/g)]
  .map(match => match[1]);

test('每步大运只写一条阶段主线，流年只写所选年份的一件事', () => {
  const html = render(base);
  assert.match(html, /data-chart-luck-summary[\s\S]*?壬辰大运[\s\S]*?2019年12月—2029年12月/);
  assert.match(decade(html), /把做得顺手的一段合作，逐渐变成你负责的一块业务。若前几年仍在多头搭手/);
  assert.deepEqual(years(html), [2026]);
  assert.match(html, /2026" aria-current="true"[\s\S]*?若正在照顾孩子或带后辈[\s\S]*?原本只需协助的事，到了要紧处又得你亲自接手/);
  assert.doesNotMatch(html, /<button|<form|<select|原局时支|有孕|生育|调整交接时间和人员分工/);
  assert.equal(reflections(html).length, 2);
  assert.match(reflections(html)[0], /决定权有没有跟上责任.*结果有争议时由谁拍板/);
  assert.match(reflections(html)[1], /若接连几次都得你来收尾.*提醒、检查和时间安排/);

  const nextYear = render(select(2027, 10));
  assert.equal(decade(nextYear), decade(html));
  assert.deepEqual(years(nextYear), [2027]);
  assert.match(nextYear, /双方对什么时候该出手的理解不同。你以为对方能自己完成，对方却可能还在等你确认下一步/);
  assert.match(reflections(nextYear)[1], /还在等你点头.*确实有一步需要练习/);
});

test('交运月按上方选择取同一流年的正确大运，含流年所跨次年一月', () => {
  const before = render(select(2029, 10));
  const after = render(select(2029, 11));
  const nextJanuary = render(select(2029, 12));
  assert.deepEqual(years(before), [2029]);
  assert.deepEqual(years(after), [2029]);
  assert.deepEqual(years(nextJanuary), [2029]);
  assert.match(before, /2029" aria-current="true"[\s\S]*?双方愿意为共同计划腾出多少时间/);
  assert.match(after, /2029" aria-current="true"[\s\S]*?旧安排是否仍适合现在的工作、住处和时间/);
  assert.match(nextJanuary, /2029" aria-current="true"[\s\S]*?旧安排是否仍适合现在的工作、住处和时间/);
  assert.doesNotMatch(after, /壬辰大运|双方愿意为共同计划腾出多少时间/);
  assert.match(render(select(1970, 10)), /^<p class="p-chart-range-note">暂无可用大运<\/p>$/);
});

test('合破同见可提示家中安排反复，不把合直接当作好结果', () => {
  const workspace = buildBaziWorkspace({
    input: { ...base.input, birthDate: '1998-09-11', birthTime: '00:30' },
  });
  const html = render(workspace);
  assert.match(decade(html), /癸亥大运[\s\S]*?先谈好大方向，落实时又要重议[\s\S]*?谁出钱、谁持续照应/);
  assert.match(html, /一笔业务已经谈得来[\s\S]*?付款时间或追加成本上改口/);
  assert.match(reflections(html)[0], /同一个人跑手续、垫费用、盯后续/);
  assert.match(reflections(html)[1], /首款被新的验收要求拖住.*款项照付却多了返工/);
});

test('年龄明显不符可以少说，年份资料对不上也不借邻年叙述补位', () => {
  const preschool = buildBaziWorkspace({
    input: { ...base.input, birthDate: '2022-01-11', birthTime: '09:30' },
  });
  const html = render(preschool);
  assert.deepEqual(years(html), [2026]);
  assert.match(annual(html), /流年支午与原局日支子相冲/);
  assert.deepEqual(reflections(annual(html)), []);
  assert.doesNotMatch(html, /共同生活|业务|职责|进修计划|照顾孩子|共同开支/);

  const stale = render({ ...base, yearImageReport: select(2027, 10).yearImageReport });
  assert.deepEqual(years(stale), []);
  assert.match(stale, /壬辰大运/);
});

test('某个领域触发不够明确时，用所选岁运接触的柱位或十神解释', () => {
  const workspace = buildBaziWorkspace({
    input: { ...base.input, birthDate: '2001-07-18', birthTime: '09:36' },
  });
  const html = render(workspace);
  assert.match(decade(html), /壬辰大运[\s\S]*?运干与日干同为壬，是比肩，运支辰的主气为七杀/);
  assert.match(decade(html), /同辈间的协作、任务的时限和标准/);
  assert.match(reflections(decade(html))[0], /各自独立完成哪一段，哪一步需要共同决定/);
  assert.deepEqual(years(html), [2026]);
  assert.match(annual(html), /流年支午与原局月支未六合/);
  assert.match(reflections(annual(html))[0], /口头说好的配合，是否已经落实到双方都留出了时间/);
  assert.doesNotMatch(html, /盘面变化比较分散|结婚|破财|undefined/);

  const other = buildBaziWorkspace({
    input: { ...base.input, birthDate: '1995-06-05', birthTime: '10:11', gender: 'female' },
  });
  assert.match(decade(render(other)), /乙酉大运[\s\S]*?大运支酉与原局日支卯相冲/);
  assert.match(reflections(decade(render(other)))[0], /时间先后.*重新定下分工/);
});

test('大运按阶段中的年龄选择主题，儿童时期的跨度不提前套成人场景', () => {
  const workspace = buildBaziWorkspace({
    input: { ...base.input, birthDate: '2016-01-15', birthTime: '00:30', gender: 'female' },
  });
  const html = render(workspace);
  assert.match(decade(html), /2022年12月—2032年12月/);
  assert.doesNotMatch(decade(html), /报价|回款|结算|共同生活|业务|教养孩子/);
  assert.deepEqual(years(html), [2026]);
});

test('岁运入口分别位于对应解读下面，年份错配时不添加流年入口', () => {
  const luck = base.luckImageReport.luckItems.find(item => item.isCurrent);
  const actions = { luck: '<button data-scope="luck">壬辰大运</button>', year: '<button data-scope="year">2026年</button>' };
  const scopes = [];
  const action = (scope, label) => {
    scopes.push([scope, label]);
    return actions[scope];
  };
  const html = renderProductChartYears(base, { available: true, luck }, undefined, action);
  assert.deepEqual(scopes, [['luck', '壬辰大运'], ['year', '2026年']]);
  assert.match(decade(html), /<\/p>\s*<button data-scope="luck">壬辰大运<\/button>/);
  assert.match(html, /2026" aria-current="true"[\s\S]*?<\/p>\s*<button data-scope="year">2026年<\/button>/);
  const stale = renderProductChartYears({ ...base, yearImageReport: select(2027, 10).yearImageReport }, { available: true, luck }, undefined, action);
  assert.doesNotMatch(stale, /data-scope="year"/);
});
