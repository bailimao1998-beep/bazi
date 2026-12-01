import { branchMainStem, stems } from '../../domain/bazi/tenGods.js';
import { e } from './productViewHelpers.js';
import { renderUiButton } from './components/primitives.js';
import { renderUiDisclosure } from './components/compositions.js';
import { tenGodReasons } from './productChartRelationExplanation.js';
import { findProductBookInterpretations, findProductClassicalNotes, findProductClimateNote } from './productClassicalBooks.js';

let catalogRequest;
const catalogUrl = new URL('../../../data/content/reference/classical-chart.json', import.meta.url);

export function loadProductChartReferences() {
  if (!catalogRequest) {
    catalogRequest = fetch(catalogUrl).then(response => {
      if (!response.ok) throw new Error('命盘解读资料未加载。');
      return response.json();
    }).catch(error => {
      catalogRequest = null;
      throw error;
    });
  }
  return catalogRequest;
}

export function renderChartReferenceTerm(kind, pillar, part, label, suffix = '') {
  if (!label || ['—', '未知', '待查'].includes(label)) return e(label);
  return renderUiButton({
    label, variant: 'ghost', size: 'compact', className: 'p-chart-reference-term',
    attributes: {
      'data-chart-reference': `${kind}:${pillar.key}:${part}`,
      'aria-label': kind === 'pillar' ? `${label}，查看基础释义` : `${pillar.name}${suffix} ${label}，查看释义`,
      'aria-expanded': 'false', 'aria-haspopup': 'dialog',
    },
  });
}

function monthReading(pillar, pillars, catalog, relations) {
  if (pillar.key !== 'month') return null;
  const profile = catalog?.applications?.monthTenGods?.[pillar.branchMainTenGod];
  if (!profile) return null;
  const main = branchMainStem(pillar.branch);
  const visible = pillar.stem === main ? '，本气也透在月干' : '';
  const otherStems = pillars.filter(item => item.key !== 'day' && item.stem);
  const signals = (profile.signals || []).flatMap(signal => {
    const matches = otherStems.filter(item => signal.with.includes(item.stemTenGod));
    if (!matches.length) return [];
    return [{ title: `同见${[...new Set(matches.map(item => item.stemTenGod))].join('、')}`,
      summary: signal.summary, text: signal.text, evidence: matches.map(item => `${item.name[0]}干${item.stem}见${item.stemTenGod}`).join('，'), classical: signal.classical }];
  });
  if (pillar.branchMainTenGod === '正官') {
    const clash = relations.find(item => item.type === '地支六冲' && item.pillars?.includes('月柱'));
    if (clash) {
      const partner = pillars.find(item => item.key !== 'month' && clash.pillars.includes(item.name));
      if (partner) signals.unshift({
        title: '月令正官逢冲',
        summary: profile.clashSummary,
        text: '你可能原本习惯按标准把工作做稳，但合作对象或分工一变，就需要重新商定权限和交付要求。换团队后花时间对齐职责，是这条线索比较容易对上的表现。',
        evidence: `月支${pillar.branch}与${partner.name[0]}支${partner.branch}相冲`,
        classical: profile.clashClassical,
      });
    }
  }
  return {
    ...profile,
    summary: catalog.tenGodInterpretations?.[pillar.branchMainTenGod]?.month?.summary,
    name: pillar.branchMainTenGod,
    location: `月令${pillar.branchMainTenGod} · 月支${pillar.branch}的本气是${main}${visible}`,
    signals,
  };
}

function positionBookReadings(pillars, pillar, part, name, catalog) {
  if ((pillar.key === 'day' && part === 'stem') || (pillar.key === 'hour' && part !== 'stem')) return [];
  const key = `ten-god:${name}:${pillar.key}`;
  const readings = findProductBookInterpretations(catalog, [key]);
  if (!readings.length || pillar.key !== 'year' || part !== 'stem') return readings;

  const visible = pillars.filter(other => ['month', 'hour'].includes(other.key) && other.stem);
  for (const [topic, roles] of [['印', ['正印', '偏印']], ['财', ['正财', '偏财']]]) {
    const placements = [];
    if (roles.includes(pillar.branchMainTenGod)) {
      placements.push(`年支${pillar.branch}的本气为${pillar.branchMainTenGod}`);
    }
    for (const other of visible) {
      if (roles.includes(other.stemTenGod)) placements.push(`${other.name[0]}干${other.stem}见${other.stemTenGod}`);
    }
    if (placements.length) {
      readings.push(...findProductBookInterpretations(catalog, [`${key}:${topic}`])
        .map(entry => ({ ...entry, evidence: `年干${pillar.stem}见${name}，${placements.join('，')}` })));
    }
  }
  return readings;
}

function tenGodSignals(pillars, pillar, part, name, stem, isMain, catalog, relations) {
  const profile = catalog?.tenGodInterpretations?.[name]?.[pillar.key];
  if (!profile) return [];
  const stemSelected = part === 'stem';
  const prefix = pillar.name[0];
  const selected = stemSelected ? `${prefix}干${stem}` : `${prefix}支${pillar.branch}${isMain ? '本气' : '藏'}${stem}`;
  const signals = [];
  if ((stemSelected || isMain) && pillar.stemTenGod === name && pillar.branchMainTenGod === name && profile.doubled) {
    signals.push({ title: `干支同见${name}`, text: profile.doubled, evidence: `${prefix}干${pillar.stem}与${prefix}支${pillar.branch}本气都见${name}` });
  }
  for (const entry of catalog.tenGodPairs?.[name] || []) {
    const matches = pillars.flatMap(other => {
      const hits = [];
      const otherPrefix = other.name[0];
      if (other.stem && (other !== pillar || !stemSelected) && entry.with.includes(other.stemTenGod)) {
        hits.push(`${otherPrefix}干${other.stem}见${other.stemTenGod}`);
      }
      if (other === pillar && stemSelected && entry.with.includes(other.branchMainTenGod)) {
        hits.push(`${prefix}支${other.branch}本气见${other.branchMainTenGod}`);
      }
      return hits;
    });
    if (matches.length) signals.push({ title: entry.title, summary: entry.summaryContexts?.[pillar.key] || entry.summary,
      text: entry.contexts?.[pillar.key] || entry.text,
      evidence: `${selected}见${name}，${matches.join('、')}` });
  }
  for (const entry of profile.spiritPairs || []) {
    if ((stemSelected || isMain) && pillar.shensha?.some(item => item.name === entry.spirit)) {
      signals.push({ ...entry, evidence: `${selected}见${name}，${prefix}支${pillar.branch}见${entry.spirit}` });
    }
  }
  if (profile.clash) {
    const partners = pillars.filter(other => other !== pillar && relations.some(relation =>
      relation.type === '地支六冲' && relation.pillars?.includes(pillar.name) && relation.pillars.includes(other.name)));
    if (partners.length) signals.push({ title: `${prefix}支逢冲`, text: profile.clash,
      evidence: `${prefix}支${pillar.branch}与${partners.map(other => `${other.name[0]}支${other.branch}`).join('、')}相冲` });
  }
  return signals;
}

function tenGodReference(pillars, pillar, part, catalog, relations) {
  if (part !== 'stem' && part !== 'main' && !/^(0|[1-9][0-9]*)$/.test(part ?? '')) return null;
  const prefix = pillar.name[0];
  const day = pillars.find(item => item.key === 'day')?.stem;
  const hidden = part !== 'stem' && part !== 'main' ? pillar.hiddenStems[Number(part)] : null;
  const [name, stem, position] = part === 'stem'
    ? [pillar.stemTenGod, pillar.stem, `${prefix}干`]
    : part === 'main'
      ? [pillar.branchMainTenGod, branchMainStem(pillar.branch), `${prefix}支${pillar.branch}的主气`]
      : [hidden?.tenGod, hidden?.stem, `${prefix}支${pillar.branch}的藏干`];
  const reason = tenGodReasons[name];
  if (!stem || !day || (name !== '日主' && !reason)) return null;
  const match = name === '日主' ? `日干为${day}，是比较其余各干十神关系的基准。`
    : `${position}为${stem}，与日干${day}相比，${reason}，所以排作${name}。`;
  const entry = catalog?.tenGodInterpretations?.[name]?.[pillar.key];
  const isMain = part === 'main' || (hidden && hidden.stem === branchMainStem(pillar.branch));
  const area = part === 'stem' ? 'stem' : isMain ? 'main' : 'hidden';
  const interpretation = name === '日主' ? {
    text: '日主是理解这张盘的出发点。通常先看日主在出生节令中是否得势、有无根气，再看其他干支如何支持或牵制它。',
  } : entry ? {
    ...entry,
    text: entry[area] || entry.text,
    summary: entry.summaries?.[area] || entry.summary,
    placement: hidden && !isMain
      ? `这里看的是${prefix}支的${hidden.role || '藏干'}。若同一十神还在天干或地支主气中出现，可以一起看它怎样表现。`
      : pillar.stemTenGod === name && pillar.branchMainTenGod === name
        ? `这张盘的${prefix}干和${prefix}支主气都见${name}。`
        : '',
  } : null;
  return {
    title: name,
    heading: name !== '日主' ? `${prefix}${part === 'stem' ? '干' : '支'}${name}详解` : '',
    location: `${pillar.name} · ${part === 'stem' ? '天干十神' : part === 'main' ? '主气十神' : '藏干十神'}`,
    match,
    position: `${part === 'stem' ? prefix + '干' : `${prefix}支${pillar.branch}${isMain ? '本气' : '藏'}`}${stem}为${name}`,
    interpretation,
    classical: positionBookReadings(pillars, pillar, part, name, catalog),
    signals: tenGodSignals(pillars, pillar, part, name, stem, isMain, catalog, relations),
    monthProfile: isMain ? monthReading(pillar, pillars, catalog, relations) : null,
    application: name === '日主' ? catalog?.applications?.dayStems?.[day] : catalog?.applications?.tenGods?.[name],
    dayStem: name === '日主' ? day : null,
    readings: [catalog?.tenGods?.[name], catalog?.pillars?.[pillar.key]],
    note: '这是一处十神关系。能否成为全盘主线，还要结合月令、根气和其它干支。',
  };
}

function spiritReference(pillars, pillar, part, catalog) {
  if (!/^(0|[1-9][0-9]*)$/.test(part ?? '')) return null;
  const item = pillar.shensha[Number(part)];
  if (!item) return null;
  const day = pillars.find(candidate => candidate.key === 'day')?.stem;
  const method = item.name === '禄神' && day && item.target
    ? `日干${day}的禄地为${item.target}。`
    : item.sourceBasis ? `本软件查法为${item.sourceBasis}。` : '';
  const match = item.sourcePillars?.length
    ? `${item.sourcePillars.map(source => `${source.pillarLabel}${source.pillar}旬空为${source.voidBranches.join('、')}`).join('，')}。${pillar.name}的${item.target}落在其中。`
    : `${pillar.name}${pillar.pillar}命中${item.name}${item.target ? `（${item.target}）` : ''}。${method}`;
  const entry = catalog?.spirits?.[item.name];
  const applied = catalog?.spiritInterpretations?.[item.name];
  const interpretation = applied ? { ...applied, ...applied.pillars?.[pillar.key] } : null;
  const repeat = pillars.filter(other => other.shensha?.some(spirit => spirit.name === item.name));
  const recurringLu = item.name === '禄神' && ['month', 'day'].includes(pillar.key) &&
    repeat.some(other => other.key === 'month') && repeat.some(other => other.key === 'day');
  const signal = recurringLu ? {
    title: '月、日同见禄神',
    summary: catalog?.applications?.spirits?.禄神?.repeatSummary,
    text: '工作中能独立做完的东西，也可能是你在日常生活中会反复依靠的本领。比如换了人或工具，仍然知道怎么把事情从接手做到交付。',
    evidence: '月柱与日柱都见禄神',
  } : null;
  const position = item.name === '空亡' && item.sourcePillars?.length
    ? `${pillar.name[0]}支${pillar.branch}落在${[...new Set(item.sourcePillars.map(source => source.pillarLabel))].join('、')}的旬空中`
    : `${pillar.name}${pillar.pillar}见${item.name}`;
  return {
    title: item.name,
    location: `${pillar.name} · 神煞`,
    match,
    interpretation,
    signals: signal ? [signal] : [],
    position,
    classicalKeys: item.name === '禄神' && day === '辛' && pillar.pillar === '辛酉' ? ['spirit:禄神:辛酉'] : [],
    application: catalog?.applications?.spirits?.[item.name],
    readings: [entry],
    fallback: entry || interpretation ? '' : item.definition,
    note: '神煞是辅助线索。同名神煞的查法可能随版本变化，单看这一项不能确定现实结果。',
  };
}

function growthReference(pillars, pillar, catalog) {
  const stage = pillar.twelveGrowth;
  const day = pillars.find(item => item.key === 'day')?.stem;
  if (!day || !pillar.branch || !stage || stage === '待查') return null;
  const entry = catalog?.twelveGrowth;
  const text = entry?.entries?.[stage];
  const application = catalog?.applications?.growth?.[stage];
  return {
    title: stage,
    location: `${pillar.name} · 十二长生`,
    match: `以日干${day}对${pillar.name[0]}支${pillar.branch}，在十二长生表中查得${stage}。`,
    interpretation: text ? { text, check: application?.pillars?.[pillar.key], summary: application?.summaries?.[pillar.key] } : null,
    position: `${pillar.name[0]}支${pillar.branch}为${stage}`,
    application,
    readings: [entry],
  };
}

function pillarVoidReference(pillars, pillar, catalog) {
  if (!pillar.pillar || pillar.voidBranches?.length !== 2) return null;
  const branches = pillar.voidBranches.join('、');
  const hits = pillars.filter(other => other.shensha?.some(spirit =>
    spirit.name === '空亡' && spirit.sourcePillars?.some(source => source.pillarKey === pillar.key)));
  const match = hits.length ? `${hits.map(other => `${other.name[0]}支${other.branch}`).join('、')}落在本柱旬空。`
    : '本盘其余已排出的地支均未落在这两支中。';
  const application = catalog?.applications?.void;
  return {
    title: `${branches}旬空`,
    location: `${pillar.name} · 本柱旬空`,
    match: `${pillar.name}${pillar.pillar}所在的一旬余下${branches}两支。`,
    interpretation: { text: match, summary: hits.length === 1 ? application?.summaries?.[hits[0].key]
      : hits.length ? application?.summary : match },
    signals: hits.flatMap(other => application?.pillars?.[other.key] ? [{
      title: `${other.name}落空`, text: application.pillars[other.key], evidence: `${pillar.name}${pillar.pillar}见${other.name[0]}支${other.branch}落空`,
    }] : []),
    classicalKeys: hits.length ? ['void:hit'] : [],
    application: hits.length ? application : null,
    readings: [catalog?.pillarVoid],
  };
}

function basicPillarReference(pillars, pillar, catalog, library, relations) {
  if (!pillar.stem || !pillar.branch || !pillar.pillar) return null;
  const dayStem = pillars.find(item => item.key === 'day')?.stem;
  const prefix = pillar.name[0];
  const main = branchMainStem(pillar.branch);
  const visible = pillar.key === 'day' ? `日干${pillar.stem}是本盘日主` : `${prefix}干${pillar.stem}为${pillar.stemTenGod}`;
  const hidden = (pillar.hiddenStems || []).map(item => `${item.stem}${item.role ? `（${item.role}）` : ''}`).join('、');
  const position = {
    year: '年柱可用来参照早年环境，并要和月柱、日主合看。',
    month: '月支对应出生时节，取它复核各干支是否得令。',
    day: '用日干作十神比较的基准，再看日支与其他干支如何作用。',
    hour: '时柱可参照事情怎样延伸和收尾，出生时辰会直接影响这一柱。',
  }[pillar.key];
  const keys = [`pillar:${pillar.key}`, `stem:${pillar.stem}`, 'stem:*', `branch:${pillar.branch}`, 'branch:*', `hidden:${pillar.branch}`, 'hidden:*'];
  if (pillar.key === 'month') keys.push('month-command:*', 'solar-term:*');
  const climate = pillar.key === 'month' ? findProductClimateNote(library, dayStem, pillar.branch) : null;
  return {
    title: pillar.name,
    location: `${pillar.pillar} · 基础排盘`,
    match: [`${pillar.name}为${pillar.pillar}。`, hidden && `${prefix}支${pillar.branch}藏${hidden}。`].filter(Boolean).join(''),
    interpretation: { text: `${visible}，${prefix}支${pillar.branch}的本气${main}为${pillar.branchMainTenGod}。${position}` },
    application: catalog?.applications?.pillars?.[pillar.key],
    monthProfile: monthReading(pillar, pillars, catalog, relations),
    readings: [catalog?.pillars?.[pillar.key]],
    bookNotes: findProductClassicalNotes(library, keys),
    classicalKeys: [`pillar:${pillar.key}`],
    climate,
    climateReading: climate ? {
      title: `${climate.book} · ${climate.chapter}`, url: climate.url,
      meaning: climate.text, evidence: `本盘为${dayStem}日主、${pillar.branch}月`,
    } : null,
  };
}

function nayinSignals(pillars, pillar, catalog) {
  const index = stems.indexOf(pillar.pillar[0]);
  return (catalog?.nayinPairs || []).flatMap(rule => {
    if (!rule.names.includes(pillar.nayin)) return [];
    const partners = pillars.filter(other => {
      if (other === pillar || other.nayin === pillar.nayin || !rule.names.includes(other.nayin) || !other.pillar) return false;
      const otherIndex = stems.indexOf(other.pillar[0]);
      return !rule.oppositePolarity || (index >= 0 && otherIndex >= 0 && index % 2 !== otherIndex % 2);
    });
    if (!partners.length) return [];
    const witness = other => `${other.name}${other.pillar}为${other.nayin}`;
    return [{ title: rule.title, summary: rule.summary, text: rule.text, evidence: [pillar, ...partners].map(witness).join('，'), bookKey: rule.bookKey }];
  });
}

export function describeProductChartReference(pillars, selection, catalog, library, relations = []) {
  const [kind, key, part, extra] = String(selection || '').split(':');
  if (extra !== undefined) return null;
  const pillar = pillars.find(item => item.key === key);
  if (!pillar) return null;
  let detail = null;
  if (kind === 'ten-god') detail = tenGodReference(pillars, pillar, part, catalog, relations);
  else if (kind === 'spirit') detail = spiritReference(pillars, pillar, part, catalog);
  else if (kind === 'growth' && part === 'value') detail = growthReference(pillars, pillar, catalog);
  else if (kind === 'void' && part === 'value') detail = pillarVoidReference(pillars, pillar, catalog);
  else if (kind === 'pillar' && part === 'value') detail = basicPillarReference(pillars, pillar, catalog, library, relations);
  else if (kind === 'nayin' && part === 'value' && pillar.pillar && pillar.nayin && pillar.nayin !== '待查') {
    const entry = catalog?.nayin;
    const image = entry?.entries?.[pillar.nayin];
    const application = catalog?.applications?.nayin?.[pillar.nayin];
    const signals = nayinSignals(pillars, pillar, catalog);
    detail = {
      title: pillar.nayin,
      location: `${pillar.name} · 纳音`,
      match: `${pillar.name}的干支是${pillar.pillar}，六十甲子纳音对应${pillar.nayin}。`,
      interpretation: image ? {
        text: image,
        check: application?.pillars?.[pillar.key],
        summary: application?.summaries?.[pillar.key],
      } : null,
      application,
      signals,
      classical: signals.flatMap(signal => signal.bookKey ? findProductBookInterpretations(catalog, [signal.bookKey])
        .map(reading => ({ ...reading, evidence: signal.evidence })) : []),
      position: `${pillar.name}${pillar.pillar}为${pillar.nayin}`,
      readings: [entry ? { ...entry, text: image || entry.text } : null],
    };
  }
  if (!detail) return null;
  const readings = detail.readings.filter(entry => entry?.text);
  const sourcesById = [...new Set(readings.flatMap(entry => entry.sourceIds || []))].map(id => catalog?.sources?.[id]);
  const topics = [`${kind}:${detail.title}`, `${kind}:*`];
  if (detail.dayStem) topics.push(`stem:${detail.dayStem}`);
  const bookNotes = detail.bookNotes ?? findProductClassicalNotes(library, topics);
  const precise = findProductBookInterpretations(catalog, detail.classicalKeys || []);
  let classical = detail.classical;
  if (!classical?.length) {
    classical = precise.length > 0
      ? precise.map(entry => ({ ...entry, evidence: detail.classicalEvidence }))
      : findProductBookInterpretations(catalog, topics);
  }
  const profileSources = [detail.monthProfile?.classical, ...((detail.monthProfile?.signals || []).map(signal => signal.classical))].filter(Boolean);
  const sources = [...new Map([...sourcesById, ...(detail.monthProfile?.sources || []), ...classical, ...profileSources]
    .filter(source => source?.title && /^https:\/\//.test(source.url)).map(source => [source.url, source])).values()];
  return { ...detail, kind, readings, sources, bookNotes, classical };
}

export function renderProductReferenceSources(sources, { showTitles = true } = {}) {
  return sources.length ? `<ul class="p-chart-reference-sources">${sources.map(source => `<li>${showTitles ? `<span>${e(source.title)}</span>` : ''}${renderUiButton({
    action:'copy-reference-link', label:'复制原文链接', size:'compact', variant:'ghost',
    attributes:{'data-url':source.url, 'aria-label':`复制${source.title}原文链接`},
  })}<span class="p-chart-reference-copy-status" data-chart-reference-copy-status role="status"></span></li>`).join('')}</ul>` : '';
}

export function renderProductBookIndex(library) {
  const books = library?.books ?? [];
  return `<div class="p-chart-reference-detail p-chart-book-index">${books.length ? books.map(book => {
    const title = book.title;
    const chapters = [...new Set(book.notes.map(note => note.chapter))];
    return renderUiDisclosure({ title, contentHtml: `<p class="p-chart-reference-note">${e(book.edition)}</p>
      <p><strong>已收录 ${book.notes.length} 条</strong> ${e(chapters.join('、'))}</p>
      ${renderProductReferenceSources([{title, url: book.url}], { showTitles: false })}` });
  }).join('') : '<p>典籍资料暂未加载，可关闭后再试。</p>'}</div>`;
}

function renderProductReadingPoints(points) {
  const rows = points.filter(([, text]) => text);
  if (!rows.length) return '';
  return `<dl class="p-chart-reading-points">${rows.map(([label, text]) => `<div><dt>${e(label)}</dt><dd>${e(text)}</dd></div>`).join('')}</dl>`;
}

export function renderProductReadingCard(contentHtml) {
  return `<div class="p-chart-reference-detail"><section class="p-chart-reference-interpretation">
    <h3>本盘解读</h3>${contentHtml}
  </section></div>`;
}

export function renderProductReadingBody({ text, location, points = [], signals = [] }) {
  const matches = signals.map(({ title, summary, text, evidence }) => `<div class="p-chart-reading-signal">
    <p><strong>${e(title)}</strong> ${e(summary || text)}</p>${evidence ? `<p class="p-chart-reference-placement">${e(evidence)}</p>` : ''}
  </div>`).join('');
  return `${location ? `<p class="p-chart-reference-placement">${e(location)}</p>` : ''}
    ${text ? `<p class="p-chart-reading-text">${e(text)}</p>` : ''}
    ${renderProductReadingPoints(points)}${matches}`;
}

function renderMonthReading(profile) {
  return renderProductReadingBody({
    location: profile.location,
    text: profile.character,
    points: [['职业方向', profile.career], ['什么时候更容易发挥', profile.support], ['需要注意', profile.risks]],
    signals: profile.signals,
  });
}

export function renderProductChartReference(detail, status) {
  if (status === 'loading') return '<p role="status">正在读取这一处的解读…</p>';
  const reading = detail.interpretation;
  if (!reading) return '<p>这一处的解读暂未加载，可关闭后再试。</p>';
  if (detail.monthProfile) return renderProductReadingCard(renderMonthReading(detail.monthProfile));
  const useApplication = detail.kind === 'pillar' || Boolean(detail.dayStem);
  const signals = detail.signals || [];
  return renderProductReadingCard(renderProductReadingBody({
    location: detail.position,
    text: useApplication && detail.application?.use ? detail.application.use : reading.text,
    points: [
      ['常见表现', reading.check], ['什么时候更容易发挥', reading.support],
      ['需要注意', reading.risks || detail.application?.review],
    ],
    signals,
  }));
}
