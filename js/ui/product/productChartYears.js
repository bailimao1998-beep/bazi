import { buildDomainAxisYearAnalysis } from '../../domain/timing/domainAxisTimingEngine.js';
import { buildRelationshipYearAnalysis, buildTransitActionGraph } from '../../domain/timing/relationshipTimingEngine.js';
import { productText } from './productContent.js';
import { e } from './productViewHelpers.js';

const scenes = {
  career: {
    year: {
      connection: '若你已经在替团队扛一部分工作，今年值得留意临时帮忙逐渐变成正式职责。变化最明显的地方，可能是同事开始直接找你确认这块工作。',
      tension: '若你正在接新任务，今年容易碰到原先说好的职责重新划分。最能对照的是，你手上做的事变了，可谁定优先级、谁来验收还得重谈。',
      mixed: '若你正在接新任务，今年有把职责做实的机会，分工却可能跟不上。一个具体表现是开始有人直接找你负责，但时间、人手仍被别的任务占着。',
    },
    luck: {
      connection: '这步运的事业主线，是把做得顺手的一段合作，逐渐变成你负责的一块业务。若前几年仍在多头搭手，往后更值得观察哪类事会反复交到你手里，慢慢成为别人找你的理由。',
      tension: '若这十年工作上反复遇到临时加项，变化会集中在职责边界。阶段上的转折，更可能是逐渐说清自己负责哪一段，谁给资源、谁对最后结果拍板。',
      mixed: '这步运里，合作有机会做深，职责也容易越接越多。若你从协助走向负责，值得对照的是人手和决定权有没有一并到位，这会影响这块工作能做多稳。',
    },
  },
  study: {
    year: {
      connection: '若正在准备一次考试或进修，今年值得看什么时候从自己摸索，转到按一套明确标准准备。找到能指出你哪里失分、哪里已经够用的人，进度就比较容易变得可见。',
      tension: '若已经定下考试或进修计划，今年容易在执行中重排节奏。最需留意的是报名或评估要求有没有改，原本投入很多时间的部分是否还值得继续。',
      mixed: '若已经定下考试或进修计划，今年容易遇到一个更明确的方向，同时需要改变原有学法。进展可看你是否开始按真实考核要求做练习，并逐项看到差距缩小。',
    },
    luck: {
      connection: '这十年的学习主线，偏向把零散投入积累成别人也看得出的能力。若有多次学习机会，值得看哪一项会形成长期练习，到最后能用成果检验。',
      tension: '若这十年学习常被别的事打断，真正的转折会在学习节奏上。反复换计划之后，更适合保住一项能长期练、有阶段检验的方向。',
      mixed: '这步运容易多次遇到学习机会，也容易因外部要求调整计划。若选定了方向，可以观察哪一项能在反复调整后留下稳定的练习和反馈。',
    },
  },
  wealth: {
    year: {
      connection: '若有一笔业务已谈到实质阶段，今年值得留意的是从口头有意向走到明确的收款约定。看它是否定下第一笔款的金额、时间和对应的交付。',
      tension: '若手头正有一笔业务在谈，今年容易卡在钱怎么结算这一步。谈妥的价格也可能因付款时间或额外成本重新打开，实际到款才能看出这笔业务做得成几分。',
      mixed: '若有一笔业务已经谈得来，今年更值得看的是它能不能变成实际回款。对方可能愿意继续谈，又在付款时间或追加成本上改口，第一笔款到账时才更能看出进展。',
    },
    luck: {
      connection: '这十年的财务主线，偏向把能做成的一次交易变成可重复的收入。若有持续往来的客户或渠道，值得看能否把交付和收款约定固定下来。',
      tension: '这十年若业务越做越多，财务上的分水岭可能在回款上。早期为了把单接下来而让出去的付款条件，后面容易变成反复占用手头资金的地方。',
      mixed: '这十年可能经常有单可谈，现金却未必跟着报价一起涨。值得核对哪些往来结算快、成本也清楚，哪些只把纸面收入做得好看。',
    },
  },
  relationship: {
    year: {
      connection: '若两个人的关系已经稳定，今年可留意是否有一件共同计划从聊天走到排日程。双方都开始为它留出时间，才更像是真的往前迈了一步。',
      tension: '若两人正谈共同的生活安排，今年容易在同一个问题上谈过又谈。可以核对每次争执是否都回到同一件事，比如双方愿意为共同计划腾出多少时间。',
      mixed: '若已有稳定交往，今年可能一边向彼此靠近，一边在现实安排上谈得吃力。计划可以开始做，什么时候落实、各自腾出多少时间仍要谈清。',
      changedBackground: '若两人正谈共同的生活安排，今年同一个问题可能再次被提起。先看旧安排是否仍适合现在的工作、住处和时间，再看双方愿不愿意另订一种相处方式。',
    },
    luck: {
      connection: '这步运值得关注一段关系能怎样融入日常。若从见面相处走到一起安排时间、照顾彼此的计划，感情的稳定性会更容易看出来。',
      tension: '这十年感情里更容易反复出现的是生活节奏和承诺怎么安排。若同一件事每次只能靠某一方让步，后面会需要重订双方都能执行的规则。',
      mixed: '这十年有把关系做深的空间，也容易在共同生活上遇到拉扯。相处真正的进展，可以看两个人能否把反复争论的事变成彼此都能履行的约定。',
    },
  },
  children: {
    year: {
      connection: '若你正在照顾孩子或带后辈，今年可留意什么时候能把原本要你跟着做的事交给对方。对方能独立做完一整段时，这份责任才算开始转移。',
      tension: '若正在照顾孩子或带后辈，今年容易有一项原本只需协助的事，到了要紧处又得你亲自接手。留意谁还要跟进、你得多留多少时间，这两处变化最容易对照。',
      mixed: '若正在照顾孩子或带后辈，今年有些安排可以推进，原本说好的分工却可能在要紧处重新来过。看一件原本只需你协助的事，最后是否变成你亲自接手。',
      mismatch: '若你正在照顾孩子或带后辈，今年更容易遇到双方对什么时候该出手的理解不同。你以为对方能自己完成，对方却可能还在等你确认下一步。',
    },
    luck: {
      connection: '若这十年持续在教养孩子或带后辈，主线是逐渐把一部分责任交给对方。变化可看他是否能独立处理原先需要你逐步确认的事。',
      tension: '若这十年持续承担教养或带人的责任，容易反复遇到该自己接手还是该放手的问题。那项总要回来替对方做的事，往往最需要重新定责任边界。',
      mixed: '若这十年在教养孩子或带后辈，可以试着让对方独立多做一段，也可能遇到需要回来补上的时候。阶段变化可看哪一块逐渐不用你在场也能做好。',
    },
  },
  family: {
    luck: {
      connection: '若家人已经在商量共同开支或居住，这十年有机会把靠口头互相帮忙的事，变成更持久的家庭安排。看有没有人愿意把自己要出的时间或费用固定下来。',
      tension: '若家人已经在商量共同开支或居住，这十年容易反复调整具体分工。分水岭可能在谁承担长期费用、谁实际处理日常事务，这两项能否谈得拢。',
      mixed: '若家人已在商量住处或共同开支，这十年容易先谈好大方向，落实时又要重议。比如大家都同意换一种居住安排，轮到谁出钱、谁持续照应时，才发现各有不同的打算。',
    },
  },
};
const reflections = {
  career: {
    year: '可留意两个任务撞期时由谁排先后。若接下来连排进度、定标准和收尾也交给你，这次调整可能会改变你在团队里的位置。',
    luck: '同一项工作做了多次，可以回看决定权有没有跟上责任。交期变化时由谁调人手，结果有争议时由谁拍板，这些能看出你实际承接到哪一步。',
  },
  study: {
    year: '可比较两次同类型的练习。若已经能指出自己哪一步容易出错、调整以后哪里有起色，这次改变就开始影响实际表现。换了课程或资料时也能用这个办法判断。',
    luck: '可回看每次学习结束留下了什么。若错题记录、作品或反馈能接到下一段练习，几次投入就有机会累积成一项稳定的能力。',
  },
  wealth: {
    year: '可把签字、验收和到账分开看。若首款被新的验收要求拖住，变化在回款流程。若款项照付却多了返工，这笔业务的压力更可能落在成本上。',
    luck: '手头忙的时候可回看一类相似的订单。若每次交完都需要继续垫款或催账，即使生意做多了，能支配的资金也可能更紧。',
  },
  relationship: {
    year: '可留意共同计划卡在什么地方。若两个人都主动腾出时间，安排比较容易往日常里走。若每次改动都由同一个人迁就，相处中的节奏差异可能还要再谈。',
    luck: '遇到谈过多次的事，可以回想双方最后靠什么把它维持下来。各自都能按约落实时，关系更有机会走稳。若反复由同一个人补位，协调压力容易回来。',
  },
  children: {
    year: '一次临时顶上，多是当下的补位。若接连几次都得你来收尾，可以看看后续的提醒、检查和时间安排是否也开始落到你身上。',
    handoff: '完成第一回以后，可以看看对方能否自己发现偏差、开口求助、重新排时间。这几步也能独立完成时，这份分工更容易维持。',
    mismatch: '可分清对方是还在等你点头，还是确实有一步需要练习。前一种情形把谁来决定讲清后可能就能继续，后一种更适合回到具体环节再教一次。',
    luck: '变化可以从哪一步已经能由对方自行决定看出来。原本需要逐项提醒的事，如果慢慢只在遇到特殊状况时才需要你帮忙，这份责任就有了可持续的交接。',
  },
  family: {
    luck: '可把一次性的支出和长期照应分开看。若接连几次都是同一个人跑手续、垫费用、盯后续，这步运里更值得回看的是日常责任如何慢慢集中到那个人身上。',
  },
};
const timingDomains = ['career', 'study', 'wealth', 'relationship', 'children'];
const concreteTypes = new Set([
  'branch_clash', 'branch_combine', 'branch_self_punish', 'branch_harm', 'branch_break', 'branch_punish',
  'stem_combine', 'stem_clash', 'stem_control', 'hidden_stem_revealed',
]);
const chainRanks = { complete: 3, node_palace: 2, star_palace: 2, stage_linked: 1 };
const pillarLabels = { year: '年', month: '月', day: '日', hour: '时' };
const placementTopics = { year: '家中已有的安排', month: '现有工作与分工', day: '日常相处和共同计划', hour: '手头计划的落实' };
const fallbackContacts = {
  branch_clash: ['相冲', '可核对变动是否只涉及时间先后，还是需要重新定下分工。'],
  branch_combine: ['六合', '可核对口头说好的配合，是否已经落实到双方都留出了时间。'],
  branch_break: ['相破', '可核对原先说好的安排，哪一步在实际做的时候又需要重新确认。'],
  branch_harm: ['相害', '可核对双方是否对同一项安排各有理解，直到执行时才发现差异。'],
  branch_punish: ['相刑', '可核对同一个分工细节是否几次都出现了相似的摩擦。'],
  branch_self_punish: ['自刑', '可核对事情本身有没有变化，还是遇到类似场景时又沿用了先前的处理方式。'],
  stem_combine: ['相合', '可核对两边的计划是否真能接到同一件事上，需不需要再确认各自承担哪一步。'],
  stem_clash: ['相冲', '可核对是两边目标不同，还是目标一致但排出的先后顺序不同。'],
};
const roleClues = {
  比肩: ['同辈间的协作', '若有一起做的事，可以看两边各自独立完成哪一段，哪一步需要共同决定。'],
  劫财: ['共同投入的分配', '若有一起投入时间或费用的事，可以看最早商定的分配和后来实际承担的部分是否一致。'],
  正印: ['学习中得到的支持', '可对照一次得到明确指点的经历，看看后来是哪一步能独立完成。'],
  偏印: ['资料与技能积累', '可对照收集的资料和真正用上的方法，看看哪些准备能在下一次派上用场。'],
  食神: ['熟练技能的产出', '若在练一项技能，可核对是否能把偶尔做成的成果变成能重复完成的做法。'],
  伤官: ['改进现成做法', '若试着改了一个流程，可核对少了哪一步返工，改动能不能接到下一次。'],
  正财: ['稳定的收支安排', '若有固定收支，可对照预算和实际进出，看看是哪项变动打乱了原先安排。'],
  偏财: ['额外收入和可用资源', '若已有额外收入来源，可把口头谈到的数和扣掉额外成本后的实际到手分开对照。'],
  正官: ['明确的职责和规则', '若已有固定职责，可对照分派时说的要求和最后验收的标准是否相同。'],
  七杀: ['任务的时限和标准', '若同时遇到几个有时限的任务，可核对什么最占时间，先把优先顺序说清后有没有改善。'],
};

function concreteEdges(analysis, layer) {
  return (analysis?.relevantEdges || []).filter(edge =>
    edge.sourceLayer === layer && edge.targetLayer === 'natal' && concreteTypes.has(edge.type));
}

function targetCount(edges) {
  // Count one hit per natal target even when the same pair both combines and breaks.
  return new Set(edges.map(edge => edge.target)).size;
}

function ageAtStage(workspace, fact, annual) {
  const birthYear = Number(String(workspace.chart?.input?.birthDate || workspace.input.birthDate || '').slice(0, 4));
  if (!birthYear) return null;
  if (annual) return fact.year - birthYear;
  const { startMonthIndex, endMonthIndexExclusive } = fact.luckSegments[0]?.cycle || {};
  if (!Number.isFinite(startMonthIndex) || !Number.isFinite(endMonthIndexExclusive)) return null;
  // The middle of the cycle represents its usual life stage better than its final year.
  const middleMonth = (startMonthIndex + endMonthIndexExclusive - 1) / 2;
  return Math.floor(middleMonth / 12) - birthYear;
}

function rankStages(workspace, fact, annual) {
  const features = workspace.natalImageReport?.featureVector;
  if (!features?.dayMaster?.stem || !features?.pillars) return [];
  const profile = {
    pillars: features.pillars,
    dayStem: features.dayMaster.stem,
    relationshipRoleProfile: features.relationshipRoleProfile,
  };
  const axes = features.domainWorkingAxes?.axes || {};
  const age = ageAtStage(workspace, fact, annual);
  const domains = Number.isFinite(age) && age < 16 ? age < 6 ? [] : ['study'] : timingDomains;
  const picks = domains.flatMap(domain => {
    const axis = axes[domain];
    if (!axis?.primary || axis.status === 'unresolved') return [];
    const analysis = domain === 'relationship' && profile.relationshipRoleProfile
      ? buildRelationshipYearAnalysis({ fact, ...profile })
      : buildDomainAxisYearAnalysis({ fact, axis, ...profile });
    const luckEdges = concreteEdges(analysis, 'luck');
    const yearEdges = annual ? concreteEdges(analysis, 'year') : [];
    const luckHits = targetCount(luckEdges);
    const yearHits = targetCount(yearEdges);
    const chainRank = chainRanks[analysis?.summary?.chainLevel] || 0;
    if (annual && (!chainRank || !yearHits || yearHits + luckHits < 2)) return [];
    if (!annual && luckHits < 2) return [];
    return [{ domain, chainRank, yearEdges, luckEdges, yearHits, luckHits }];
  }).sort((left, right) =>
    right.chainRank - left.chainRank ||
    right.yearHits - left.yearHits ||
    right.luckHits - left.luckHits);
  if (picks.length || annual || age < 16) return picks;

  // A decade may have a clear family direction even without a ranked family axis.
  // Require the selected luck to touch both visible parts of the natal year pillar.
  const edges = buildTransitActionGraph({ fact, ...profile }).edges;
  const familyEdges = edges.filter(edge => edge.targetPillar === 'year' &&
    ['natal.year.stem', 'natal.year.branch'].includes(edge.target));
  const luckEdges = concreteEdges({ relevantEdges: familyEdges }, 'luck');
  return targetCount(luckEdges) >= 2 ? [{ domain: 'family', luckEdges }] : [];
}

function fallbackStageCopy(workspace, fact, annual) {
  const features = workspace.natalImageReport?.featureVector;
  const { cycle, stemGod: luckStemGod, branchGod: luckBranchGod } = fact.luckSegments[0] || {};
  const { stem, stemGod, branch, branchGod } = annual ? fact : { ...cycle, stemGod: luckStemGod, branchGod: luckBranchGod };
  const age = ageAtStage(workspace, fact, annual);
  const period = annual ? '这一年' : '这一步运';
  const layer = annual ? '流年' : '大运';
  const edges = features?.pillars && features?.dayMaster?.stem
    ? buildTransitActionGraph({ fact, pillars: features.pillars, dayStem: features.dayMaster.stem }).edges
    : [];
  // Keep only contacts between the selected stage and a natal position. A lone contact can guide an observation.
  const contacts = edges.filter(edge => edge.sourceLayer === (annual ? 'year' : 'luck') &&
    edge.targetLayer === 'natal' && pillarLabels[edge.targetPillar]);
  const primaryContact = Object.keys(fallbackContacts)
    .map(type => contacts.find(edge => edge.type === type)).find(Boolean);
  const oldEnough = Number.isFinite(age) && age >= 18;
  const schoolAge = Number.isFinite(age) && age >= 6 && age < 18;
  if (primaryContact) {
    const { type, sourceValue, targetValue, targetPillar } = primaryContact;
    const [label, observation] = fallbackContacts[type];
    const side = type.startsWith('branch_') ? '支' : '干';
    const factLine = `${period}，${layer}${side}${sourceValue}与原局${pillarLabels[targetPillar]}${side}${targetValue}${label}。`;
    const context = schoolAge ? '若学习或日常里已经有需要和同伴配合的安排，' :
      oldEnough ? `从${placementTopics[targetPillar]}入手，` : '';
    return [factLine, context ? context + observation : ''];
  }
  const stemClue = roleClues[stemGod];
  const branchClue = roleClues[branchGod];
  if (stemClue && branchClue) {
    const sameAsDayStem = contacts.some(edge => edge.type === 'same_stem' && edge.targetPillar === 'day');
    const stemNote = sameAsDayStem ? `与日干同为${stem}，是${stemGod}` : `${stem}为${stemGod}`;
    const prefix = annual ? '流年' : '运';
    const factLine = `${period}，${prefix}干${stemNote}，${prefix}支${branch}的主气为${branchGod}。`;
    if (!oldEnough) return [factLine];
    const topics = [...new Set([stemClue[0], branchClue[0]])].join('、');
    return [factLine + `可以从${topics}来对照现实。`, stemClue[1]];
  }
  return [annual ? '这一年的盘面变化比较分散，暂时看不出特别突出的事。'
    : '这十年的盘面变化比较分散，暂时看不出一条贯穿的主线。'];
}

function stageCopy(workspace, fact, annual) {
  const [pick] = rankStages(workspace, fact, annual);
  if (!pick) return fallbackStageCopy(workspace, fact, annual);
  const { domain, yearEdges, luckEdges } = pick;
  const scene = scenes[domain];
  const stage = annual ? 'year' : 'luck';
  const reflection = reflections[domain][stage];
  if (annual && domain === 'children' && yearEdges.some(edge => edge.type === 'branch_harm' && edge.targetPillar === 'hour') &&
    !yearEdges.some(edge => edge.type === 'branch_clash' && edge.targetPillar === 'hour')) {
    return [scene.year.mismatch, reflections.children.mismatch];
  }
  if (annual && domain === 'relationship' && yearEdges.some(edge => edge.target === 'natal.day.branch' && edge.nature === 'tension') &&
    luckEdges.some(edge => edge.target === 'natal.day.branch' && edge.type === 'branch_clash')) {
    return [scene.year.changedBackground, reflection];
  }
  const leadingEdges = annual ? yearEdges : luckEdges;
  const tension = leadingEdges.some(edge => edge.nature === 'tension');
  const connection = leadingEdges.some(edge => edge.nature === 'connection');
  const conflictingLuck = annual && domain === 'wealth' && luckEdges.some(edge =>
    edge.type === 'branch_combine' && luckEdges.some(other => other.type === 'branch_break' && edge.target === other.target));
  const direction = tension ? (connection || conflictingLuck ? 'mixed' : 'tension') : 'connection';
  if (annual && domain === 'children' && direction === 'connection') {
    return [scene.year.connection, reflections.children.handoff];
  }
  return [scene[stage][direction], reflection];
}

function renderStageCopy(workspace, fact, annual, formatText) {
  const [copy, reflection] = stageCopy(workspace, fact, annual);
  return `<p class="p-chart-year-copy">${e(formatText(copy))}</p>
    ${reflection ? `<p class="p-chart-year-reflection">${e(formatText(reflection))}</p>` : ''}`;
}

export function renderProductChartYears(workspace, context, formatText = productText, renderReportAction = () => '') {
  if (!context.available || !context.luck) return `<p class="p-chart-range-note">${e(context.message)}</p>`;
  const { luck } = context;
  const year = Number(workspace.input.targetYear);
  const item = workspace.yearImageReport?.yearItem;
  const dates = luck.dateRangeLabel || luck.yearRange;
  const luckSegments = [{ cycle: luck, stemGod: luck.tenGod, branchGod: luck.branchTenGod }];
  // The report is already calculated for the month chosen in the top picker.
  const yearMatches = item?.year === year && item.currentLuckItem?.index === luck.index &&
    item.currentLuckItem?.ganZhi === luck.ganZhi;
  const yearFact = yearMatches && {
    year, ganZhi: item.ganZhi, stem: item.stem, branch: item.branch,
    stemGod: item.stemTenGod, branchGod: item.branchTenGod, luckSegments,
  };
  return `<section class="p-card p-chart-years" aria-labelledby="productChartTransit">
    <section class="p-chart-year-summary p-chart-luck-summary" data-chart-luck-summary>
      <p class="p-chart-year-meta"><strong>${e(luck.ganZhi)}大运</strong>${dates ? `<span>${e(dates)}</span>` : ''}</p>
      ${renderStageCopy(workspace, { luckSegments }, false, formatText)}
      ${renderReportAction('luck', `${luck.ganZhi}大运`)}
    </section>
    ${yearFact ? `<ul class="p-chart-year-summaries">
      <li class="p-chart-year-summary" data-chart-year-summary="${year}" aria-current="true">
        <p class="p-chart-year-meta"><strong>${year} 年</strong><span>${e(item.ganZhi)}</span></p>
        ${renderStageCopy(workspace, yearFact, true, formatText)}
        ${renderReportAction('year', `${year}年`)}
      </li>
    </ul>` : ''}
  </section>`;
}
