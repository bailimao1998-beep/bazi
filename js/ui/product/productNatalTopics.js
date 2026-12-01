import { tenGodGroup } from '../../domain/natal/config/climateAndWorkConfig.js';
import { resolveKinshipMapping } from '../../domain/natal/config/kinshipMapping.js';
import { productNatalTopicCopy } from './productNatalTopicCopy.js';

const topicTitles = {
  career: '工作方式',
  wealth: '收入与合作',
  spouse: '感情相处',
  parents: '早年家庭',
  friends: '朋友与同辈',
  children: '与晚辈相处',
};

const strainRules = {
  地支六冲: 'spouse_clash',
  地支六害: 'spouse_harm',
  地支六破: 'spouse_break',
  地支相刑: 'spouse_punish',
  地支自刑: 'spouse_self_punish',
};

const supportedStatuses = new Set(['confirmed', 'structurally_supported']);
const peerWealthRules = new Set(['wealth_peer_visible', 'wealth_peer_hidden_resource', 'wealth_peer_hidden']);

const stemFact = pillar => `${pillar.name[0]}干${pillar.stem}为${pillar.stemTenGod}`;
const branchFact = pillar => `${pillar.name[0]}支${pillar.branch}主气为${pillar.branchMainTenGod}`;
const hiddenFact = (pillar, item) => `${pillar.name[0]}支${pillar.branch}藏${item.stem}（${item.tenGod}）`;
const relationFact = relation => relation.pillars.map((name, index) => name + relation.ganzhi[index]).join('与') + '见' + relation.type;
const exposedPeer = pillar => pillar.key !== 'day' && tenGodGroup(pillar.stemTenGod) === 'peer';

const candidate = (ruleId, ...basis) => ({ ruleId, basis });
const branchCandidate = (prefix, pillar) => candidate(`${prefix}_${tenGodGroup(pillar.branchMainTenGod)}`, branchFact(pillar));

function professionalCandidate(ruleId, findings, professionalId, ...basis) {
  const finding = findings.get(professionalId);
  return finding && candidate(ruleId, ...basis, ...(finding.evidence || []));
}

function matchCareer(pillars, month, findings) {
  const personallyHeld = pillars.filter(pillar => pillar.key === 'day' || pillar.key === 'hour');
  const exposed = personallyHeld.find(pillar => tenGodGroup(pillar.stemTenGod) === 'output');
  const rooted = personallyHeld.find(pillar => pillar.hiddenStems?.some(item => tenGodGroup(item.tenGod) === 'output'));
  const hiddenOutput = rooted?.hiddenStems.find(item => tenGodGroup(item.tenGod) === 'output');
  const outputGod = exposed?.stemTenGod || hiddenOutput?.tenGod;
  const outputBasis = exposed ? stemFact(exposed) : hiddenOutput && hiddenFact(rooted, hiddenOutput);
  const resourcePeer = findings.get('professional_resource_peer_dominance');
  const mixedOfficer = 'professional_official_kill_mixture';
  const outputAnchor = 'professional_output_anchor_in_host';
  return [
    month.stemTenGod === '七杀' && professionalCandidate('career_official_mix_pressure', findings, mixedOfficer, stemFact(month)),
    month.stemTenGod === '正官' && professionalCandidate('career_official_mix_standards', findings, mixedOfficer, stemFact(month)),
    month.branchMainTenGod === '正官' && professionalCandidate('career_official_mix_standards', findings, mixedOfficer, branchFact(month)),
    professionalCandidate('career_official_mix', findings, mixedOfficer),
    professionalCandidate('career_innovation_rules', findings, 'professional_hurt_officer_meets_official'),
    professionalCandidate('career_results_responsibility', findings, 'professional_wealth_officer_double_beauty'),
    outputGod === '食神' && resourcePeer && professionalCandidate('career_output_resource', findings, outputAnchor, outputBasis, ...(resourcePeer.evidence || [])),
    outputGod && professionalCandidate(outputGod === '食神' ? 'career_output_skill' : 'career_output_rework', findings, outputAnchor, outputBasis),
    professionalCandidate('career_resource_peer', findings, 'professional_resource_peer_dominance'),
    branchCandidate('career_month', month),
  ];
}

function contactsOf(relations, name) {
  return relations.filter(relation => relation.pillars.includes(name));
}

function matchWealth(pillars, month, day, relations, findings) {
  const visible = pillars.filter(pillar => tenGodGroup(pillar.stemTenGod) === 'wealth');
  const mainQi = pillars.filter(pillar => tenGodGroup(pillar.branchMainTenGod) === 'wealth');
  const wealthNames = new Set(visible.map(pillar => pillar.name));
  const tied = contactsOf(relations, day.name).find(relation => relation.type === '天干五合' &&
    relation.pillars.some(name => wealthNames.has(name)));
  const peer = pillars.find(exposedPeer);
  const resources = pillars.filter(pillar => pillar.stemTenGod === '正印');
  const [exposed] = visible;
  const rooted = exposed && mainQi.find(pillar => pillar.hiddenStems?.some(item => item.stem === exposed.stem));
  const nearby = [month, day].find(pillar => mainQi.includes(pillar));
  const hidden = pillars.flatMap(pillar => {
    const god = pillar.hiddenStems?.find(item => tenGodGroup(item.tenGod) === 'wealth');
    return god ? [{ god: god.tenGod, basis: hiddenFact(pillar, god) }] : [];
  });
  const [hiddenWealth] = hidden;
  return [
    professionalCandidate('wealth_output', findings, 'professional_output_wealth_work_chain'),
    professionalCandidate('wealth_resource', findings, 'professional_wealth_breaks_resource'),
    tied && candidate('wealth_tied_stem', relationFact(tied)),
    peer && exposed && professionalCandidate('wealth_peer_visible', findings, 'professional_peer_wealth_pressure', stemFact(peer), stemFact(exposed)),
    peer && !exposed && resources.length >= 2 && professionalCandidate('wealth_peer_hidden_resource', findings,
      'professional_peer_wealth_pressure', stemFact(peer), ...resources.map(stemFact)),
    peer && !exposed && professionalCandidate('wealth_peer_hidden', findings, 'professional_peer_wealth_pressure', stemFact(peer)),
    rooted && candidate('wealth_visible_rooted', stemFact(exposed), branchFact(rooted)),
    visible.length >= 2 && candidate('wealth_multiple', ...visible.map(stemFact)),
    nearby && candidate(nearby.branchMainTenGod === '正财' ? 'wealth_steady' : 'wealth_flexible', branchFact(nearby)),
    exposed && candidate(exposed.stemTenGod === '正财' ? 'wealth_steady' : 'wealth_flexible', stemFact(exposed)),
    hidden.length >= 2 && candidate('wealth_hidden_returns', ...hidden.map(item => item.basis)),
    hiddenWealth && candidate(hiddenWealth.god === '正财' ? 'wealth_steady' : 'wealth_flexible', hiddenWealth.basis),
    branchCandidate('wealth_baseline', month),
  ];
}

function matchSpouse(day, month, pillars, relations, gender) {
  const contacts = contactsOf(relations, day.name);
  const rule = resolveKinshipMapping(gender).roles.spouse;
  const spouseGods = [...(rule?.primaryTenGods || []), ...(rule?.secondaryTenGods || [])];
  const seat = spouseGods.includes(day.branchMainTenGod);
  const stem = contacts.find(relation => relation.type === '天干五合' && pillars.some(pillar =>
    pillar.key !== 'day' && relation.pillars.includes(pillar.name) && spouseGods.includes(pillar.stemTenGod)));
  const combination = contacts.find(relation => relation.type === '地支六合');
  const partial = contacts.find(relation => relation.type === '地支半合');
  const clash = contacts.find(relation => relation.type === '地支六冲');
  const breakContact = contacts.find(relation => relation.type === '地支六破');
  const strain = Object.entries(strainRules).flatMap(([type, id]) => {
    const contact = contacts.find(relation => relation.type === type);
    return contact ? [candidate(id, relationFact(contact))] : [];
  });
  return [
    clash && combination && candidate('spouse_mixed_timing', relationFact(clash), relationFact(combination)),
    breakContact && month.pillar === day.pillar && candidate('spouse_break_repeat', relationFact(breakContact), `月柱与日柱同为${day.pillar}`),
    ...strain,
    combination && seat && candidate('spouse_combine_with_star', relationFact(combination), branchFact(day)),
    combination && candidate('spouse_combine_branch', relationFact(combination)),
    partial && seat && candidate('spouse_partial_with_star', relationFact(partial), branchFact(day)),
    stem && candidate('spouse_combine_stem', relationFact(stem)),
    seat && candidate('spouse_day_star', branchFact(day)),
    branchCandidate('spouse_seat', day),
  ];
}

function matchOtherTopics(pillars, { year, month, hour }, relations, wealth) {
  const familyClash = relations.find(relation => relation.type === '地支六冲' &&
    relation.pillars.includes(year.name) && relation.pillars.includes(month.name));
  const peers = pillars.filter(exposedPeer);
  const peerContact = peers.some(pillar => pillar.key === 'year' || pillar.key === 'month');
  const wealthAlreadyCoversPeers = peerWealthRules.has(wealth?.ruleId);
  const independentPeers = peers.length >= 2 && peerContact && !wealthAlreadyCoversPeers;
  const monthStemGroup = tenGodGroup(month.stemTenGod);

  const hourPartners = new Map();
  for (const relation of contactsOf(relations, hour.name)) {
    if (!Object.hasOwn(strainRules, relation.type)) continue;
    const partner = relation.pillars.find(name => name !== hour.name);
    if (partner && !hourPartners.has(partner)) hourPartners.set(partner, relation);
  }

  return [
    makeTopic('parents', [familyClash && candidate('family_clash', relationFact(familyClash)), branchCandidate('family_year', year)]),
    makeTopic('friends', [independentPeers && candidate('friends_peer', ...peers.map(stemFact)),
      !(wealthAlreadyCoversPeers && monthStemGroup === 'peer') && candidate(`friends_month_${monthStemGroup}`, stemFact(month)),
      branchCandidate('friends_month', month)]),
    makeTopic('children', [hourPartners.size >= 2 && candidate('children_multiple_contacts', ...[...hourPartners.values()].map(relationFact)),
      branchCandidate('children_hour', hour)]),
  ];
}

function makeTopic(key, candidates) {
  // Try the next actual match when a higher-priority rule has no consumer copy.
  const match = candidates.find(item => item?.basis?.length && Object.hasOwn(productNatalTopicCopy, item.ruleId));
  return match && { key, title: topicTitles[key], ...productNatalTopicCopy[match.ruleId], ...match };
}

export function buildProductNatalTopics(workspace) {
  const birthTime = workspace?.input?.birthTime ?? workspace?.input?.time;
  if (!String(birthTime ?? '').trim()) return [];
  const pillars = workspace.baseBaziViewModel?.pillars || [];
  const positions = Object.fromEntries(pillars.map(pillar => [pillar.key, pillar]));
  const { month, day } = positions;
  if (['year', 'month', 'day', 'hour'].some(key => tenGodGroup(positions[key]?.branchMainTenGod) === 'unknown')) return [];

  const order = new Map(pillars.map((pillar, index) => [pillar.name, index]));
  const relations = (workspace.chart?.relations || []).filter(relation => relation.pillars?.length === 2 &&
    relation.pillars.every(name => order.has(name)) && new Set(relation.pillars).size === 2 && relation.ganzhi?.length === 2)
    .sort((a, b) => order.get(a.pillars[0]) - order.get(b.pillars[0]) || order.get(a.pillars[1]) - order.get(b.pillars[1]));
  const images = workspace.natalImageReport?.mergedComposition?.images || [];
  const findings = new Map(images.filter(image => supportedStatuses.has(image.status)).map(image => [image.ruleId, image]));
  const career = makeTopic('career', matchCareer(pillars, month, findings));
  const wealth = makeTopic('wealth', matchWealth(pillars, month, day, relations, findings));
  const spouse = makeTopic('spouse', matchSpouse(day, month, pillars, relations,
    workspace.natalImageReport?.featureVector?.meta?.gender));
  return [career, wealth, spouse, ...matchOtherTopics(pillars, positions, relations, wealth)].filter(Boolean);
}
