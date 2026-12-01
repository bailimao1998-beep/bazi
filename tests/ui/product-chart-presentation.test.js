import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from '../../js/application/baziWorkspace.js';
import { renderChart } from '../../js/ui/product/productChartView.js';
import { describeProductChartReference, renderProductChartReference } from '../../js/ui/product/productChartReferences.js';
import { renderReportDetail } from '../../js/ui/product/productReportViews.js';
import { branchElements, elementLabels, stemElements } from '../../js/domain/bazi/fiveElements.js';

const input = { name: '合成排盘显示验收', birthDate: '1998-09-11', birthTime: '00:30', gender: 'male', birthProvince: '河南省', birthplace: '郑州', birthLongitude: 113.6254, trueSolarTime: true, targetYear: 2026, selectedMonth: 11 };
const base = buildBaziWorkspace({ input });
const plain = html => html.replace(/<details class="p-details p-reference">[\s\S]*?<\/details>/g, '').replace(/<[^>]+>/g, ' ');

test('四柱与当前岁运以字色区分五行，单字旁不重复图例', () => {
  const html = renderChart(base, true);
  for (const [element, label] of Object.entries(elementLabels)) {
    assert.ok(html.includes(`data-chart-element="${element}">${label}</li>`));
  }
  function assertPillar(key, pillar) {
    for (const [part, char, element] of [['s', pillar.stem, stemElements[pillar.stem]], ['b', pillar.branch, branchElements[pillar.branch]]]) {
      const glyph = html.match(new RegExp(`<button[^>]*data-chart-relation-node="${key}-${part}"[^>]*>[\\s\\S]*?</button>`))?.[0];
      assert.ok(glyph);
      assert.ok(glyph.includes(`data-chart-element="${element}"`));
      assert.ok(glyph.includes(`p-chart-glyph-char">${char}</span>`));
      assert.match(glyph, new RegExp(`aria-label="[^"]+，${elementLabels[element]}"`));
      assert.equal(plain(glyph).trim(), char);
    }
  }
  for (const [index, pillar] of base.baseBaziViewModel.pillars.entries()) {
    assertPillar(['y', 'm', 'd', 'h'][index], pillar);
  }
  assertPillar('luck', base.luckImageReport.luckItems.find(item => item.isCurrent));
  assertPillar('year', base.yearImageReport.yearItem);
});

test('主盘保留按柱位平铺的十神、藏干、神煞和附表，释义通过弹框查看', () => {
  const html = renderChart(base, true);
  assert.match(html, /role="tab" data-chart-view="chart"[^>]*aria-selected="true"/);
  assert.match(html, /role="tab" data-chart-view="links"[^>]*aria-selected="false"/);
  const main = html.match(/<tbody class="p-chart-matrix-symbols">([\s\S]*?)<\/tbody>/)?.[1];
  const reference = html.match(/<tbody[^>]*data-chart-flat-reference>([\s\S]*?)<\/tbody>/)?.[1];
  assert.ok(main && reference);
  assert.match(main, /<th scope="row">十神<\/th>/);
  assert.doesNotMatch(reference, /data-chart-flat-band="hidden"/);
  const band = (section, kind) => Array.from(section.matchAll(new RegExp(`data-chart-flat-band="${kind}"[^>]*>([\\s\\S]*?)</tr>`, 'g')), match => match[1]).join('');
  const hidden = band(main, 'hidden'), spirits = band(reference, 'spirits'), details = band(reference, 'details');
  assert.ok(hidden && spirits && details);
  assert.doesNotMatch(html, /productChartReference|p-chart-reference-expanded|p-chart-reference-detail/);
  for (const section of [hidden, spirits, details]) assert.doesNotMatch(section, /<details/);
  function cells(section, pillar) {
    return Array.from(section.matchAll(new RegExp(`data-chart-pillar="${pillar.key}"[^>]*>([\\s\\S]*?)</td>`, 'g')), match => match[1]);
  }
  for (const pillar of base.baseBaziViewModel.pillars) {
    const [stems] = cells(hidden, pillar);
    const [spiritNames] = cells(spirits, pillar);
    const facts = cells(details, pillar);
    for (const [index, item] of pillar.hiddenStems.entries()) {
      const element = stemElements[item.stem];
      assert.ok(stems.includes(`data-chart-element="${element}">${item.stem}</b>`));
      assert.match(stems, new RegExp(`data-chart-reference="ten-god:${pillar.key}:${index}"[^>]*aria-haspopup="dialog"[^>]*><span class="up-button__label">${item.tenGod}</span>`));
    }
    assert.deepEqual(Array.from(spiritNames.matchAll(/<li>([\s\S]*?)<\/li>/g), match => plain(match[1]).trim()), pillar.shensha.map(item => item.name));
    assert.equal(Array.from(spiritNames.matchAll(/data-chart-reference="spirit:[^"]+"[^>]*aria-haspopup="dialog"/g)).length, pillar.shensha.length);
    assert.match(main, new RegExp(`data-chart-reference="ten-god:${pillar.key}:stem"[^>]*aria-haspopup="dialog"`));
    assert.match(facts[0], new RegExp(`data-chart-reference="ten-god:${pillar.key}:main"[^>]*aria-haspopup="dialog"`));
    assert.match(facts[1], new RegExp(`data-chart-reference="nayin:${pillar.key}:value"[^>]*aria-haspopup="dialog"`));
    assert.match(facts[2], new RegExp(`data-chart-reference="growth:${pillar.key}:value"[^>]*aria-haspopup="dialog"`));
    assert.match(facts[3], new RegExp(`data-chart-reference="void:${pillar.key}:value"[^>]*aria-haspopup="dialog"`));
    assert.deepEqual(facts.map(cell => plain(cell).trim()),
      [pillar.branchMainTenGod, pillar.nayin, pillar.twelveGrowth, pillar.voidBranches.join('、')]);
  }
  assert.ok(spirits.includes(`${base.chart.shensha.items.length} 种`));
});

test('词条的盘面落点和典籍按实际柱位匹配，未核对出处的词条保留本地释义', () => {
  const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));
  const workspace = buildBaziWorkspace({ input: { ...input, birthDate: '1971-10-03', birthTime: '00:40', trueSolarTime: false } });
  const { pillars } = workspace.baseBaziViewModel;
  const god = describeProductChartReference(pillars, 'ten-god:year:stem', catalog);
  assert.equal(god.title, '比肩');
  assert.match(god.match, /年干为辛，与日干辛相比，两干同五行、同阴阳/);
  assert.ok(god.sources.some(source => source.title.includes('论日为主')));
  const hidden = describeProductChartReference(pillars, 'ten-god:year:0', catalog);
  assert.match(hidden.match, /年支亥的藏干为壬.*伤官/);
  const nayin = describeProductChartReference(pillars, 'nayin:year:value', catalog);
  assert.match(nayin.match, /辛亥.*钗钏金/);
  assert.match(nayin.readings[0].text, /钗|手镯|首饰/);
  const index = pillars[0].shensha.findIndex(it => it.name === '驿马');
  const spirit = describeProductChartReference(pillars, `spirit:year:${index}`, catalog);
  assert.match(spirit.match, /年柱辛亥命中驿马/);
  assert.ok(spirit.sources.some(source => source.title.includes('论驿马')));
  const fallback = describeProductChartReference(pillars, `spirit:year:${index}`, { sources: {} });
  assert.ok(fallback.fallback);
  assert.match(renderProductChartReference(fallback, 'ready'), /这一处的解读暂未加载/);
  assert.doesNotMatch(renderProductChartReference(fallback, 'ready'), /复制原文链接/);
});

test('月干与月支主气同见比肩时，只讲实际落点', () => {
  const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));
  const workspace = buildBaziWorkspace({ input: { ...input, trueSolarTime: false } });
  const { pillars } = workspace.baseBaziViewModel;
  const stem = describeProductChartReference(pillars, 'ten-god:month:stem', catalog);
  const main = describeProductChartReference(pillars, 'ten-god:month:main', catalog);
  const hiddenMain = describeProductChartReference(pillars, 'ten-god:month:0', catalog);

  assert.equal(stem.title, '比肩');
  assert.equal(main.title, '比肩');
  assert.match(stem.location, /月柱 · 天干十神/);
  assert.match(main.location, /月柱 · 主气十神/);
  assert.notEqual(stem.interpretation.text, main.interpretation.text);
  assert.equal(main.interpretation.text, hiddenMain.interpretation.text);
  assert.match(stem.interpretation.text, /同辈|同事|同学|伙伴|同级/);
  assert.match(main.interpretation.placement, /月干和月支主气都见比肩/);
  const html = renderProductChartReference(main, 'ready');
  assert.match(html, /本盘解读[\s\S]*?月令比肩[\s\S]*?职业方向[\s\S]*?需要注意/);
  assert.doesNotMatch(html, /所以排作|典籍怎么说|查看取法|参考出处|其他柱位/);
  assert.equal(renderProductChartReference(main, 'loading'), '<p role="status">正在读取这一处的解读…</p>');

  const another = buildBaziWorkspace({ input: { ...input, birthDate: '1998-10-21', birthTime: '12:30', trueSolarTime: false } });
  const hiddenPeer = describeProductChartReference(another.baseBaziViewModel.pillars, 'ten-god:month:1', catalog);
  assert.equal(hiddenPeer.title, '比肩');
  assert.equal(hiddenPeer.interpretation.text, catalog.tenGodInterpretations.比肩.month.text);
  assert.match(hiddenPeer.interpretation.placement, /月支的中气/);
  assert.notEqual(hiddenPeer.interpretation.text, main.interpretation.text);
});

test('十二长生用日干对本柱地支，本柱旬空说明谁实际落空', () => {
  const catalog = JSON.parse(readFileSync(new URL('../../data/content/reference/classical-chart.json', import.meta.url)));
  const workspace = buildBaziWorkspace({ input: { ...input, birthDate: '1971-10-03', birthTime: '00:40', trueSolarTime: false } });
  const { pillars } = workspace.baseBaziViewModel;
  const growth = describeProductChartReference(pillars, 'growth:month:value', catalog);
  assert.equal(growth.title, '临官');
  assert.match(growth.match, /以日干辛对月支酉.*临官/);
  assert.equal(growth.interpretation.text, catalog.twelveGrowth.entries.临官);
  assert.ok(growth.sources.length);

  const dayVoid = describeProductChartReference(pillars, 'void:day:value', catalog);
  const yearVoid = describeProductChartReference(pillars, 'void:year:value', catalog);
  assert.equal(dayVoid.title, '子、丑旬空');
  assert.match(dayVoid.interpretation.text, /时支子落在本柱旬空/);
  assert.match(yearVoid.interpretation.text, /其余已排出的地支均未落在这两支中/);
  assert.match(renderProductChartReference(dayVoid, 'ready'), /时柱落空[\s\S]*?临到交接时还没定谁来做/);
  assert.doesNotMatch(renderProductChartReference(dayVoid, 'ready'), /论空亡|年柱落空/);
  assert.doesNotMatch(renderProductChartReference(yearVoid, 'ready'), /本盘出现的搭配|时柱落空/);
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

test('安卓命盘页只显示总览、画像和岁运目录，正文隐藏内部等级', () => {
  const html = renderChart(base, true);
  const directory = html.match(/<nav class="p-section-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(directory);
  assert.deepEqual(Array.from(directory.matchAll(/data-target="([^"]+)"/g), match => match[1]),
    ['productChartOverview', 'productChartReview', 'productChartTransit']);
  assert.doesNotMatch(html, /productChartEvidence|p-chart-evidence|data-chart-disclosure="evidence:/);
  const headings = Array.from(html.matchAll(/<h2 class="p-section-title" id="([^"]+)">([^<]+)<\/h2>/g), match => match.slice(1));
  assert.deepEqual(headings, [
    ['productChartOverview', '原局总览'], ['productChartReview', '分项画像'], ['productChartTransit', '大运与流年'],
  ]);
  assert.doesNotMatch(plain(html), /\bstrong\b|\bweak\b|\babsent\b|workChains|weightedCount|\[object Object\]/);
  assert.doesNotMatch(html, /<dd>\s*<\/dd>/);
});

test('精选判读保留报告入口，分项画像显示标签、重点和一段正文', () => {
  const html = renderChart(base, true);
  const overview = html.match(/<section class="p-card p-overview" data-natal-portrait>([\s\S]*?)<\/section>/)?.[1];
  assert.match(overview, /data-scope="natal"/);
  assert.match(overview, /data-portrait-headline[\s\S]*?展开原局 AI 报告/);
  assert.deepEqual([...overview.matchAll(/<p data-portrait-row="([^"]+)">/g)].map(item => item[1]),
    ['temperament', 'personality', 'rhythm']);
  assert.doesNotMatch(overview, /<details|解读依据|data-portrait-basis/);
  assert.doesNotMatch(overview.split('<div class="p-chart-report-invitation">')[0], /<dt>|<button|比如|建议|散个步/);
  assert.equal((overview.match(/data-scope="natal"/g) || []).length, 1);
  assert.match(html, /id="productChartOverview">原局总览/);
  const topics = Array.from(html.matchAll(/<article class="p-card p-chart-topic"[^>]*>([\s\S]*?)<\/article>/g), match => match[1]);
  assert.ok(topics.length);
  for (const topic of topics) {
    assert.match(topic, /<h3 class="p-chart-topic-label">[^<]+<\/h3>\s*<p class="p-chart-topic-headline">[^<]+<\/p>\s*<p class="p-chart-topic-body">[^<]+<\/p>/);
    assert.equal((topic.match(/<p\b/g) || []).length, 2);
    assert.doesNotMatch(topic, /<details|解读依据|断法依据|查看规则引用|原始聚合|p-chart-topic-reflection/);
  }
  const years = html.slice(html.indexOf('id="productChartTransit"'));
  assert.match(years, /data-chart-luck-summary>[\s\S]*?data-scope="luck"[^>]*>[\s\S]*?前后变化[\s\S]*?<\/section>/);
  assert.match(years, /data-chart-year-summary="2026"[\s\S]*?data-scope="year"[^>]*>[\s\S]*?机会与压力[\s\S]*?<\/li>/);
  assert.doesNotMatch(html, /productChartReports/);
});

test('生成之前介绍相应的报告内容，并保留明确的生成按钮', () => {
  for (const [scope, title, context, expected] of [
    ['natal', '原局报告', 'natal', /能力与事业.*金钱与关系.*经历核对/],
    ['luck', '大运报告', 'luck:2:癸亥', /前后段的侧重.*事业与关系.*换运交接/],
    ['year', '流年报告', 'year:2026:10', /事件轮廓.*机会与压力.*生活里的表现/],
  ]) {
    const html = renderReportDetail({}, title, context, false, { scope });
    assert.match(html, expected);
    assert.match(html, /data-action="run-report"[^>]*>[\s\S]*?AI 生成报告/);
    assert.match(html, /生成时使用你配置的 AI 服务额度/);
  }
  const needsConnection = renderReportDetail({}, '原局报告', 'natal', false, { aiReady: false });
  assert.match(needsConnection, /data-action="run-report"[^>]*>[\s\S]*?连接 AI 服务/);
  assert.match(needsConnection, /连接自己的 AI 服务后，可以回到这份报告/);
  assert.doesNotMatch(needsConnection, />AI 生成报告</);
});

test('示例能直接跳到解读和新建命盘，已保存命盘可以打开自己的问答', () => {
  const sample = renderChart(base, false);
  assert.match(sample, /data-target="productChartOverview"[^>]*>[\s\S]*?看示例解读/);
  assert.match(sample, /data-action="new"[^>]*>[\s\S]*?排我的命盘/);
  assert.doesNotMatch(sample, /data-action="chat-current"/);
  const saved = renderChart(base, true);
  assert.match(saved, /看命盘解读/);
  assert.match(saved, /data-action="chat-current"[^>]*>[\s\S]*?问这份命盘/);
  assert.doesNotMatch(saved, /排我的命盘/);
});

test('没有可展示画像时省去该段和目录入口', () => {
  const pillars = base.baseBaziViewModel.pillars.map(pillar =>
    pillar.key === 'month' ? { ...pillar, branchMainTenGod: '' } : pillar);
  const workspace = { ...base, baseBaziViewModel: { ...base.baseBaziViewModel, pillars } };
  const html = renderChart(workspace, true);
  assert.doesNotMatch(html, /id="productChartReview"|data-target="productChartReview"/);
  assert.match(html, /id="productChartTransit">大运与流年/);
});

test('出生前、起运前和超出已排范围不套用首运解读，也不能生成失配的岁运报告', () => {
  for (const [targetYear, label] of [[1990, '出生之前'], [1999, '起运前'], [2200, '已超出已排大运范围']]) {
    const workspace = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear } });
    const html = renderChart(workspace, true);
    assert.ok(html.includes(label));
    assert.doesNotMatch(html, /data-chart-year-summary=/);
    assert.doesNotMatch(html, /productYearForm|data-action="year"|data-action="luck"/);
    for (const scope of ['luck', 'year']) {
      const trigger = html.match(new RegExp(`<button[^>]*data-scope="${scope}"[^>]*>`))?.[0];
      assert.ok(trigger && /\bdisabled(?:\s|>)/.test(trigger), `${scope} report is disabled outside its scope`);
    }
    const natalButton = html.match(/<button[^>]*data-scope="natal"[^>]*>/)?.[0];
    assert.ok(natalButton && !/\bdisabled/.test(natalButton));
  }
  const normal = renderChart(base, true);
  assert.match(normal, /data-chart-year-summary="2026"/);
  assert.match(normal, /data-chart-transit-picker="year"/);
  assert.match(normal, /data-chart-transit-picker="luck"/);
  assert.doesNotMatch(normal, /productYearForm|data-action="year"|data-action="luck"/);
});

// selectedMonth is a solar-term month index: 10 maps to November, 11 to December.
test('交运月沿用内核流月序号，不把第11流月误当公历11月', () => {
  const before = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear: 2007, selectedMonth: 10 } });
  const after = rebuildBaziWorkspaceTransit({ workspace: base, input: { ...base.input, targetYear: 2007, selectedMonth: 11 } });
  assert.equal(before.luckImageReport.luckItems.some(item => item.isCurrent), false);
  assert.match(renderChart(before, true), /起运前/);
  assert.equal(after.luckImageReport.luckItems.find(item => item.isCurrent)?.ganZhi, '壬戌');
  const html = renderChart(after, true);
  assert.match(html, /行运定位参考 <time datetime="2007-12">2007年12月<\/time>/);
  assert.deepEqual(Array.from(html.matchAll(/data-chart-year-summary="(\d+)"/g), match => Number(match[1])), [2007]);
  assert.match(html, /data-chart-year-summary="2007" aria-current="true"/);
});
