import { e } from './productViewHelpers.js';
import { icon } from './productIcons.js';
import { renderUiButton } from './components/primitives.js';
import { openUiSheet } from './components/overlay.js';
import { mountUiCompositions } from './components/compositions.js';
import { branchElements, elementLabels, stemElements } from '../../domain/bazi/fiveElements.js';
import { buildProductChartRelationFacts } from './productChartRelationFacts.js';
import { describeMatchedProductChartRelations, explainProductChartRelationImpact } from './productChartRelationExplanation.js';
import { openProductChartLuckPicker, openProductChartYearPicker } from './productChartTransitPickers.js';
import { describeProductChartReference, loadProductChartReferences, renderChartReferenceTerm, renderProductBookIndex, renderProductChartReference, renderProductReadingBody, renderProductReadingCard } from './productChartReferences.js';
import { buildProductChartCombinations, loadProductChartCombinations } from './productChartCombinations.js';
import { loadProductClassicalBooks } from './productClassicalBooks.js';

const pillarKeys = { year: 'y', month: 'm', day: 'd', hour: 'h' };
const groupTitles = {
  natal: '原局', luck: '大运与原局', year: '流年与原局',
  cross: '流年与大运', hidden: '柱内藏干',
};

function readerTransit(workspace, context) {
  const monthStart = workspace.monthImageReport?.monthItem?.startAt;
  const referenceMonth = String(monthStart || '').match(/^(\d{4})-(\d{2})/);
  const birthMonth = String(workspace.chart.calendar?.originalSolarDate || workspace.input.birthDate || '').slice(0, 7);
  const year = Number(workspace.input.targetYear);
  const yearAvailable = referenceMonth && /^\d{4}-\d{2}$/.test(birthMonth)
    ? referenceMonth[0] >= birthMonth
    : year >= Number(birthMonth.slice(0, 4));
  return {
    year, referenceMonth, yearAvailable,
    luck: yearAvailable ? (context.luck ?? null) : null,
    yearPillar: yearAvailable ? workspace.yearImageReport.yearItem?.ganZhi : undefined,
  };
}

function glyph(key, part, character, name) {
  if (!character || character === '—') return '<span class="p-chart-glyph p-chart-glyph--missing" aria-label="未排">—</span>';
  const stem = part === 's';
  const position = stem && key === 'd' ? '日主' : `${name}${stem ? '干' : '支'}`;
  const label = `${position} ${character}`;
  const element = (stem ? stemElements : branchElements)[character];
  const elementLabel = elementLabels[element];
  return renderUiButton({
    contentHtml: `<span class="p-chart-glyph-char">${e(character)}</span>`,
    variant: 'ghost', className: `p-chart-glyph p-chart-glyph--${stem ? 'stem' : 'branch'}`,
    attributes: {
      'data-chart-relation-node': `${key}-${part}`, 'data-chart-node-label': label, 'data-chart-element': element,
      'aria-label': elementLabel ? `${label}，${elementLabel}` : label,
      'aria-pressed': 'false', 'aria-controls': 'productChartRelations',
    },
  });
}

function timeTile(key, name, caption, pillar, emptyLabel) {
  const [stem, branch] = Array.from(pillar || '');
  return `<section class="p-chart-time-tile" aria-label="${name}">
    ${renderUiButton({
      variant: 'ghost', className: 'p-chart-time-picker',
      attributes: { 'data-chart-transit-picker': key, 'aria-label': `切换${name}`, 'aria-haspopup': 'dialog' },
      contentHtml: `<span class="p-chart-time-name">${name}</span><span class="p-chart-time-caption">${e(caption)}</span>`,
      trailingHtml: icon('chevronDown'),
    })}
    ${stem && branch ? `<div class="p-chart-time-glyphs">${glyph(key, 's', stem, name)}${glyph(key, 'b', branch, name)}</div>` : `<p class="p-chart-time-unavailable">${e(emptyLabel)}</p>`}
  </section>`;
}

function hiddenCell(pillar) {
  const entries = (pillar.hiddenStems || []).map(({ stem, tenGod, role }, index) => {
    const element = stemElements[stem];
    return `<li class="p-chart-hidden-entry"><span class="up-sr-only">${e(role || '')}${e(elementLabels[element])}</span><b class="p-chart-hidden-stem" data-chart-element="${e(element)}">${e(stem)}</b>${renderChartReferenceTerm('ten-god', pillar, index, tenGod, `藏干${stem}`)}</li>`;
  });
  return entries.length ? `<ul class="p-chart-hidden-list">${entries.join('')}</ul>` : '';
}

function spiritsCell(pillar) {
  const entries = (pillar.shensha || []).map(({ name }, index) => `<li>${renderChartReferenceTerm('spirit', pillar, index, name)}</li>`);
  return entries.length ? `<ul class="p-chart-spirit-list">${entries.join('')}</ul>` : '';
}

function matrixRow(pillars, labelHtml, content, { style = '', band } = {}) {
  return `<tr class="p-chart-matrix-row${style ? ` p-chart-matrix-row--${style}` : ''}"${band ? ` data-chart-flat-band="${band}"` : ''}>
    <th scope="row">${labelHtml}</th>${pillars.map(pillar =>
      `<td class="p-chart-matrix-cell${pillar.key === 'day' ? ' p-chart-matrix-cell--day' : ''}" data-chart-pillar="${e(pillar.key)}">${content(pillar) || '<span class="p-chart-flat-empty" aria-label="未见">—</span>'}</td>`
    ).join('')}
  </tr>`;
}

function renderMatrix(pillars) {
  const side = (pillar, part) => glyph(pillarKeys[pillar.key], part, part === 's' ? pillar.stem : pillar.branch, pillar.name.replace(/柱$/, ''));
  const count = new Set(pillars.flatMap(pillar => (pillar.shensha || []).map(item => item.name))).size;
  const extra = [
    ['主气<wbr>十神', pillar => renderChartReferenceTerm('ten-god', pillar, 'main', pillar.branchMainTenGod, '主气')],
    ['纳音', pillar => renderChartReferenceTerm('nayin', pillar, 'value', pillar.nayin)],
    ['十二<wbr>长生', pillar => renderChartReferenceTerm('growth', pillar, 'value', pillar.twelveGrowth, '十二长生')],
    ['本柱<wbr>旬空', pillar => renderChartReferenceTerm('void', pillar, 'value', pillar.voidBranches?.join('、'), '旬空')],
  ];
  return `<table class="p-chart-matrix" aria-label="原局四柱">
    <colgroup><col class="p-chart-matrix-label-col"><col span="4"></colgroup>
    <thead><tr><th scope="col"><span class="up-sr-only">项目</span></th>${pillars.map(pillar =>
      `<th scope="col"${pillar.key === 'day' ? ' class="p-chart-matrix-cell--day"' : ''}>${renderChartReferenceTerm('pillar', pillar, 'value', pillar.name)}</th>`
    ).join('')}</tr></thead>
    <tbody class="p-chart-matrix-symbols">
      ${matrixRow(pillars, '十神', pillar => renderChartReferenceTerm('ten-god', pillar, 'stem', pillar.stemTenGod, '天干'))}
      ${matrixRow(pillars, '天干', pillar => side(pillar, 's'), {style: 'symbol'})}
      ${matrixRow(pillars, '地支', pillar => side(pillar, 'b'), {style: 'symbol'})}
      ${matrixRow(pillars, '藏干', hiddenCell, {style: 'stack', band: 'hidden'})}
    </tbody>
    <tbody class="p-chart-matrix-reference" data-chart-flat-reference>
      ${extra.map(([label, content]) => matrixRow(pillars, label, content, {band: 'details'})).join('')}
      ${matrixRow(pillars, `神煞<small class="p-chart-matrix-count">${count} 种</small>`, spiritsCell, {style: 'stack', band: 'spirits'})}
    </tbody>
  </table>`;
}

export function renderProductPillarReader(workspace, context) {
  const { year, luck, yearPillar, yearAvailable, referenceMonth } = readerTransit(workspace, context);
  const pillars = workspace.baseBaziViewModel.pillars;
  return `<div data-product-pillar-reader>
    <div class="p-chart-view-switch" role="tablist" aria-label="命盘视图">
      ${[['chart', '基本排盘'], ['links', '干支关系']].map(([key, label]) => renderUiButton({
        label, variant: 'ghost', className: 'p-chart-view-tab',
        attributes: {
          id: `productChartTab-${key}`, role: 'tab', 'data-chart-view': key, 'aria-controls': 'productChartMode',
          'aria-selected': String(key === 'chart'), tabindex: key === 'chart' ? 0 : -1,
        },
      })).join('')}
    </div>
    <div id="productChartMode" role="tabpanel" aria-labelledby="productChartTab-chart">
      <div class="p-chart-transit-pair">
        ${timeTile('luck', '大运', luck?.ageRange || '', luck?.ganZhi, yearAvailable ? context.label : '出生之前')}
        ${timeTile('year', '流年', `${year}年`, yearPillar, yearAvailable ? '暂无流年' : '出生之前')}
      </div>
      <div class="p-chart-reference-row">
        ${referenceMonth ? `<p class="p-chart-reference">行运定位参考 <time datetime="${referenceMonth[0]}">${referenceMonth[1]}年${Number(referenceMonth[2])}月</time></p>` : ''}
        ${renderUiButton({ label: '典籍索引', variant: 'ghost', size: 'compact', className: 'p-chart-book-action', attributes: { 'data-chart-book-index': '', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' } })}
        <p class="p-chart-relation-hint">点干支看关系 · 点下划线词条看释义</p>
      </div>
      <ul class="p-chart-element-legend" aria-label="五行配色">${Object.entries(elementLabels).map(([key, label]) =>
        `<li class="p-chart-element-legend-item" data-chart-element="${key}">${label}</li>`).join('')}</ul>
      ${renderMatrix(pillars)}
      <section id="productChartRelations" class="p-chart-relation-pane" aria-label="干支关系" data-chart-relation-pane hidden></section>
    </div>
  </div>`;
}

function recordKey(record) {
  return `${record.group}:${record.title}`;
}

function partnerLabel(record, pair, anchor) {
  if (!anchor || record.group === 'hidden' || pair.nodes.length !== 2) return pair.label;
  const names = pair.label.split(' × ');
  return names.length === 2 && names.includes(anchor) ? names.find(name => name !== anchor) || pair.label : pair.label;
}

function renderRelationImpact(impact) {
  return impact ? `<p id="productChartRelationImpact" class="p-chart-relation-impact" data-chart-relation-impact>${e(impact)}</p>` : '';
}

function relationBookButton(record) {
  return renderUiButton({ label: '查看解读', variant: 'ghost', size: 'compact', className: 'p-chart-book-action', attributes: {
    'data-chart-relation-book': recordKey(record), 'aria-haspopup': 'dialog', 'aria-expanded': 'false',
  } });
}

function relationButton(record, selected, showReading, impact, anchor) {
  const button = renderUiButton({
    variant: 'ghost', className: `p-chart-relation-record${selected ? ' is-selected' : ''}`,
    attributes: {
      'data-chart-relation-record': recordKey(record), 'aria-pressed': String(selected),
      'aria-describedby': impact ? 'productChartRelationImpact' : undefined,
    },
    contentHtml: `<span class="p-chart-relation-title-row"><span class="p-chart-relation-title">${e(record.title)}</span>${record.pairs.length > 1 ? `<span class="p-chart-relation-count">${record.pairs.length} 处</span>` : ''}</span><span class="p-chart-relation-pairs">${record.pairs.map(pair =>
      `<span class="p-chart-relation-pair">${e(partnerLabel(record, pair, anchor))}${pair.note ? `<small class="p-chart-relation-note">${e(pair.note)}</small>` : ''}</span>`
    ).join('')}</span>`,
  });
  if (!showReading) return button;
  return `<div class="p-chart-relation-item">${button}${renderRelationImpact(impact)}${relationBookButton(record)}</div>`;
}

function renderRelationContext(current, showReading, impact) {
  if (!current) return '';
  return `<section id="productChartRelationContext" class="p-chart-relation-context" data-chart-relation-context aria-live="polite">
    <div class="p-chart-relation-context-head">
      <strong>${e(current.title)}</strong>
      <span class="p-chart-relation-source">${e(groupTitles[current.group])}</span>
      <span class="p-chart-relation-role p-chart-relation-role--related">虚线框标出关联位置</span>
    </div>
    ${renderRelationImpact(impact)}
    ${showReading ? relationBookButton(current) : ''}
  </section>`;
}

function renderCombinations(combinations) {
  return `<h4>组合取象</h4>${combinations.map(item => renderUiButton({
    variant: 'ghost', className: 'p-chart-relation-record p-chart-combination-record',
    attributes: { 'data-chart-combination': item.id, 'aria-haspopup': 'dialog', 'aria-expanded': 'false' },
    contentHtml: `<span class="p-chart-relation-title">${e(item.title)}</span><span class="p-chart-relation-pair">${e(item.evidence)}</span>`,
    trailingHtml: icon('arrow'),
  })).join('')}`;
}

function renderCombinationDetail(item) {
  return renderProductReadingCard(renderProductReadingBody({
    text: item.interpretation, location: item.evidence, points: [['需要注意', item.review]],
  }));
}

function renderRelations(records, label, current, explicit, impact) {
  const anchor = label?.replace(' ', '');
  return `<header class="p-chart-relation-heading">
    <h3>${label ? `<span class="p-chart-relation-role p-chart-relation-role--selected">已选</span> ${e(label)}` : '全部关系'}</h3>
    ${label ? renderUiButton({ label: '查看全部', variant: 'ghost', size: 'compact', className: 'p-chart-relation-all', attributes: { 'data-chart-open-relations': '' } }) : ''}
  </header>
  ${renderRelationContext(current, !explicit, explicit ? '' : impact)}
  <section class="p-chart-relation-group p-chart-combinations" aria-label="组合取象" data-chart-combinations hidden></section>
  ${Object.entries(groupTitles).map(([group, title]) => {
    const groupRecords = records.filter(record => record.group === group);
    return groupRecords.length ? `<div class="p-chart-relation-group" data-chart-relation-group="${group}"><h4>${title}</h4>${groupRecords.map(record =>
      relationButton(record, current === record, explicit === record, explicit === record ? impact : '', anchor)
    ).join('')}</div>` : '';
  }).join('')}
  ${records.length ? '' : '<p class="p-chart-relation-empty" data-chart-relations-empty>当前没有已匹配的关系</p>'}`;
}

export function mountProductPillarReader(root, workspace, context, state, { onTransitSelect } = {}) {
  const reader = root.querySelector('[data-product-pillar-reader]');
  if (!reader) return () => {};
  const pane = reader.querySelector('[data-chart-relation-pane]');
  const reference = reader.querySelector('[data-chart-flat-reference]');
  const pillars = workspace.baseBaziViewModel.pillars;
  const natalRelations = workspace.baseBaziViewModel.relations;
  const mode = reader.querySelector('#productChartMode');
  const tabs = Array.from(reader.querySelectorAll('[data-chart-view]'));
  const glyphs = Array.from(reader.querySelectorAll('[data-chart-relation-node]'));
  const { luck, yearAvailable } = readerTransit(workspace, context);
  let facts, overlay, referenceCatalog, referenceSheet, combinations;
  let combinationLoading = false;
  let disposed = false;

  function openReadingSheet(button, { title, description, contentHtml }) {
    if (referenceSheet && !referenceSheet.closed) return null;
    button.focus({ preventScroll: true });
    const sheet = openUiSheet({
      title, description, contentHtml, closeLabel: '关闭',
      onMount: ({ panel }) => {
        panel.classList.add('p-chart-reference-sheet');
        return mountUiCompositions(panel);
      },
      onClose: () => { button.setAttribute('aria-expanded', 'false'); },
    });
    referenceSheet = sheet;
    button.setAttribute('aria-expanded', 'true');
    return sheet;
  }

  function openReference(button, selection) {
    const describe = catalog => describeProductChartReference(pillars, selection, catalog, undefined, natalRelations);
    const detail = describe(referenceCatalog);
    if (!detail) return;
    void openDetailedReading(button, {
      title: detail.title, description: detail.location,
      render: catalog => renderProductChartReference(describe(catalog), 'ready'),
    });
  }

  async function openDetailedReading(button, { title, description, render }) {
    const sheet = openReadingSheet(button, {
      title, description,
      contentHtml: referenceCatalog ? render(referenceCatalog) : '<p role="status">正在读取这一处的解读…</p>',
    });
    if (!sheet || referenceCatalog) return;
    try {
      referenceCatalog = await loadProductChartReferences();
      if (!sheet.closed) sheet.body.innerHTML = render(referenceCatalog);
    } catch {
      if (!sheet.closed) sheet.body.textContent = '这一处的解读暂未加载，可关闭后再试。';
    }
  }

  async function openBookIndex(button) {
    const sheet = openReadingSheet(button, { title: '典籍索引', contentHtml: '<p role="status">正在读取本机典籍资料…</p>' });
    if (!sheet) return;
    const library = await loadProductClassicalBooks().catch(() => null);
    if (!sheet.closed) sheet.body.innerHTML = renderProductBookIndex(library);
  }

  function openRelationReading(button, key) {
    const record = facts?.find(item => recordKey(item) === key);
    if (!record) return;
    const focus = state.focus;
    const hits = focus ? record.pairs.filter(pair => pair.nodes.includes(focus)) : record.pairs;
    const current = { ...record, pairs: hits };
    void openDetailedReading(button, {
      title: record.title, description: groupTitles[record.group],
      render: catalog => {
        const details = describeMatchedProductChartRelations(current, workspace, catalog, facts, { luck, focus });
        return details.length ? renderProductReadingCard(details.map(detail => `<div class="p-chart-relation-reading">
          ${renderProductReadingBody({
            text: detail.summary || detail.overview, location: detail.label,
            points: [['常见表现', detail.check], ['什么时候更明显', detail.support], ['需要注意', detail.risks]],
          })}</div>`).join('')) : '<p>这一处的解读暂未收录。</p>';
      },
    });
  }

  function refreshCombinations() {
    const container = pane.querySelector('[data-chart-combinations]');
    if (!container || pane.hidden || disposed) return;
    const matched = (combinations || []).filter(item => !state.focus || item.nodes.includes(state.focus));
    container.hidden = !matched.length;
    if (matched.length) container.innerHTML = renderCombinations(matched);
    const empty = pane.querySelector('[data-chart-relations-empty]');
    if (empty) empty.hidden = matched.length > 0;
  }

  async function readCombinations() {
    if (combinations || combinationLoading) return;
    combinationLoading = true;
    try {
      const catalog = await loadProductChartCombinations();
      if (disposed) return;
      combinations = buildProductChartCombinations(workspace, catalog);
      refreshCombinations();
    } catch {
      const container = pane.querySelector('[data-chart-combinations]');
      if (!disposed && container && !pane.hidden) {
        container.hidden = false;
        container.innerHTML = '<p class="p-chart-relation-empty" role="status">组合资料暂未加载，可重新打开干支关系再试。</p>';
      }
    } finally {
      combinationLoading = false;
    }
  }

  function update({ reveal = false, restoreRecord = false } = {}) {
    const focused = glyphs.find(node => node.dataset.chartRelationNode === state.focus);
    if (state.focus && !focused) state.active = '';
    state.focus = focused?.dataset.chartRelationNode || '';
    const showRelations = state.view === 'links';
    pane.hidden = !showRelations;
    reference.hidden = showRelations;
    for (const tab of tabs) {
      const selected = (tab.dataset.chartView === 'links') === showRelations;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) mode.setAttribute('aria-labelledby', tab.id);
    }
    let current;
    if (showRelations) {
      facts ??= buildProductChartRelationFacts(workspace, { luck, yearAvailable })
        .filter(record => Object.hasOwn(groupTitles, record.group));
      const records = focused ? facts.map(record => ({ ...record, pairs: record.pairs.filter(pair => pair.nodes.includes(state.focus)) }))
        .filter(record => record.pairs.length) : facts;
      const explicit = records.find(record => recordKey(record) === state.active);
      if (!explicit) state.active = '';
      current = explicit || (focused ? records[0] : undefined);
      const impact = current ? explainProductChartRelationImpact(current, workspace, facts, { luck }) : '';
      pane.innerHTML = renderRelations(records, focused?.dataset.chartNodeLabel, current, explicit, impact);
      refreshCombinations();
      void readCombinations();
      if (restoreRecord) {
        pane.querySelector('[data-chart-relation-record][aria-pressed="true"]')?.focus({ preventScroll: true });
        pane.querySelector('[data-chart-relation-impact]')?.scrollIntoView({ block: 'nearest' });
      } else if (reveal) (pane.querySelector('[data-chart-relation-context]') || pane).scrollIntoView({ block: 'nearest' });
    }
    const related = new Set(current?.pairs.flatMap(pair => pair.nodes));
    for (const node of glyphs) {
      const key = node.dataset.chartRelationNode;
      const selected = showRelations && key === state.focus;
      const participates = related.has(key);
      node.classList.toggle('is-selected', selected);
      node.classList.toggle('is-related', !selected && participates);
      node.setAttribute('aria-pressed', String(selected));
      if (participates) node.setAttribute('aria-describedby', 'productChartRelationContext');
      else node.removeAttribute('aria-describedby');
    }
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !reader.contains(button)) return;
    const { chartCombination, chartRelationBook, chartRelationNode, chartRelationRecord, chartTransitPicker, chartView } = button.dataset;
    if (button.dataset.chartReference) {
      void openReference(button, button.dataset.chartReference);
    } else if (button.hasAttribute('data-chart-book-index')) {
      void openBookIndex(button);
    } else if (chartRelationBook) {
      openRelationReading(button, chartRelationBook);
    } else if (chartCombination) {
      const item = combinations?.find(candidate => candidate.id === chartCombination);
      if (item) openReadingSheet(button, {
        title: item.title, description: '原局 · 组合取象', contentHtml: renderCombinationDetail(item),
      });
    } else if (chartView) {
      state.view = chartView;
      update();
    } else if (chartRelationNode) {
      Object.assign(state, { view: 'links', focus: chartRelationNode, active: '' });
      update({ reveal: true });
    } else if (button.hasAttribute('data-chart-open-relations')) {
      Object.assign(state, { focus: '', active: '' });
      update();
      pane.querySelector('[data-chart-combination], [data-chart-relation-record]')?.focus({ preventScroll: true });
    } else if (chartRelationRecord) {
      state.active = chartRelationRecord;
      update({ restoreRecord: true });
    } else if (chartTransitPicker && (!overlay || overlay.closed)) {
      const pick = chartTransitPicker === 'luck' ? openProductChartLuckPicker : openProductChartYearPicker;
      overlay = pick(workspace, { onClose: () => { overlay = undefined; }, onSelect: onTransitSelect });
    }
  }

  function onKeyDown(event) {
    const tab = event.target.closest('[data-chart-view]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const target = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs.find(item => item !== tab);
    state.view = target.dataset.chartView;
    update();
    target.focus();
  }

  reader.addEventListener('click', onClick);
  reader.addEventListener('keydown', onKeyDown);
  update();
  return () => {
    disposed = true;
    referenceSheet?.destroy();
    overlay?.destroy();
    reader.removeEventListener('click', onClick);
    reader.removeEventListener('keydown', onKeyDown);
  };
}
