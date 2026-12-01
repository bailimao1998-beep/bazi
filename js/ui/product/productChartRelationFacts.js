import { branches, getTenGod, stems } from '../../domain/bazi/tenGods.js';
import { buildTransitStructureAnalysis } from '../../domain/transit/transitStructureAnalyzer.js';

const natalPositions = { year: 'y', month: 'm', day: 'd', hour: 'h' };
const locations = {
  y: { pillar: '年柱', s: '年干', b: '年支' },
  m: { pillar: '月柱', s: '月干', b: '月支' },
  d: { pillar: '日柱', s: '日主', b: '日支' },
  h: { pillar: '时柱', s: '时干', b: '时支' },
  luck: { pillar: '大运', s: '大运干', b: '大运支' },
  year: { pillar: '流年', s: '流年干', b: '流年支' },
};
const natalSuffixes = {
  天干五合: '合', 地支六合: '六合', 地支六冲: '冲', 地支六害: '害',
  地支六破: '破', 地支相刑: '刑', 地支三合: '三合条件', 地支半合: '半合',
  地支拱合: '拱合条件', 地支三会: '三会条件', 地支三刑: '三刑',
};
const transitCombinationSuffixes = {
  triple_harmony: '三合条件', half_harmony: '半合', arch_harmony: '拱合条件',
  triple_meeting: '三会条件', partial_meeting: '三会两支', arch_meeting: '拱会条件',
  triple_punishment: '三刑',
};
const transitRelationTypes = {
  branch_六合: '地支六合', branch_冲: '地支六冲', branch_害: '地支六害',
  branch_破: '地支六破', branch_刑: '地支相刑',
  repeat: '伏吟', stem_control_branch_clash: '天克地冲',
  stem_control: '天干相克', stem_combination: '天干五合',
  stem_repeat: '天干同现', branch_repeat: '地支同现', self_punishment: '地支自刑',
  triple_harmony: '地支三合', half_harmony: '地支半合', arch_harmony: '地支拱合',
  triple_meeting: '地支三会', partial_meeting: '三会两支', arch_meeting: '地支拱会',
  triple_punishment: '地支三刑',
};
const natalWholeTypes = new Set(['伏吟', '反吟', '天克地冲']);
const transitWholeTypes = new Set(['repeat', 'stem_control_branch_clash']);
const hiddenStemPattern = /中([甲乙丙丁戊己庚辛壬癸])/;

export const productChartRelationTypes = Object.freeze([...new Set([
  ...Object.keys(natalSuffixes), ...natalWholeTypes, ...Object.values(transitRelationTypes),
  '天干自合', '地支暗合', '地支遥合', '十神',
])]);

function readPillar(source, id, key) {
  if (!stems.includes(source?.stem) || !branches.includes(source?.branch)) return null;
  return { ...source, id, key, ganZhi: source.ganZhi || source.label || source.stem + source.branch };
}

function locationLabel(pillar, side) {
  const value = side === 's' ? pillar.stem : side === 'b' ? pillar.branch : pillar.ganZhi;
  return locations[pillar.id][side] + value;
}

function relationPair(pillars, side, separator = ' × ') {
  const sides = side === 'pillar' ? ['s', 'b'] : [side];
  return {
    nodes: pillars.flatMap(pillar => sides.map(part => `${pillar.id}-${part}`)),
    label: pillars.map(pillar => locationLabel(pillar, side)).join(separator),
  };
}

function pairedOccurrences(pillars) {
  return pillars.flatMap((pillar, index) => pillars.slice(index + 1).map(other => [pillar, other]));
}

function branchOccurrences(pillars, members) {
  return members.reduce((combinations, branch) =>
    combinations.flatMap(combination => pillars.filter(pillar => pillar.branch === branch)
      .map(pillar => [...combination, pillar])), [[]]);
}

function hiddenNatalFact(relation, pillars) {
  const effect = relation.effect || '';
  if (relation.type === '天干自合') {
    const [pillar] = pillars;
    const hiddenStem = effect.match(hiddenStemPattern)?.[1];
    const combination = effect.match(/（([甲乙丙丁戊己庚辛壬癸]{2})合）/)?.[1];
    if (!hiddenStem || !combination) return null;
    return {
      group: 'hidden', type: relation.type,
      title: `${combination}自合`,
      pair: {
        nodes: [`${pillar.id}-s`, `${pillar.id}-b`],
        label: `${locationLabel(pillar, 's')} × ${locationLabel(pillar, 'b')}所藏的${hiddenStem}`,
      },
    };
  }
  const hiddenByBranch = new Map([...effect.matchAll(/([子丑寅卯辰巳午未申酉戌亥])中([甲乙丙丁戊己庚辛壬癸])/g)]
    .map(([, branch, stem]) => [branch, stem]));
  if (!pillars.every(pillar => hiddenByBranch.has(pillar.branch))) return null;
  const isRemote = effect.includes('遥合');
  return {
    group: 'hidden', type: isRemote ? '地支遥合' : relation.type,
    title: relation.members.join('') + (isRemote ? '遥合' : '暗合'),
    pair: {
      nodes: pillars.map(pillar => `${pillar.id}-b`),
      label: pillars.map(pillar => `${locationLabel(pillar, 'b')}藏${hiddenByBranch.get(pillar.branch)}`).join(' × '),
    },
  };
}

function natalConditionNote(relation) {
  const effect = relation.effect || '';
  if (relation.type === '天干五合') {
    const element = effect.match(/^([木火土金水])象牵连/)?.[1];
    return element ? `化${element}待核` : '';
  }
  if (relation.type === '地支半合') return effect.match(/^[木火土金水]局(?:生地|墓地)半合$/)?.[0];
  if (relation.type === '地支拱合') return effect.match(/^拱[子丑寅卯辰巳午未申酉戌亥]（[木火土金水]局条件）$/)?.[0];
  if (relation.type === '地支三合') return effect.match(/^[木火土金水]局条件$/)?.[0];
  if (relation.type === '地支三会') {
    const element = effect.match(/[木火土金水](?=气会聚)/)?.[0];
    return element ? `${element}局待核` : '';
  }
  return '';
}

function natalFacts(relations, natal) {
  const byRole = new Map(natal.map(pillar => [locations[pillar.id].pillar, pillar]));
  return relations.flatMap(relation => {
    const pillars = relation.pillars.map(role => byRole.get(role));
    if (!pillars.length || pillars.some(pillar => !pillar)) return [];
    const { type, members } = relation;
    if (type === '天干自合' || type === '地支暗合') return [hiddenNatalFact(relation, pillars)].filter(Boolean);
    if (natalWholeTypes.has(type)) {
      const title = type === '伏吟' ? members[0] + type : type;
      return [{ group: 'natal', type, title, pair: relationPair(pillars, 'pillar') }];
    }
    if (type === '地支自刑') {
      return pairedOccurrences(pillars).map(pair => ({
        group: 'natal', type, title: members[0].repeat(2) + '自刑', pair: relationPair(pair, 'b'),
      }));
    }
    const suffix = natalSuffixes[type];
    if (!suffix) return [];
    const side = type === '天干五合' ? 's' : 'b';
    const value = side === 's' ? 'stem' : 'branch';
    const occurrences = members.length === 3
      ? branchOccurrences(natal, members)
      : [pillars.sort((left, right) => members.indexOf(left[value]) - members.indexOf(right[value]))];
    const note = natalConditionNote(relation);
    return occurrences.map(pair => ({
      group: 'natal', type, title: members.join('') + suffix, pair: relationPair(pair, side), note,
    }));
  });
}

function transitGroup(stage, pillars) {
  return stage === 'year' && pillars.some(pillar => pillar.id === 'luck') ? 'cross' : stage;
}

function directTransitFact(fact, pillars, stage) {
  const [left, right] = pillars;
  if (!left || !right) return null;
  const { type, label, meta } = fact;
  const group = transitGroup(stage, pillars);
  if (transitWholeTypes.has(type)) {
    const title = type === 'repeat' ? left.ganZhi + label : label;
    return { group, title, pair: relationPair(pillars, 'pillar') };
  }
  if (type === 'stem_control') {
    const ordered = meta.direction === 'target_controls_current' ? [right, left] : pillars;
    return { group, title: `${meta.controller}克${meta.controlled}`, pair: relationPair(ordered, 's', ' → ') };
  }
  if (type === 'stem_combination') {
    const ordered = [left.stem, right.stem].sort((a, b) => stems.indexOf(a) - stems.indexOf(b));
    const note = meta.targetElement ? `化${meta.targetElement}待核` : '';
    return { group, title: ordered.join('') + '合', pair: relationPair(pillars, 's'), note };
  }
  if (type === 'stem_repeat') return { group, title: left.stem + '干同现', pair: relationPair(pillars, 's') };
  if (type === 'branch_repeat') return { group, title: left.branch + '支同现', pair: relationPair(pillars, 'b') };
  if (type === 'self_punishment') {
    return { group, title: left.branch.repeat(2) + label, pair: relationPair(pillars, 'b') };
  }
  if (!type.startsWith('branch_')) return null;
  const ordered = [left.branch, right.branch].sort((a, b) => branches.indexOf(a) - branches.indexOf(b));
  return { group, title: ordered.join('') + label, pair: relationPair(pillars, 'b') };
}

function transitConditionNote(fact) {
  const { type, meta, text } = fact;
  if (type === 'half_harmony' && meta.subtype && meta.element) return meta.element + '局' + meta.subtype;
  if (type === 'arch_harmony') return text.match(/缺[子丑寅卯辰巳午未申酉戌亥]/)?.[0];
  if (type === 'triple_harmony' || type === 'triple_meeting') return meta.element ? `${meta.element}局待核` : '';
  if ((type === 'partial_meeting' || type === 'arch_meeting') && meta.element) return `${meta.element}方气条件`;
  return '';
}

function transitFacts(stage, current, natal, luckPillar) {
  if (!current) return [];
  const subjects = new Map([...natal, ...(luckPillar ? [luckPillar] : []), current]
    .map(pillar => [pillar.id, pillar]));
  const { directFacts, combinationFacts } = buildTransitStructureAnalysis({
    stage, current, natalPillars: natal, luckPillar,
  });
  const participants = fact => [...new Set(fact.participants)].map(id => subjects.get(id)).filter(Boolean);
  const direct = directFacts.flatMap(fact => {
    const relation = directTransitFact(fact, participants(fact), stage);
    return relation ? [{ ...relation, type: transitRelationTypes[fact.type] }] : [];
  });
  const combinations = combinationFacts.flatMap(fact => {
    const suffix = transitCombinationSuffixes[fact.type];
    const members = fact.text.match(/^[子丑寅卯辰巳午未申酉戌亥]+/)?.[0];
    if (!suffix || !members) return [];
    return branchOccurrences(participants(fact), [...members])
      .filter(pillars => pillars.some(pillar => pillar.id === current.id))
      .map(pillars => ({
        group: transitGroup(stage, pillars), type: transitRelationTypes[fact.type],
        title: members + suffix,
        pair: relationPair(pillars, 'b'),
        note: transitConditionNote(fact),
      }));
  });
  return [...direct, ...combinations];
}

function tenGodFacts(dayPillar, pillars) {
  if (!dayPillar) return [];
  return pillars.filter(pillar => pillar && pillar.id !== dayPillar.id).map(pillar => ({
    group: 'ten', type: '十神',
    title: getTenGod(dayPillar.stem, pillar.stem),
    pair: relationPair([pillar, dayPillar], 's', ' → '),
  }));
}

export function buildProductChartRelationFacts(workspace, {
  luck = workspace.luckImageReport?.luckItems?.find(item => item.isCurrent),
  yearAvailable = true,
} = {}) {
  const natal = Object.entries(natalPositions)
    .map(([key, id]) => readPillar(workspace.chart?.pillars?.[key], id, key)).filter(Boolean);
  const currentLuck = readPillar(luck, 'luck', 'luck');
  const yearItem = workspace.yearImageReport?.yearItem;
  const birthYear = Number(workspace.input?.birthDate?.slice(0, 4));
  const yearBeforeBirth = Number(yearItem?.year) < birthYear;
  const year = yearAvailable && !yearBeforeBirth ? readPillar(yearItem, 'year', 'year') : null;
  const facts = [
    ...natalFacts(workspace.chart?.relations || [], natal),
    ...transitFacts('luck', currentLuck, natal),
    ...transitFacts('year', year, natal, currentLuck),
    ...tenGodFacts(natal.find(pillar => pillar.id === 'd'), [...natal, currentLuck, year]),
  ];
  const cards = new Map();
  for (const { group, type, title, pair, note } of facts) {
    const key = `${group}:${title}`;
    if (!cards.has(key)) cards.set(key, { group, type, title, pairs: [], ...(note ? { note } : {}) });
    const card = cards.get(key);
    if (!card.pairs.some(existing => existing.label === pair.label)) card.pairs.push(pair);
  }
  return [...cards.values()];
}
