import { elementLabels, stemElements } from '../../domain/bazi/fiveElements.js';
import { buildBaziRelations } from '../../domain/bazi/relations.js';
import { branchMainStem, getTenGod } from '../../domain/bazi/tenGods.js';

const pairRules = {
  地支六冲: '的两支在六冲中相对',
  地支六合: '配成地支六合',
  地支六害: '配成地支六害',
  地支六破: '配成地支六破',
  地支相刑: '的两支配成地支相刑',
  地支自刑: '同见一字，构成同支自刑',
  伏吟: '的天干、地支都相同，构成整柱伏吟',
  反吟: '的天干与地支都见对冲，构成反吟',
  天克地冲: '既见天干相克，也见地支相冲',
  天干同现: '的天干相同',
  地支同现: '的地支相同',
};

export const tenGodReasons = {
  比肩: '两干同五行、同阴阳',
  劫财: '两干同五行、阴阳相反',
  食神: '日主生对方，阴阳相同',
  伤官: '日主生对方，阴阳相反',
  偏财: '日主克对方，阴阳相同',
  正财: '日主克对方，阴阳相反',
  七杀: '对方克日主，阴阳相同',
  正官: '对方克日主，阴阳相反',
  偏印: '对方生日主，阴阳相同',
  正印: '对方生日主，阴阳相反',
};

function shortParticipants(matches) {
  if (matches.length === 1) return matches[0].join('与');
  const common = matches[0].find(label => matches.every(match => match.includes(label)));
  if (common && matches.every(match => match.length === 2)) {
    const partners = matches.map(match => match.find(label => label !== common));
    return `${common}分别与${[...new Set(partners)].join('、')}`;
  }
  const examples = matches.slice(0, 2).map(match => match.join('与')).join('、');
  return matches.length > 2 ? `${examples}等${matches.length}组` : examples;
}

export function explainProductChartRelation(record) {
  const matches = record?.pairs?.map(pair => pair.label.split(/ × | → /)) || [];
  if (!matches.length) return '';
  const { type, title, note } = record;
  const participants = shortParticipants(matches);
  if (pairRules[type]) return `${participants}${pairRules[type]}。`;

  switch (type) {
    case '天干五合': {
      const element = note?.match(/^化([木火土金水])待核$/)?.[1] || '气';
      return `${participants}构成天干五合，是否化${element}仍需核对。`;
    }
    case '天干自合': {
      const samePillar = matches.map(([stem, hidden]) => [stem, `同柱${hidden}`]);
      return `${shortParticipants(samePillar)}相合，属于柱内自合。`;
    }
    case '地支暗合':
    case '地支遥合': {
      const hiddenMatches = matches.map(match => match.map(label => label.replace(/藏(.)$/, '所藏的$1')));
      return `${shortParticipants(hiddenMatches)}相合，属于藏干${type.slice(-2)}。`;
    }
    case '天干相克': {
      const [controllerElement, controlledElement] = matches[0].map(label => elementLabels[stemElements[label.at(-1)]]);
      const links = matches.map(([controller, controlled]) => `${controller}克${controlled}`).join('、');
      return `${links}，对应${controllerElement}克${controlledElement}。`;
    }
    case '地支半合':
      return `${participants}见三合中的两支，其中已有中间一支，构成${note || '半合'}。`;
    case '地支拱合': {
      const missing = note?.match(/^[缺拱]([子丑寅卯辰巳午未申酉戌亥])/)?.[1];
      return `${participants}只见三合的首尾两支，中间一支${missing || ''}尚缺。`;
    }
    case '地支三合':
    case '地支三会':
      return `${participants}凑齐${type.slice(-2)}的三支，是否成局仍需核对。`;
    case '地支三刑':
      return `${participants}凑齐了三刑的三支。`;
    case '三会两支':
      return `${participants}在三会中相邻，目前见到其中两支。`;
    case '地支拱会':
      return `${participants}只见三会的首尾两支，中间一支尚缺。`;
    case '十神':
      return tenGodReasons[title] ? `${participants}之间，${tenGodReasons[title]}，对应${title}。` : '';
    default:
      return '';
  }
}

const natalRole = {
  y: { key: 'year', branchName: '年支', topic: '家庭安排' },
  m: { key: 'month', branchName: '月支', topic: '工作协作' },
  d: { key: 'day', branchName: '日支', topic: '伴侣相处' },
  h: { key: 'hour', branchName: '时支', topic: '计划执行' },
};

const tenGodTopics = {
  比肩: '同辈协作与分工',
  劫财: '共同投入与利益分配',
  正印: '学习资质和所获支持',
  偏印: '技能积累和资料支持',
  食神: '表达与成果交付',
  伤官: '专业表达与行动方式',
  偏财: '项目资源与弹性收入',
  正财: '固定收入与支出安排',
  正官: '岗位职责与规则',
  七杀: '任务压力与考核',
};

const impactByType = {
  地支六合: '若形成固定分工，也可能带来更多相互依赖和责任',
  天干五合: '两边的责任或安排容易绑到一起，是否推进要看现实中有没有承接',
  天干自合: '外在行动和背后的安排容易拴在一起，变化多在同一件事内部',
  地支暗合: '表面安排往往看不全，实际进展还取决于私下的沟通和承诺',
  地支遥合: '目前是较弱的间接牵连，遇到实际合作时再看影响',
  地支半合: '已有聚拢的趋势，承接到同一件事时才更明显',
  地支拱合: '目前只有两端相应，中间条件补上后才适合看变化',
  地支三合: '几处条件同时汇聚时，这个主题容易集中到同一件事上',
  地支三会: '同类条件同时增加，这个主题有机会成为阶段重心',
  三会两支: '同类条件已有两处接应，目前先观察是否进一步集中',
  地支拱会: '两端有呼应，中间条件补齐后再看是否集中成势',
  地支六冲: '原来安排较容易被打断或重排，变化也可能打开原有卡点',
  地支六破: '已谈好的细节或分工容易松动，需要重新确认',
  地支六害: '表面照常推进时，更要看沟通和隐含条件是否对得上',
  地支相刑: '摩擦容易出在要求、流程或分工的细节上',
  地支自刑: '更容易在相同要求上反复用力，增加处理成本',
  地支三刑: '几个环节同时受牵时，流程和责任容易反复调整',
  天干相克: '两边的目标容易争同一份时间或资源，需要重新排先后',
  伏吟: '同类事务容易重来，可以对照这次是否沿用了旧做法',
  天干同现: '原有行动方式在这段时间更容易重复使用',
  地支同现: '相似环境再次出现时，原来处理过的问题容易再被提起',
  天克地冲: '决策和落地条件同时变化时，更容易需要重新定安排',
  反吟: '前后两种安排容易来回切换，可以对照是哪一环节发生改变',
};

const requiresOppositionCheck = new Set([
  '地支六合', '天干五合', '天干自合', '地支暗合', '地支遥合', '地支半合', '地支三合', '地支三会',
]);
const oppositionTypes = ['地支六冲', '天克地冲', '地支六破', '地支六害', '天干相克', '地支相刑', '地支自刑', '地支三刑'];
const nativeGroups = ['natal', 'hidden'];
const allowedOppositionGroups = {
  natal: nativeGroups,
  hidden: nativeGroups,
  luck: [...nativeGroups, 'luck'],
  year: [...nativeGroups, 'luck', 'year', 'cross'],
  cross: [...nativeGroups, 'luck', 'year', 'cross'],
};

function activeLuck(workspace) {
  return workspace?.luckImageReport?.luckItems?.find(item => item.isCurrent);
}

function participatingPillars(record, workspace, nodes, luck) {
  const chart = workspace.chart;
  const actual = {
    ...Object.fromEntries(Object.entries(natalRole).map(([id, { key }]) => [id, chart.pillars?.[key]])),
    luck,
    year: workspace.yearImageReport?.yearItem,
  };
  const hiddenByNode = new Map();
  if (record.group === 'hidden') {
    for (const pair of record.pairs) {
      const names = pair.label.split(' × ');
      for (const [index, node] of pair.nodes.entries()) {
        const stem = names[index]?.match(/藏(?:的)?([甲乙丙丁戊己庚辛壬癸])$/)?.[1];
        if (stem) hiddenByNode.set(node, stem);
      }
    }
  }
  return [...nodes].flatMap(node => {
    const [id, part] = node.split('-');
    const pillar = actual[id];
    if (!pillar) return [];
    const stem = hiddenByNode.get(node) || (part === 's' ? pillar.stem : branchMainStem(pillar.branch));
    const tenGod = id === 'd' && part === 's' ? '日主' : getTenGod(chart.dayMaster?.stem, stem);
    const topic = id === 'd' && part === 's' ? '自身选择' : natalRole[id]?.topic;
    return [{ id, part, pillar, stem, tenGod, topic }];
  });
}

function combineDirectionNote(participants, chart) {
  const first = participants[0]?.pillar;
  const second = participants[1]?.pillar;
  if (!first || !second) return '';
  const effect = buildBaziRelations({ year: first, month: second }).find(relation => relation.type === '地支六合')?.effect;
  const element = effect?.match(/^([木火土金水])象牵连$/)?.[1];
  if (!element) return '';
  const month = chart.structureAnalysis?.monthCommand;
  const revealed = chart.structureAnalysis?.stems?.revealedElements || [];
  const stems = [...new Set(revealed.filter(item => item.elementLabel === element).map(item => item.stem))];
  const supports = [
    month?.elementLabel === element ? `${month.branch}月也属${element}，和这组关系的方向相同` : '',
    stems.length ? `天干上也有${stems.join('、')}` : '',
  ].filter(Boolean);
  const direction = supports.length ? supports.join('，') : `这组关系偏向${element}`;
  return `${direction}。能否化${element}，还要看其他干支有没有冲破这组关系。`;
}

function simultaneousOpposition(record, nodes, facts) {
  if (!requiresOppositionCheck.has(record.type)) return '';
  const groups = allowedOppositionGroups[record.group] || [];
  for (const type of oppositionTypes) {
    const conflict = facts.find(fact => groups.includes(fact.group) && fact.type === type
      && fact.pairs.some(pair => pair.nodes.some(node => nodes.has(node))));
    if (!conflict) continue;
    const matches = conflict.pairs.filter(pair => pair.nodes.some(node => nodes.has(node))).map(pair => pair.label.split(/ × | → /));
    return `${shortParticipants(matches)}还见${conflict.title}，原来的配合可能受影响。`;
  }
  return '';
}

export function explainProductChartRelationImpact(record, workspace, facts = [], { luck = activeLuck(workspace) } = {}) {
  const mechanism = impactByType[record?.type];
  if (!mechanism || !record.pairs?.length || !workspace?.chart) return '';
  const nodes = new Set(record.pairs.flatMap(pair => pair.nodes));
  const participants = participatingPillars(record, workspace, nodes, luck);
  if (participants.length < 2) return '';

  const natal = participants.filter(item => item.topic);
  const focus = [...new Set(natal.map(item => item.topic))].join('、');
  const starParticipants = natal.length ? natal : participants;
  const stars = [...new Set(starParticipants.map(item => item.tenGod).filter(star => tenGodTopics[star]))].slice(0, 2);
  const themes = [...new Set(stars.map(star => tenGodTopics[star]))].join('、');
  const roots = workspace.chart.structureAnalysis?.roots?.byPillar || [];
  const rootLinks = record.type === '地支六合' ? natal.filter(item => item.part === 'b' && roots.some(root =>
    root.key === natalRole[item.id]?.key && root.sameElementHits?.some(hit => hit.stem === item.stem))) : [];
  const rootStems = [...new Set(rootLinks.map(item => item.stem))];
  const rootNote = rootLinks.length && rootStems.length === 1
    ? `${rootLinks.map(item => natalRole[item.id].branchName + item.pillar.branch).join('、')}${rootLinks.length > 1 ? '都' : ''}藏${rootStems[0]}（${rootLinks[0].tenGod}），也是${workspace.chart.dayMaster.stem}日主的根气。` : '';
  const impact = focus && themes
    ? `这条关系落在${focus}，重点可观察${themes}，${mechanism}。`
    : `${focus || themes ? `可从${focus || themes}观察，` : ''}${mechanism}。`;
  return rootNote + impact + simultaneousOpposition(record, nodes, facts)
    + (record.type === '地支六合' ? combineDirectionNote(participants, workspace.chart) : '');
}

function scopeLabel(record, workspace, luck) {
  if (record.group === 'luck') {
    return luck?.ganZhi ? `在${luck.ganZhi}大运期间，` : '';
  }
  if (record.group === 'year' || record.group === 'cross') {
    const year = workspace.yearImageReport?.yearItem?.year;
    return Number.isInteger(year) ? `在${year}年，` : '';
  }
  return '';
}

function relationCheck(profile, named, nodes, situations, focus) {
  if (situations.length) return situations[0].check;
  const placements = new Map();
  for (const node of nodes) {
    const position = node.split('-')[0];
    const exact = nodes.has(position + '-b') && nodes.has(position + '-s') ? '' : profile.placements?.[node];
    const reading = exact || profile.placements?.[position];
    if (reading) placements.set(position, reading);
  }
  return placements.get(focus?.split('-')[0]) || placements.values().next().value || named?.check || profile.check;
}

export function describeMatchedProductChartRelations(record, workspace, catalog, facts = [], {
  luck = activeLuck(workspace), focus,
} = {}) {
  const profile = catalog?.relationDetails?.profiles?.[record?.type];
  if (!profile || !record.pairs?.length || !workspace?.chart) return [];
  const named = catalog.relationDetails.named?.[record.title];
  const scope = scopeLabel(record, workspace, luck);
  return record.pairs.flatMap(pair => {
    const nodes = new Set(pair.nodes);
    if (nodes.size < 2 || !pair.label) return [];
    const occurrence = { ...record, pairs: [pair] };
    const dayStem = workspace.chart.dayMaster?.stem;
    const situations = (named?.situations || []).filter(item =>
      item.nodes.every(node => nodes.has(node)) && (!item.dayStem || item.dayStem === dayStem));
    const summary = situations.find(item => item.summary)?.summary || named?.summary || profile.summary;
    const check = relationCheck(profile, named, nodes, situations, focus);
    const subtype = Object.entries(profile.subtypes || {}).find(([key]) => record.note?.endsWith(key))?.[1];
    const opposition = simultaneousOpposition(occurrence, nodes, facts);
    const direction = record.type === '地支六合'
      ? combineDirectionNote(participatingPillars(occurrence, workspace, nodes, luck), workspace.chart) : '';
    return [{
      label: pair.label,
      summary: summary ? scope + summary : '',
      overview: scope + (named?.overview || profile.overview),
      check,
      support: (named?.support || profile.support) + (subtype || direction || ''),
      risks: (named?.risks || profile.risks) + opposition,
    }];
  });
}
