const groups = {
  比肩: 'peer', 劫财: 'peer', 正印: 'resource', 偏印: 'resource', 食神: 'output', 伤官: 'output',
  正财: 'wealth', 偏财: 'wealth', 正官: 'officer', 七杀: 'officer',
};

const recurringScenes = {
  peer: {
    text: '有搭档时，你可能先想把各自能决定的地方划清。遇到要自己拿主意的事，这能让你很快开始；两个人都做过这类事时，反倒容易对同一个做法各有标准。',
    reflection: '上一回搭手顺利时，你们是各管一块，还是先拿同一份样稿对齐了做法？',
  },
  resource: {
    text: '面对陌生任务时，手边有做过的样例或有人能解释缘由，你可能吸收得更快。若只能照着散落的指令做，知道每一步要干什么，也可能要等弄明白为什么才觉得稳。',
    reflection: '回想学得最快的一次，是听懂了一套方法，还是亲手照样例重做了一遍？',
  },
  output: {
    text: '想到新做法时，你可能更愿意先做个可试用的版本。实物能帮你发现问题，但别人接手前还得弄清，你改的是结果、步骤，还是两者都改了。',
    reflection: '你做过哪次小改动，后来接手的人不用问你也明白怎么继续？',
  },
  wealth: {
    text: '机会过来时，你可能会很快算出要花多少时间、能做到哪一步。若同时有几件事看上去都能做，回头看哪笔真的完成、哪笔只停在谈条件，更能分清当时的判断。',
    reflection: '回看一次同时有几个选项的经历，最后做成的那件事，有什么条件最早就说清楚了？',
  },
  officer: {
    text: '做自己的计划时，你可能会先想清楚做到哪一步才算完成。这个习惯能把长期任务拆小，但遇到本来只需试一次的事，也可能把准备定得比事情本身还重。',
    reflection: '回想一个后来放下的计划，是因为它不值得继续，还是因为一开始给自己定的完成标准太高？',
  },
};

const roleScenes = {
  peer: '更适合观察你怎样从并肩做事变成各自负责一块。两人本事相近时，同一部分是否需要两个人都点头，会影响往前走的速度。',
  resource: '可以从你如何接手复杂流程来核对。前人留下方法时，你可能更容易学会再改；交接只剩零散口头说明时，找齐资料也会占去不少时间。',
  output: '做出一份拿得出手的版本，可能比先讲完整方案更能让别人看见你的贡献。可回看某项改动是靠试用结果被采用，还是只在讨论里得到回应。',
  wealth: '你可能更容易从成本、交付和结果看工作有没有进展。同样是多接一块业务，能直接看到谁使用、谁验收的事项，通常更容易核对投入有没有换到回报。',
  officer: '在标准和责任清楚的项目里，更容易看出你能承接哪一段。若收到不同人的要求却没有人负责取舍，可以回看那段经历是不是把时间花在反复确认上。',
};

const roleQuestions = {
  peer: '回想一次两个人都能做的工作，分开负责哪些环节后，后面少了反复确认？',
  resource: '哪一次交接最容易上手，从前人的文档、演示和复盘里分别接到了什么？',
  output: '哪一项工作成果被采用时，确实凭动手做出的东西解决了一个原有问题？',
  wealth: '在接过的业务里，哪一项能早一点说清谁来用、谁来验收？它是不是更容易按原计划完成？',
  officer: '回想一次不同的人同时提要求，后来明确谁定标准以后，工作有没有少返工？',
};

const overviewAngles = {
  peer: '多人一起做事时，可以对照各管一块与共同决定这两种安排。前一种容易各自推进，后一种在做法有分歧时，先确定由谁定稿可能更重要。',
  resource: '做法需要传给别人时，可以看资料和经验能不能一起交接。一份步骤明白、也说明了容易出错在哪里的记录，常比仅有指令更能接住后来的人。',
  output: '如果类似的改动做过不止一次，可以分开看哪些还得由你在场处理，哪些已经能交给别人重复使用。两种成果能带来的回报和后续负担可能不同。',
  wealth: '谈下来的机会和结清后的回报值得分开看。同一项工作可以从验收、等待付款和后来追加的成本复盘，这三个环节容易改变它是否值得继续。',
  officer: '接到新的责任时，可以把要求和授权分开看。事情交给了你，出了偏差能不能自己改排顺序、能不能决定何时交付，往往是两种不同的经历。',
};

function positionsFor(pillars, group) {
  return Object.values(pillars).flatMap(pillar => {
    const prefix = pillar.name?.[0];
    if (!prefix) return [];
    const positions = [];
    if (groups[pillar.stemTenGod] === group) positions.push({ key: pillar.key, label: `${prefix}干${pillar.stem}为${pillar.stemTenGod}`, visible: true });
    if (groups[pillar.branchMainTenGod] === group) positions.push({ key: pillar.key, label: `${prefix}支${pillar.branch}主气为${pillar.branchMainTenGod}`, visible: false });
    return positions;
  });
}

export function buildProductNatalDetail(report) {
  const pillars = report.featureVector?.pillars;
  const month = pillars?.month;
  if (!month?.branch || !month?.branchMainTenGod) return { topics: {}, angles: [] };
  const topics = {};
  const angles = [];
  let selfGroup;
  const dominant = report.structureSynopsis?.tenGods?.dominantGroups || [];
  for (const group of dominant) {
    if (!recurringScenes[group]) continue;
    const positions = positionsFor(pillars, group);
    const [first] = positions;
    const second = first && positions.find(position => position.key !== first.key);
    if (!second) continue;
    const { text, reflection } = recurringScenes[group];
    topics.self = { text: `${text}${first.label}，${second.label}。`, reflection };
    selfGroup = group;
    angles.push({ key: group, text: overviewAngles[group] });
    break;
  }

  const monthGroup = groups[month.branchMainTenGod];
  const monthStemGroup = groups[month.stemTenGod];
  if (roleScenes[monthGroup] && monthStemGroup) {
    const basis = `月干${month.stem}为${month.stemTenGod}，月支${month.branch}主气为${month.branchMainTenGod}。`;
    topics.career = {
      text: `${roleScenes[monthGroup]}${basis}`,
      reflection: roleQuestions[monthGroup],
    };
    angles.push({ key: monthGroup, text: overviewAngles[monthGroup] });
  }

  const money = positionsFor(pillars, 'wealth');
  const visible = money.find(position => position.visible);
  const rooted = money.find(position => !position.visible);
  if (visible && rooted) {
    topics.wealth = {
      text: `谈条件和实际拿到手，可能是你处理收入的两个环节。能早点把款项、奖励或报销说清时，留意后面有没有明确凭什么验收、何时支付。${visible.label}，${rooted.label}。`,
      reflection: '回看一笔兑现顺利的钱，付款条件是第一次就定下来的，还是交付后才又谈了一轮？',
    };
  } else if (money.length >= 2) {
    const [first, second] = money;
    topics.wealth = {
      text: `有些机会的实际回报，可能要等工作完成、费用结清以后才看得出来。回头算账时，可把刚谈成的数和真正进账的数拆开看，尤其是中途有没有临时费用。${first.label}，${second.label}。`,
      reflection: '哪一次刚谈时条件普通，做完扣掉成本后，实际回报反而更好？',
    };
  }
  if (topics.wealth) angles.push({ key: 'wealth', text: overviewAngles.wealth });
  return { topics, angles, selfGroup };
}
