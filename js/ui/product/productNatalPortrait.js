import { natalPortraitCopy } from './productNatalPortraitCopy.js';

const { roles, stems } = natalPortraitCopy;

const closeContact = {
  地支六冲: '越在意一段关系，越容易被对方忽然改变的节奏牵动。',
  地支六害: '容易在意熟人话里没明说的那层意思。有些不舒服，当下会收在心里。',
  地支六破: '对熟人是否把小承诺放在心上比较敏感，反复改口比偶尔变动更影响心情。',
  地支自刑: '熟悉关系里的小分歧，容易在事后又想起来。越亲近，越在意那点分寸。',
  地支相刑: '越是把关系看得重，越容易在某些分寸上坚持自己的看法。',
  地支六合: '对熟悉、默契比较有亲近感，信任常随着相处的时间慢慢加深。',
};

const stemFact = pillar => pillar.name[0] + '干' + pillar.stem + '为' + pillar.stemTenGod;
const branchFact = pillar => pillar.name[0] + '支' + pillar.branch + '本气为' + pillar.branchMainTenGod;

function contactFact(relation) {
  return relation.pillars.map((name, index) => name[0] + '支' + relation.ganzhi[index][1]).join('与') + '见' + relation.type;
}

function matchCoreTraits(pillars, month, day) {
  const role = month.branchMainTenGod;
  const monthFact = branchFact(month);
  const resources = pillars.filter(pillar => pillar.stemTenGod === '正印');
  if (role === '比肩' && month.pillar === day.pillar && resources.length >= 2) {
    const basis = ['月柱、日柱同为' + day.pillar, ...resources.slice(0, 2).map(stemFact)];
    return {
      headline: '慢热、有分寸，心里很有主见',
      interior: '你愿意听别人的意见，心里还会自己过一遍。真正能说服你的，往往是道理讲得通。想清楚以后，也不容易被旁人的着急带着走。',
      emotion: '喜欢的事容易让你安静地投入很久。心里不舒服时，当下多半不说，过后还容易回想细节。',
      contact: { type: '地支六破', text: '亲近的人把说好的事一改再改，有时比忙一阵更耗神。' },
      basis,
      rhythmBasis: basis,
      check: '事情暂时放下以后，你是不是还容易想着那个没理顺的细节？',
    };
  }
  if (role === '比肩' && month.stemTenGod === '七杀') {
    const basis = [monthFact, stemFact(month)];
    return {
      headline: '有自己的判断，也带一点急劲',
      interior: '你喜欢把话说开，各自能管好一块。事情一直悬着，或自己还没开口就被人替你作主，容易让你失去耐心。',
      emotion: '事情一急，你反而容易集中起来。几头同时催的时候，语速也容易跟着变快。忙过了，那阵紧绷有时还没散。',
      contact: { type: '地支六破', text: '说好的事一直没个准信，比临时改一次安排更容易让你没耐心。' },
      basis,
      rhythmBasis: [stemFact(month)],
      check: '事情一急，你通常更快集中起来，还是会更想等一等、把话说开？',
    };
  }
  const hurting = pillars.find(pillar => pillar.stemTenGod === '伤官');
  if (role === '正官' && hurting) {
    return {
      headline: '重承诺，也有自己的判断',
      interior: '你会把答应过的事放在心上，认同的规矩也愿意认真守。你对说法前后对不对得上比较敏感，觉得不合理时，心里容易留着一个问号。',
      emotion: '责任讲清楚时比较安定。标准一改再改，或别人在你已经当真以后才说不算，容易让你觉得耗神。',
      basis: [monthFact, stemFact(hurting)],
      rhythmBasis: [monthFact, stemFact(hurting)],
      check: '你比较介意的是规则严，还是大家认可的规则中途换了说法？',
    };
  }
  const profile = roles[role];
  const dayStem = stems[day.stem];
  return {
    headline: profile.title,
    interior: profile.interior + dayStem.color,
    basis: [monthFact, '日干为' + day.stem],
    check: profile.check,
  };
}

function matchOutwardTraits(month, day) {
  const stem = stems[day.stem];
  const role = roles[month.stemTenGod];
  if (day.stem === '辛' && month.stemTenGod === '比肩') {
    return {
      text: '刚认识时话不多，熟了才愿意把真实想法说细。说话的语气、相处的分寸，你通常都留意得到。',
      basis: ['日干为辛', stemFact(month)],
    };
  }
  if (day.stem === '辛' && month.stemTenGod === '七杀') {
    return {
      text: '说话常先讲重点，态度也比较容易听出来。平时有分寸，事情一急，语气也容易变得更直接。',
      basis: ['日干为辛', stemFact(month)],
    };
  }
  return {
    text: role?.appearance || stem.appearance,
    basis: role ? [stemFact(month)] : ['日干为' + day.stem],
  };
}

function matchEmotionalTraits(profile, month, relations) {
  const visibleRole = roles[month.stemTenGod];
  const monthlyRole = roles[month.branchMainTenGod];
  const contacts = relations.filter(relation =>
    Object.hasOwn(closeContact, relation.type) && relation.pillars?.includes('日柱') &&
    relation.ganzhi?.length === 2 && relation.ganzhi.every(value => typeof value === 'string' && value.length === 2));
  const [firstContact] = contacts;
  // Specific portraits can name the relevant contact. Mixed contacts otherwise keep the main trait.
  const contact = profile.contact ? contacts.find(relation => relation.type === profile.contact.type)
    : contacts.every(relation => relation.type === firstContact?.type) ? firstContact : undefined;
  const emotionalAnchor = ['七杀', '伤官', '正印', '偏印', '正官'].includes(month.stemTenGod);
  const trend = profile.emotion || (emotionalAnchor ? visibleRole.emotion : monthlyRole.emotion);
  const evidence = profile.rhythmBasis || [emotionalAnchor ? stemFact(month) : branchFact(month)];
  return {
    text: trend + (contact ? profile.contact?.text || closeContact[contact.type] : ''),
    basis: contact ? [...evidence, contactFact(contact)] : evidence,
  };
}

export function buildProductNatalPortrait(workspace) {
  // Unknown birth time uses its own preview. The calculation fallback is not a confirmed hour.
  if (!String(workspace?.input?.birthTime ?? workspace?.input?.time ?? '').trim()) return null;
  const pillars = workspace.baseBaziViewModel?.pillars || [];
  const month = pillars.find(pillar => pillar.key === 'month');
  const day = pillars.find(pillar => pillar.key === 'day');
  if (!month?.branch || !roles[month.branchMainTenGod] || !stems[day?.stem]) return null;
  const core = matchCoreTraits(pillars, month, day);
  return {
    headline: core.headline,
    check: core.check,
    rows: [
      { key: 'temperament', label: '外在气质', ...matchOutwardTraits(month, day) },
      { key: 'personality', label: '内在性格', text: core.interior, basis: core.basis },
      { key: 'rhythm', label: '情绪与精力', ...matchEmotionalTraits(core, month, workspace.chart?.relations || []) },
    ],
  };
}
