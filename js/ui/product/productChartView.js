import { icon } from './productIcons.js';
import { e, button, notice } from './productViewHelpers.js';
import { productText } from './productContent.js';
import { renderUiBadge } from './components/primitives.js';
import { renderProductPillarReader } from './productChartReader.js';
import { renderProductChartYears } from './productChartYears.js';
import { buildProductNatalTopics } from './productNatalTopics.js';
import { buildProductNatalPortrait } from './productNatalPortrait.js';

// These helpers format existing facts only; the workspace and calculations stay untouched.
const text = value => productText(typeof value === 'string' ? value : String(value ?? ''))
  .replace(/\bstrong\b/g, '较强').replace(/\bweak\b/g, '较弱').replace(/\bmedium\b/g, '中等')
  .replace(/\babsent\b/g, '未见明确落点').replace(/\bpresent\b/g, '可见落点')
  .replace(/\bworkChains\b/g, '作用路径').replace(/\bweightedCount\b/g, '加权数量')
  .replace(/不一定|不必然/g, '未必').replace(/一定程度/g, '相应程度')
  .replace(/一定的|一定(?=承接|支持|能力|基础)/g, '相应')
  .replace(/(?:不等于|不代表)(?:必离婚|必发财|必有灾|必坐牢|必死亡)/g, '不能据此确认具体事件')
  .replace(/必离婚/g, '婚姻变化需复核').replace(/必发财/g, '财务收益需复核')
  .replace(/必有灾/g, '风险线索需复核').replace(/必坐牢|必死亡/g, '相关事件需复核')
  .replace(/皇粮体制之路成形/g, '体制或成熟平台是可观察的职业方向')
  .replace(/吃皇粮、进体制有底子/g, '职业上偏向制度清晰的平台')
  .replace(/就会/g, '容易')
  .replace(/一定|必定|必然/g, '可能').replace(/绝对/g, '');

function items(value) {
  const values = Array.isArray(value) ? value.flatMap(items) : value && typeof value === 'object'
    ? items(value.text || value.summary || value.description || value.question || value.label || '')
    : typeof value === 'string' && value.trim() ? [text(value.trim())] : [];
  return [...new Set(values.filter(Boolean))];
}
function list(value) {
  const rows = items(value);
  return rows.length ? `<ul class="p-chart-copy">${rows.map(row => `<li>${e(row)}</li>`).join('')}</ul>` : '';
}
function field(label, value) {
  const rows = items(value);
  return rows.length ? `<div class="p-chart-field"><dt>${e(label)}</dt><dd>${list(rows)}</dd></div>` : '';
}
function title(id, label) {
  return `<h2 class="p-section-title" id="${id}">${label}</h2>`;
}

function renderPillars(workspace, saved, context) {
  const { input, chart, baseBaziViewModel: view } = workspace;
  const calendar = chart.calendar || {}, solar = calendar.trueSolarTime || {};
  const originalDate = calendar.originalSolarDate || input.birthDate;
  const originalTime = calendar.originalTime || input.birthTime;
  const timeStatus = [calendar.daylightSaving?.applied ? '夏令时已还原' : '', solar.enabled ? solar.applied ? '真太阳时已校正' : '真太阳时未校正' : calendar.daylightSaving?.applied ? '' : '标准时排盘'].filter(Boolean).join(' · ');
  const corrected = solar.applied || calendar.daylightSaving?.applied;
  const solarNote = solar.note ? text(solar.note) : solar.enabled ? '请核对出生地点与时间校正口径。' : '未启用真太阳时校正。';
  return `<section class="p-chart-sheet p-chart-reader" aria-label="出生资料与四柱排盘">
    <header class="p-chart-identity"><div><p class="p-kicker">四柱命盘 · ${saved ? '本机档案' : '示例未保存'}</p><h2>${e(input.name || '未命名命盘')}</h2></div>${renderUiBadge({ label: input.gender === 'female' ? '女' : '男', tone: 'accent', className: 'p-chip' })}</header>
    <dl class="p-chart-birth"><div><dt>公历</dt><dd>${e(originalDate)} ${e(originalTime)}</dd></div><div><dt>农历</dt><dd>${e(String(view.birthInfo.lunarDate || '').replace(/^农历/, ''))}</dd></div><div><dt>出生地</dt><dd>${e(input.birthplace || '未提供')}</dd></div>${corrected ? `<div><dt>排盘时刻</dt><dd>${e(calendar.solarDate)} ${e(calendar.time)}</dd></div>` : ''}</dl>
    <div class="p-chart-entry">
      <p class="p-chart-time-status ${solar.enabled && !solar.applied ? 'p-chart-time-warning' : ''}">${icon('shield')}<span>${timeStatus}</span></p>
      ${button('reader-section', `${saved ? '看命盘解读' : '看示例解读'} ${icon('arrow')}`, 'data-target="productChartOverview" class="p-chart-reading-shortcut"')}
    </div>
    ${renderProductPillarReader(workspace, context)}
    <details class="p-details p-chart-more" data-chart-disclosure="calendar"><summary>历法与时间校正</summary><dl class="p-chart-calendar">${field('原始出生时刻', `${originalDate} ${originalTime}`)}${field('实际排盘时刻', `${calendar.solarDate || originalDate} ${calendar.time || originalTime}`)}${field('真太阳时', solarNote)}${calendar.daylightSaving?.applied ? field('夏令时', calendar.daylightSaving.note) : ''}</dl></details>
  </section>`;
}

function reportAction(scope, label, available = true) {
  return button('generate', `${e(label)} ${icon('arrow')}`, `data-scope="${scope}" class="p-chart-report-action" ${available ? '' : 'disabled'}`);
}

function renderTransitReportAction(scope, period) {
  const label = scope === 'luck' ? `细看${period}的前后变化` : `细看${period}的机会与压力`;
  return `<div class="p-chart-report-actions">${reportAction(scope, label)}</div>`;
}

function renderNatalOverview(portrait) {
  if (!portrait) return '<section class="p-card p-overview"><p>需要完整四柱才能显示这份原局画像。</p></section>';
  return `<section class="p-card p-overview" data-natal-portrait>
    <h3 class="p-portrait-headline" data-portrait-headline>${e(portrait.headline)}</h3>
    <div class="p-portrait-prose">${portrait.rows.map(row => `<p data-portrait-row="${e(row.key)}">${e(row.text)}</p>`).join('')}</div>
    <div class="p-chart-report-invitation">
      ${reportAction('natal', '展开原局 AI 报告')}
    </div>
  </section>`;
}

function renderTopics(topics) {
  return `<div class="p-chart-topic-list">${topics.map(topic => `<article class="p-card p-chart-topic" data-chart-topic="${e(topic.key)}">
    <h3 class="p-chart-topic-label">${e(text(topic.title))}</h3>
    <p class="p-chart-topic-headline">${e(text(topic.headline))}</p>
    <p class="p-chart-topic-body">${e(text(topic.text))}</p>
  </article>`).join('')}</div>`;
}

function renderChartNext(saved) {
  return saved
    ? `<div class="p-chart-next">${button('chat-current', '问这份命盘', 'class="p-secondary p-full"')}</div>`
    : `<section class="p-card p-chart-next p-chart-example-next">
      <h2>看看你自己的命盘</h2>
      <p>填写出生资料，就能查看自己的四柱、原局和岁运解读。</p>
      ${button('new', '排我的命盘', 'class="p-primary p-full"')}
    </section>`;
}

export function getChartTransitContext(workspace) {
  const year = Number(workspace.input.targetYear), luckItems = workspace.luckImageReport.luckItems;
  const luck = luckItems.find(item => item.isCurrent);
  if (luck) return { luck, available: true, label: `${luck.ganZhi}大运`, message: '' };
  const birthYear = Number(String(workspace.input.birthDate).slice(0, 4));
  if (year < birthYear) return { available: false, label: '出生年份之前', message: '所选年份早于出生年份，不展示对应岁运解读。' };
  if (luckItems.length && year <= luckItems[0].selectionYear) return { available: false, label: '起运前', message: '所选年月尚未起运，当前不套用首步大运生成流年解读。' };
  return { available: false, label: '已超出已排大运范围', message: '所选年月未落在当前已排大运范围，不沿用其他大运的背景解读。' };
}

export function renderChart(workspace, saved) {
  const topics = buildProductNatalTopics(workspace);
  const portrait = buildProductNatalPortrait(workspace);
  const context = getChartTransitContext(workspace);
  const directory = [['productChartOverview', '总览'], ...(topics.length ? [['productChartReview', '画像']] : []), ['productChartTransit', '岁运']];
  return `<div class="p-chart-content">
    ${renderPillars(workspace, saved, context)}
    <nav class="p-section-nav" aria-label="命盘阅读目录">${directory.map(([id, label]) => button('reader-section', label, `data-target="${id}"`)).join('')}</nav>
    ${title('productChartOverview', '原局总览')}${renderNatalOverview(portrait)}
    ${topics.length ? title('productChartReview', '分项画像') + renderTopics(topics) : ''}
    ${title('productChartTransit', '大运与流年')}${renderProductChartYears(workspace, context, text, renderTransitReportAction)}
    ${context.available ? '' : `<div class="p-chart-report-actions p-chart-transit-report-actions">
      ${reportAction('luck', '大运 AI 报告', false)}
      ${reportAction('year', `${workspace.input.targetYear}年报告`, false)}
    </div>`}
    ${renderChartNext(saved)}${notice()}
  </div>`;
}
