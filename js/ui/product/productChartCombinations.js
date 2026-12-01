import { branchMainStem, getTenGod, stems } from '../../domain/bazi/tenGods.js';

const visibleStemPositions = [
  { key: 'year', node: 'y-s', label: '年干' },
  { key: 'month', node: 'm-s', label: '月干' },
  { key: 'hour', node: 'h-s', label: '时干' },
];
const catalogUrl = new URL('../../../data/content/reference/chart-combinations.json', import.meta.url);
let catalogRequest;

export function loadProductChartCombinations() {
  if (!catalogRequest) {
    catalogRequest = fetch(catalogUrl).then(response => {
      if (!response.ok) throw new Error('组合资料未加载。');
      return response.json();
    }).catch(error => {
      catalogRequest = null;
      throw error;
    });
  }
  return catalogRequest;
}

function matchRoles(positions, monthMain, match) {
  if (match.type === 'same-end-stem') {
    const year = positions.find(position => position.key === 'year');
    const hour = positions.find(position => position.key === 'hour');
    return year && hour && year.stem === hour.stem && match.gods.includes(year.tenGod)
      ? [year, hour]
      : [];
  }
  if (match.type === 'visible-roles') {
    const left = positions.filter(position => match.left.includes(position.tenGod));
    const right = positions.filter(position => match.right.includes(position.tenGod));
    return left.length && right.length
      ? positions.filter(position => left.includes(position) || right.includes(position))
      : [];
  }
  if (match.type === 'month-main-and-visible' && match.monthMain.includes(monthMain.tenGod)) {
    const hits = positions.filter(position => match.visible.includes(position.tenGod));
    return hits.length ? [monthMain, ...hits] : [];
  }
  return [];
}

function adjacentDayStemMatch(positions, dayStem, relations) {
  const month = positions.find(position => position.key === 'month');
  const hour = positions.find(position => position.key === 'hour');
  if (!month || !hour || month.stem !== hour.stem) return null;
  const partners = new Set(relations.filter(relation => relation.type === '天干五合' && relation.pillars.includes('日柱'))
    .flatMap(relation => relation.pillars));
  if (!partners.has('月柱') || !partners.has('时柱')) return null;
  return {
    nodes: [month.node, 'd-s', hour.node],
    evidence: `月干${month.stem}、时干${hour.stem}均与日干${dayStem}成五合配对`,
  };
}

function matchCombination(rule, positions, monthMain, dayStem, relations) {
  if (rule.match.type === 'adjacent-day-stem-combination') {
    return adjacentDayStemMatch(positions, dayStem, relations);
  }
  const matched = matchRoles(positions, monthMain, rule.match);
  if (!matched.length) return null;
  return {
    nodes: matched.map(position => position.node),
    evidence: matched.map(({ label, stem, tenGod }) => `${label}${stem}为${tenGod}`).join('，'),
  };
}

export function buildProductChartCombinations(workspace, catalog) {
  const input = workspace?.input;
  if (input && !String(input.birthTime ?? input.time ?? '').trim()) return [];

  const pillars = workspace?.baseBaziViewModel?.pillars ?? [];
  const dayStem = pillars.find(pillar => pillar.key === 'day')?.stem;
  if (!stems.includes(dayStem)) return [];

  const positions = visibleStemPositions.flatMap(position => {
    const stem = pillars.find(pillar => pillar.key === position.key)?.stem;
    return stems.includes(stem) ? [{ ...position, stem, tenGod: getTenGod(dayStem, stem) }] : [];
  });
  const monthBranch = pillars.find(pillar => pillar.key === 'month')?.branch;
  const monthStem = branchMainStem(monthBranch);
  const monthMain = { node: 'm-b', label: `月支${monthBranch}本气`, stem: monthStem, tenGod: getTenGod(dayStem, monthStem) };
  const relations = workspace.chart?.relations ?? [];

  return (catalog?.rules ?? []).flatMap(rule => {
    const placement = matchCombination(rule, positions, monthMain, dayStem, relations);
    if (!placement) return [];
    return [{
      id: rule.id,
      title: rule.title,
      ...placement,
      summary: rule.summary,
      interpretation: rule.interpretation,
      condition: rule.condition,
      review: rule.review,
      source: rule.source,
    }];
  });
}
