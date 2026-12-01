import { buildProductNatalDetail } from './productNatalDetail.js';
import { buildProductNatalTopics } from './productNatalTopics.js';

const sparseCopy = /待补|待查|资料不足|取象证据不强|宫位与亲缘辅助事实|一定|必定|绝对|必然|必离婚|必发财|必有灾|必坐牢|必死亡/;
const outputGods = new Set(['食神', '伤官']);
const outputAnchorRule = 'professional_output_anchor_in_host';
const resourcePeerRule = 'professional_resource_peer_dominance';
const resourceOutputRule = 'professional_resource_output_imbalance';
const peerWealthRule = 'professional_peer_wealth_pressure';
const wealthOfficerRule = 'professional_wealth_officer_double_beauty';
const wealthResourceRule = 'professional_wealth_breaks_resource';
const outputWealthRule = 'professional_output_wealth_work_chain';
const outputOfficerRule = 'professional_hurt_officer_meets_official';
const mixedOfficerRule = 'professional_official_kill_mixture';
const supportedStatuses = new Set(['confirmed', 'structurally_supported']);

const alternatives = {
  [wealthResourceRule]: {
    overview: '有报酬的活出现时，可以同时算上它占去的练习、备考或积累作品的时间。若收入多了，原本要拿出的成果也被推迟了，实际变化就不只在钱上。',
  },
  [outputWealthRule]: {
    overview: '同样做出一个东西，别人觉得好用和愿意为它付费，中间可能还差一个环节。挑一项用过的作品或服务，可以看是交付那一刻就有回报，还是经过修改或复用才出现收益。',
  },
  [outputOfficerRule]: {
    overview: '若需要在既定标准里做改进，先确认验收的是原来的结果还是新的做法，两种要求会把精力花在不同地方。可以回看哪次改进被保留，哪些问题最后变成了反复解释。',
  },
  [mixedOfficerRule]: {
    overview: '同时接到两套要求时，可以回看哪一方在意流程、哪一方只在意交期。说清遇到冲突由谁取舍，通常比单纯把节奏提快更能减少返工。',
  },
};

const overviewStories = {
  [resourcePeerRule]: '遇到没把握的事，你可能习惯先查资料、自己把前因后果想一遍，摸清规律后就越做越稳。碰到只给一两次尝试机会的事，准备得很认真也可能让你晚一步出手',
  [peerWealthRule]: '熟人和搭档有机会把你带进一个项目，事情做起来也常比独自摸索快。真正拉开结果的可能是接下来怎么分工、怎么结算，特别是临时加出来的活算谁的',
  [wealthOfficerRule]: '手里有资源、目标也说得清楚时，你可能更愿意接起一整件事。容易觉得吃力的时候，是成绩刚起来，客户和团队的责任也同时落到了自己身上',
  professional_spouse_palace_tension_stack: '亲近关系里的安排容易牵动你的精力。同样是一件临时变动的小事，平时很快能过去，碰上双方的打算总挤到一起时，就可能反复占用心思',
  professional_official_kill_mixture: '在有明确标准、也给你空间处理问题的环境里，做事较容易顺手。若同时对接的人各有一套要求，最费力的可能是刚按一套规则做完，又要换一种口径交差',
};

function readable(value) {
  if (typeof value !== 'string' || sparseCopy.test(value)) return '';
  return value.trim().replace(/[，、；：。！？]+$/, '');
}

function sentences(...lines) {
  return lines.filter(Boolean).map(line => `${line}。`).join('');
}

function outputPosition(pillars) {
  for (const pillar of pillars.filter(pillar => pillar.key === 'day' || pillar.key === 'hour')) {
    const prefix = pillar.name[0];
    if (outputGods.has(pillar.stemTenGod)) {
      return { god: pillar.stemTenGod, label: `${prefix}干${pillar.stem}为${pillar.stemTenGod}` };
    }
    const hidden = pillar.hiddenStems?.find(item => outputGods.has(item.tenGod));
    if (hidden) return { god: hidden.tenGod, label: `${prefix}支${pillar.branch}藏${hidden.stem}（${hidden.tenGod}）` };
  }
  return null;
}

function overviewExtension(image, confirmedRules, output) {
  if (image?.ruleId === outputAnchorRule && confirmedRules.has(peerWealthRule)) {
    return '换到由熟人牵线、几个人共同承接的场合，认可你的手艺和最后怎么结算，可能各有一套标准。有人因为上次做得稳来找你，真正影响你拿到什么的，往往还包括谁定范围、谁承担后来加出来的工作。';
  }
  if (image?.ruleId === resourcePeerRule && output && confirmedRules.has(resourceOutputRule) && confirmedRules.has(outputAnchorRule)) {
    return '把学到的东西用起来，分界点可能是能不能先交出一个小而完整的成品。譬如把查过的资料筛成别人可以照着操作的清单。清单真被用起来时，卡住的那一步也会告诉你下次该补哪项准备。';
  }
  return '';
}

function natalOverview(report, images, output, angles) {
  const synopsis = report.structureSynopsis;
  const opening = sentences(readable(synopsis?.headline), readable(synopsis?.repetition?.line));
  const anchors = (report.masterSummary?.selectedFacts || []).filter(fact => fact.status === 'confirmed');
  // A preliminary work label can disagree with the report's chosen native-chart findings.
  const primary = ['core', 'support', 'tension'].map(role =>
    anchors.find(anchor => anchor.role === role && images.get(anchor.id)?.semantic?.formation)).find(Boolean);
  const image = primary && images.get(primary.id);
  let impact = overviewStories[image?.ruleId];
  if (image?.ruleId === outputAnchorRule && output) {
    impact = output.god === '食神'
      ? `很多能力可能要到实际做一遍才显出来。把一件难事做稳，下次遇到类似情况还能照样做成，别人就更容易记住你擅长什么。${output.label}`
      : `遇到现成方法不好用的事，你可能先想着亲手试一轮。真正能拉开差距的时刻，往往是把别人说了很久的问题改成一个能运行、能看见结果的新做法。${output.label}`;
  }
  if (!impact) {
    impact = readable(image?.masterNarrative?.lifePattern);
  }
  const supportingAngles = [...images.values()]
    .filter(other => other.id !== image?.id && supportedStatuses.has(other.status) && alternatives[other.ruleId]?.overview)
    .map(other => alternatives[other.ruleId].overview);
  const confirmedRules = new Set(anchors.map(anchor => images.get(anchor.id)?.ruleId));
  const primaryFocus = {
    [outputAnchorRule]: 'output', [resourcePeerRule]: 'resource', [peerWealthRule]: 'wealth',
    [wealthOfficerRule]: 'officer', [mixedOfficerRule]: 'officer',
  }[image?.ruleId];
  const paragraphs = [
    opening,
    sentences(impact),
    overviewExtension(image, confirmedRules, output),
    ...supportingAngles,
    ...angles.filter(angle => angle.key !== primaryFocus).map(angle => angle.text),
  ];
  return [...new Set(paragraphs.filter(Boolean))].slice(0, 3);
}

export function buildProductNatalPreview(workspace) {
  const report = workspace?.natalImageReport;
  const birthTime = workspace?.input?.birthTime ?? workspace?.input?.time;
  if (!report || !String(birthTime ?? '').trim()) return { overview: [], topics: [] };
  const images = new Map((report.mergedComposition?.images || []).map(image => [image.id, image]));
  const output = outputPosition(workspace.baseBaziViewModel?.pillars || []);
  const detail = buildProductNatalDetail(report);
  return {
    overview: natalOverview(report, images, output, detail.angles),
    topics: buildProductNatalTopics(workspace),
  };
}
