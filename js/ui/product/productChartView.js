import { icon } from './productIcons.js';
import { e, button, notice } from './productViewHelpers.js';
import { productText } from './productContent.js';
import { getCurrentTransitSelection } from '../../domain/transit/currentTransitSelection.js';
import { renderUiBadge, renderUiButton, renderUiField } from './components/primitives.js';
import { renderUiDisclosure } from './components/compositions.js';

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
  .replace(/一定|必定|必然/g, '可能').replace(/绝对/g, '');

function items(value) {
  const values = Array.isArray(value) ? value.flatMap(items) : value && typeof value === 'object'
    ? items(value.text || value.summary || value.description || value.question || value.label || '')
    : typeof value === 'string' && value.trim() ? [text(value.trim())] : [];
  return [...new Set(values.filter(Boolean))];
}
function list(value, className = '') {
  const rows = items(value);
  return rows.length ? `<ul class="p-chart-copy ${className}">${rows.map(row => `<li>${e(row)}</li>`).join('')}</ul>` : '';
}
function field(label, value) {
  const rows = items(value);
  return rows.length ? `<div class="p-chart-field"><dt>${e(label)}</dt><dd>${list(rows)}</dd></div>` : '';
}
function title(number, id, label) {
  return `<h2 class="p-section-title" id="${id}"><span>${number}</span>${label}</h2>`;
}

function pillarRow(pillars, label, render, className = '') {
  return `<tr class="${className}"><th scope="row">${label}</th>${pillars.map(p => `<td class="${p.key === 'day' ? 'p-chart-day' : ''}">${render(p)}</td>`).join('')}</tr>`;
}
function pillarHead(pillars) {
  return `<thead><tr><th scope="col"><span class="p-visually-hidden">排盘项目</span></th>${pillars.map(p => `<th scope="col" class="${p.key === 'day' ? 'p-chart-day' : ''}">${e(p.name)}</th>`).join('')}</tr></thead>`;
}
function renderPillars(workspace, saved) {
  const { input, chart, baseBaziViewModel: view } = workspace;
  const calendar = chart.calendar || {}, solar = calendar.trueSolarTime || {};
  const pillars = view.pillars;
  const originalDate = calendar.originalSolarDate || input.birthDate;
  const originalTime = calendar.originalTime || input.birthTime;
  const timeStatus = [calendar.daylightSaving?.applied ? '夏令时已还原' : '', solar.enabled ? solar.applied ? '真太阳时已校正' : '真太阳时未校正' : calendar.daylightSaving?.applied ? '' : '标准时排盘'].filter(Boolean).join(' · ');
  const corrected = solar.applied || calendar.daylightSaving?.applied;
  const hiddenStems = p => (p.hiddenStems || []).map(h => `<span class="p-chart-hidden" aria-label="${e(h.role || '')}藏干 ${e(h.stem)} ${e(h.tenGod)}"><span>${e(h.stem)}</span><span>${e(h.tenGod)}</span></span>`).join('') || '<span class="p-chart-missing">—</span>';
  const meta = [pillarRow(pillars, '主气<br>十神', p => e(p.branchMainTenGod || '—')), pillarRow(pillars, '纳音', p => e(p.nayin || '—')), pillarRow(pillars, '十二<br>长生', p => e(p.twelveGrowth || '—')), pillarRow(pillars, '本柱<br>旬空', p => e(p.voidBranches?.join('、') || '—')), pillarRow(pillars, '神煞', p => list(p.shensha?.map(s => s.name), 'p-chart-shensha') || '<span class="p-chart-missing">—</span>')].join('');
  const solarNote = solar.note ? text(solar.note) : solar.enabled ? '请核对出生地点与时间校正口径。' : '未启用真太阳时校正。';
  return `<section class="p-chart-sheet" aria-label="出生资料与四柱排盘">
    <header class="p-chart-identity"><div><p class="p-kicker">四柱命盘 · ${saved ? '本机档案' : '示例未保存'}</p><h2>${e(input.name || '未命名命盘')}</h2></div>${renderUiBadge({ label: input.gender === 'female' ? '女' : '男', tone: 'accent', className: 'p-chip' })}</header>
    <dl class="p-chart-birth"><div><dt>公历</dt><dd>${e(originalDate)} ${e(originalTime)}</dd></div><div><dt>农历</dt><dd>${e(String(view.birthInfo.lunarDate || '').replace(/^农历/, ''))}</dd></div><div><dt>出生地</dt><dd>${e(input.birthplace || '未提供')}</dd></div>${corrected ? `<div><dt>排盘时刻</dt><dd>${e(calendar.solarDate)} ${e(calendar.time)}</dd></div>` : ''}</dl>
    <p class="p-chart-time-status ${solar.enabled && !solar.applied ? 'p-chart-time-warning' : ''}">${icon('shield')}<span>${timeStatus}</span></p>
    <table class="p-chart-table p-pillars" aria-label="年柱月柱日柱时柱对照表">${pillarHead(pillars)}<tbody>${pillarRow(pillars, '天干<br>十神', p => e(p.stemTenGod || '—'))}${pillarRow(pillars, '天干', p => `<span class="p-chart-stem">${e(p.stem)}</span>`, 'p-chart-main-row')}${pillarRow(pillars, '地支', p => `<span class="p-chart-branch">${e(p.branch)}</span>`, 'p-chart-main-row')}${pillarRow(pillars, '藏干', hiddenStems, 'p-chart-hidden-row')}</tbody></table>
    <details class="p-details p-chart-more" data-chart-disclosure="pillar-details"><summary>纳音、十二长生与神煞</summary><table class="p-chart-table p-chart-extra-table" aria-label="四柱补充资料">${pillarHead(pillars)}<tbody>${meta}</tbody></table><p class="p-chart-footnote">十二长生以日主为参照，旬空按各柱分别列示；神煞需结合原局与岁运复核。</p>
    <details class="p-details p-chart-more" data-chart-disclosure="calendar"><summary>历法与时间校正</summary><dl class="p-chart-calendar">${field('原始出生时刻', `${originalDate} ${originalTime}`)}${field('实际排盘时刻', `${calendar.solarDate || originalDate} ${calendar.time || originalTime}`)}${field('真太阳时', solarNote)}${calendar.daylightSaving?.applied ? field('夏令时', calendar.daylightSaving.note) : ''}${field('排盘口径', view.birthInfo.calendarNotes)}</dl></details></details>
  </section>`;
}

function evidenceGroups(report) {
  const seen = new Set();
  return [['core', '主要依据'], ['support', '补充线索'], ['tension', '牵制线索']].map(([key, label]) => ({ key, label, images: (report.coreImages?.[key] || []).filter(image => {
    const id = image.id || image.sourceRuleId || JSON.stringify([image.name, image.brief, image.evidence]);
    if (seen.has(id)) return false;
    seen.add(id); return true;
  }) })).filter(group => group.images.length);
}
function renderEvidence(report) {
  const groups = evidenceGroups(report);
  if (!groups.length) return '<section class="p-card p-chart-empty"><p>当前证据不足，暂不形成独立判断。</p></section>';
  return groups.map(group => `<section class="p-chart-evidence-group"><p class="p-chart-group-label">${group.label}<span>${group.images.length} 项</span></p>${group.images.map(image => `<details class="p-card p-chart-evidence" data-chart-disclosure="evidence:${e(image.id || image.sourceRuleId || image.name)}"><summary><span><b>${e(text(image.name || '取象依据'))}</b>${image.brief ? `<small>${e(text(image.brief))}</small>` : ''}</span></summary><div class="p-chart-detail-body"><dl>${field('断法依据', image.evidence)}${items(image.activationConditions).length ? field('成立条件', image.activationConditions) : field('适用与限制', image.conditions)}${field('反证条件', image.counterEvidence)}</dl>${image.sourceRuleId || image.id ? `<details class="p-details p-reference"><summary>查看规则来源</summary><p>规则标识：${e(image.sourceRuleId || image.id)}</p></details>` : ''}</div></details>`).join('')}</section>`).join('');
}

function reviewLimits(domain) {
  // The engine's `condition` field contains weakening/blocking notes, not positive activation facts.
  const restrictions = items(domain.condition), counter = items(domain.counterEvidence);
  const overlap = restrictions.filter(row => counter.includes(row));
  return field('成立条件', domain.activationConditions)
    + field('待核限制', restrictions.filter(row => !overlap.includes(row)))
    + field('反证条件', counter.filter(row => !overlap.includes(row)))
    + (overlap.length ? `<div class="p-chart-field"><dt>待核限制与反证线索</dt><dd>${list(overlap)}<p class="p-chart-footnote">以上内容在原结果中同时列为限制与反证，合并展示，需人工区分。</p></dd></div>` : '');
}
function renderReview(report) {
  const imageMap = new Map((report.mergedComposition?.images || []).map(image => [image.id, image]));
  return `<div class="p-review-list p-chart-review-list">${(report.twelveDomains || []).map(domain => {
    const judgement = items(domain.judgement || domain.summary);
    const preview = judgement[0] || '当前资料不足，展开查看已有依据。';
    const linked = [domain.primaryProfessionalImage, domain.supportProfessionalImage, domain.tensionProfessionalImage].map(ref => imageMap.get(ref?.id)).filter(Boolean);
    const facts = linked.flatMap(image => items(image.evidence));
    const refs = [...new Set([...(domain.narrativeSourceRuleIds || []), ...(domain.compositionRuleIds || [])])];
    return `<details class="p-card p-review p-chart-review" data-chart-disclosure="review:${e(domain.key || domain.title)}"><summary><span><b>${e(text(domain.title || domain.label || '专业复核'))}</b><small>${e(preview)}</small></span></summary><div class="p-chart-detail-body"><dl>${field('主断倾向', judgement)}${field('断法依据', facts)}${field('现实应象', domain.manifestation)}</dl>${!facts.length ? '<p class="p-chart-footnote">当前缺少单列的结构事实，可展开原始资料继续复核。</p>' : ''}
      <details class="p-details p-chart-review-more" data-chart-disclosure="review-more:${e(domain.key || domain.title)}"><summary>完整依据与复核条件</summary><dl>${field('断法说明', linked.map(image => image.semantic?.formation))}${reviewLimits(domain)}${field('师傅复核点', domain.checkPoints)}</dl>${!items(domain.activationConditions).length ? '<p class="p-chart-footnote">当前数据未单独列出正向成立条件，需结合断法依据复核，不能据此确认具体事件。</p>' : ''}
      <details class="p-details" data-chart-disclosure="review-raw:${e(domain.key || domain.title)}"><summary>原始聚合资料</summary><p class="p-chart-footnote">保留原始聚合线索供核对，不代表每条都已成立。</p><dl>${field('结构说明', domain.structureBasis)}${field('原始复核资料', domain.evidence)}</dl></details>
      ${refs.length ? `<details class="p-details p-reference"><summary>查看规则引用</summary><ul>${refs.map(ref => `<li>${e(ref)}</li>`).join('')}</ul></details>` : ''}</details></div></details>`;
  }).join('')}</div>`;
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

function renderTransit(workspace) {
  const year = workspace.input.targetYear;
  const context = getChartTransitContext(workspace), currentLuck = context.luck;
  const now = getCurrentTransitSelection();
  const start = workspace.chart.luckCycles;
  const referenceMonth = String(workspace.monthImageReport?.monthItem?.startAt || '').match(/^(\d{4})-(\d{2})/);
  return `<section class="p-card p-chart-transit">
    <div class="p-chart-transit-heading"><div><p class="p-kicker">正在查看</p><h3>${year} 年 · ${e(workspace.yearImageReport.yearItem?.ganZhi || '')}</h3></div>${Number(year) !== now.targetYear ? button('year', '回到今年', `class="p-link" data-year="${now.targetYear}" data-month="${now.selectedMonth}"`) : renderUiBadge({ label: '今年', tone: 'accent', className: 'p-chip' })}</div>
    ${referenceMonth ? `<p class="p-context">行运定位参考：${referenceMonth[1]}年${Number(referenceMonth[2])}月</p>` : ''}
    <div class="p-chart-luck-context"><b>${e(context.label)}</b><span>${e(currentLuck?.yearRange || '')}</span></div>
    ${renderUiDisclosure({ title: '起运与顺逆', className: 'p-details p-chart-start', attributes: { 'data-chart-disclosure': 'luck-start' }, contentHtml: `<dl>${field('行运方向', start?.directionLabel)}${field('起运年龄', start?.startAgeText)}${field('起运说明', start?.startNote)}</dl>` })}
    <h4 class="p-chart-selector-label">选择大运</h4><div class="p-scroll-row p-chart-luck-options" aria-label="选择大运">${workspace.luckImageReport.luckItems.map(item => renderUiButton({ action: 'luck', className: `p-transit ${item.isCurrent ? 'selected' : ''}`, attributes: { 'aria-pressed': Boolean(item.isCurrent), 'data-year': item.selectionYear, 'data-month': item.selectionMonth }, contentHtml: `<b>${e(item.ganZhi)}</b><span>${e(item.ageRange)}</span><small>${e(item.selectionYear)}年起</small>` })).join('')}</div>
    <form id="productYearForm" class="p-year-form" novalidate>${renderUiField({ id: 'productTargetYear', name: 'targetYear', label: '查看年份', value: year, required: true, attributes: { inputmode: 'numeric', maxlength: 4, pattern: '(?:19|20|21|22)[0-9]{2}' } })}${renderUiButton({ type: 'submit', label: '切换年份' })}</form>
    ${context.available ? `<div class="p-scroll-row p-chart-year-options" aria-label="选择流年">${workspace.yearImageReports.map(report => renderUiButton({ action: 'year', className: `p-year ${report.yearItem.year === year ? 'selected' : ''}`, attributes: { 'data-year': report.yearItem.year, 'aria-pressed': report.yearItem.year === year }, contentHtml: `${e(report.yearItem.year)}<small>${e(report.yearItem.ganZhi)}</small>` })).join('')}</div><dl class="p-chart-year-overview">${field('流年主线', workspace.yearImageReport.summary.overview)}</dl>` : `<p class="p-chart-range-note">${e(context.message)}</p>`}
  </section>`;
}

export function renderChart(workspace, saved) {
  const report = workspace.natalImageReport;
  const context = getChartTransitContext(workspace), currentLuck = context.luck;
  return `<div class="p-chart-content">
    ${renderPillars(workspace, saved)}
    <nav class="p-section-nav" aria-label="命盘阅读目录">${[['productChartOverview', '总览'], ['productChartEvidence', '依据'], ['productChartReview', '复核'], ['productChartTransit', '岁运']].map(([id, label]) => button('reader-section', label, `data-target="${id}"`)).join('')}</nav>
    ${title('01', 'productChartOverview', '一句话总览')}<section class="p-card p-overview"><p>${e(text(report.structureSynopsis?.headline || report.masterSummary?.verdictLine || report.summary?.mainImage || '当前资料不足，需进一步复核。'))}</p><small>主断倾向 · 结合下方依据复核</small></section>
    ${title('02', 'productChartEvidence', '证据链')}${renderEvidence(report)}
    ${title('03', 'productChartReview', '专业复核卡片')}${renderReview(report)}
    ${title('04', 'productChartTransit', '大运流年')}${renderTransit(workspace)}
    ${title('05', 'productChartReports', 'AI 生成报告')}<p class="p-muted">按所选命盘与岁运生成，使用自己的 AI 配置。</p><div class="p-report-menu">${[['natal', '原局报告'], ['luck', currentLuck ? `${currentLuck.ganZhi}大运报告` : '大运报告'], ['year', `${workspace.input.targetYear}年报告`]].map(([scope, label]) => button('generate', `${e(label)} <span>→</span>`, `data-scope="${scope}" class="p-card" ${scope !== 'natal' && !context.available ? 'disabled' : ''}`)).join('')}</div>${button('chat', '选择档案开始问答', 'class="p-primary p-full"')}${notice()}
  </div>`;
}
