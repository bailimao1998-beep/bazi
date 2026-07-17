import {
  natalProfessionalControlRules,
} from "./professionalControlRuleDatabase.js";

export const NATAL_PROFESSIONAL_PATTERN_RULE_VERSION =
  "natal-professional-pattern-rule-v1";

const professionalRuleSchool = [
  "blind_school",
  "project_structured_v2",
];

const professionalSourceRefs = {
  yangHostGuest: {
    sourceId:
      "yang_qingjuan_advanced",

    title:
      "杨清娟盲派八字高级班笔记",

    locator:
      "第六章 宾主理论及宫位，第44页起",

    principle:
      "年月宾位、日时主位及宫位观察框架",
  },

  yangWorkForms: {
    sourceId:
      "yang_qingjuan_advanced",

    title:
      "杨清娟盲派八字高级班笔记",

    locator:
      "第七章 八字制用的表现形式，第50—60页",

    principle:
      "制用、化用、生用、泄用、合用、墓用及复合结构",
  },

  cuiMethodOrder: {
    sourceId:
      "cui_wenju_notes_5000",

    title:
      "崔文举盲派八字笔记",

    locator:
      "看命顺序",

    principle:
      "区分财官归属，并观察体通过合、生、克等关系取得财官",
  },

  cuiOfficialResource: {
    sourceId:
      "cui_wenju_notes_5000",

    title:
      "崔文举盲派八字笔记",

    locator:
      "官印相生1",

    principle:
      "官生印、印生身及财坏印、食伤扰官等破坏条件",
  },

  cuiOutputWealth: {
    sourceId:
      "cui_wenju_notes_5000",

    title:
      "崔文举盲派八字笔记",

    locator:
      "发财命、老板命",

    principle:
      "食伤生财需结合日主承载、印星干扰和财富量判断",
  },

  cuiBalance: {
    sourceId:
      "cui_wenju_notes_5000",

    title:
      "崔文举盲派八字笔记",

    locator:
      "用忌神与通关",

    principle:
      "印多、比劫多、食伤多等结构需结合泄化、制约和通关判断",
  },
};

export const natalProfessionalPatternRules = [
  ...natalProfessionalControlRules,
  {
    id: "professional_resource_peer_dominance",
    semanticGroup: "resource_peer_dominance",
    title: "印比成势",
    role: "core",
    baseStatus: "confirmed",
    importance: "high",
    baseConfidence: "high",
    priority: 96,

    school:
      professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs
        .cuiBalance,
      professionalSourceRefs
        .yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "这盘的路数是先蓄后发：先把本事和判断攒足，再一步步换成现实位置。",

      conclusion:
        "关键不在再攒，而在出手——把攒下的本事变成拿得出手的成果。",
    },

    domains: [
      "self",
      "career",
      "parents",
      "siblings",
      "fortune",
    ],

    thresholds: {
      resourceMin: 1.4,
      peerMin: 1.4,
      confirmedResourceMin: 1.8,
      confirmedPeerMin: 1.8,
    },

    semantic: {
      formation:
        "日主偏强，印比两头都成了气候，这盘的重心落在承载与吸收上。",

      meaning:
        "命主立身靠两样：学得进，断得准。",

      manifestations: [
        "大事当前先弄明白再动手，不打无准备之仗。",
        "讲依据、重秩序，没谱的事不轻易下场。",
      ],

      strengths: [
        "学得进、扛得住，复杂东西到手里能理出头绪。",
      ],

      risks: [
        "印比太重又没出口时，准备一多，出手就慢。",
      ],

      boundary:
        "印比成势不是富贵定论，成色高低还看能不能做出功来。",
    },

    domainNarratives: {
      self: {
        overview:
          "印比是这盘的主轴，心里有杆秤，稳得住。",

        manifestation:
          "凡事看明白了才动，按自己的理路推进，依据不足不轻易拍板。",

        strength:
          "学习和判断是这盘最可靠的本钱。",

        caution:
          "标准抬得太高，事情就停在准备阶段。",
      },

      career: {
        overview:
          "事业吃专业饭，位置靠积累一步步垒起来。",

        manifestation:
          "求快钱不是这盘的路；分析、技术、管理这类讲真本事的环境最合适。",

        strength:
          "复杂知识啃得动，日子久了自成壁垒。",

        caution:
          "光攒本事不出活，职位兑现就慢。",
      },

      parents: {
        overview:
          "印星入主结构，家教和长辈的规矩在命主身上留了印子。",

        manifestation:
          "从家里得方法、得支持，同时也接了期待和规范。",

        strength:
          "早年打下的底子，是一辈子的本钱。",

        caution:
          "太守着旧经验和长辈尺度，自己就迈不开步。",
      },

      siblings: {
        overview:
          "比劫入主结构，同辈之间合作与竞争并存。",

        manifestation:
          "既能跟人共事，也免不了比较和各执一词。",

        strength:
          "团队里立得住，担得起责任。",

        caution:
          "权责不清时，谁也不让谁。",
      },

      fortune: {
        overview:
          "心安来自想明白、拿得准。",

        manifestation:
          "压力来了先自己消化，不急着往外倒。",

        strength:
          "靠学和想，能自己把秩序找回来。",

        caution:
          "光想不动，思虑就成了负担。",
      },
    },
  },

  {
    id: "professional_resource_output_imbalance",
    semanticGroup: "resource_output_imbalance",
    title: "印重泄秀受限",
    role: "tension",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 88,

    school:
      professionalRuleSchool,

    replacementPolicy:
      "authoritative_refinement",

    sourceRefs: [
      professionalSourceRefs
        .cuiBalance,
    ],

    masterNarrative: {
      lifePattern:
        "本事长在学和想上，成败却在出口——能不能把肚里的东西变成作品和交付。",

      conclusion:
        "少改一遍，早交一天；定下出活的节奏，比再多学一分管用。",
    },

    replacesRuleIds: [
      "resource_heavy_output_weak",
    ],

    domains: [
      "self",
      "career",
      "children",
      "fortune",
    ],

    thresholds: {
      resourceMin: 1.5,
      outputMax: 0.9,
      confirmedResourceMin: 2,
      confirmedOutputMax: 0.7,
    },

    semantic: {
      formation:
        "印重食伤轻，进的多、出的少，吸收压过了表达。",

      meaning:
        "不是没能力，是攒得快、亮得慢。",

      manifestations: [
        "想得透、备得足，出手偏慢。",
        "总要等自己觉得够好了，才肯拿出来见人。",
      ],

      strengths: [
        "想得深，东西能成体系。",
      ],

      risks: [
        "想得多、改得多，误了出手的时机。",
      ],

      boundary:
        "食伤在主位有根、或后续阶段扶起来，出口就开——不能断成一辈子不会表达。",
    },

    domainNarratives: {
      self: {
        overview:
          "进多出少的盘：想得深、说得慢，动手前要够笃定。",

        manifestation:
          "要紧的事反复打磨，不肯草率交货。",

        strength:
          "深学细究的活最对路。",

        caution:
          "求全过了头，准备就成了拖延。",
      },

      career: {
        overview:
          "本事先长在分析和积累上，亮成绩要靠自己练。",

        manifestation:
          "幕后的方案和技术是强项，当众表达和快节奏交付得补课。",

        strength:
          "知识底盘扎实，方法自成一套。",

        caution:
          "只进不出，成绩就配不上真实水平。",
      },

      children: {
        overview:
          "食伤出口偏弱，子女、作品这类成果要靠水磨功夫。",

        manifestation:
          "对孩子对作品都舍得投入、要求也高，见果子需要时间。",

        strength:
          "对成色有要求，肯长期打磨。",

        caution:
          "标准太高，自己和晚辈都吃紧。",
      },

      fortune: {
        overview:
          "情绪先在肚里过一遍，散得慢。",

        manifestation:
          "压力大时翻来覆去地想，不惯直说需求。",

        strength:
          "会反省，能自己理顺自己。",

        caution:
          "没有动的出口，思虑就淤在心里。",
      },
    },
  },

  {
    id: "professional_peer_wealth_pressure",
    semanticGroup: "peer_wealth_pressure",
    title: "比劫分财压力",
    role: "tension",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 86,

    school:
      professionalRuleSchool,

    replacementPolicy:
      "authoritative_refinement",

    sourceRefs: [
      professionalSourceRefs
        .cuiMethodOrder,
      professionalSourceRefs
        .yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "机会多从同辈和合作里来；成不成，看账算得清不清。",

      conclusion:
        "合作能放大机会，但账目、权责、退路要先讲断。",
    },

    replacesRuleIds: [
      "peer_wealth_competition",
    ],

    domains: [
      "wealth",
      "siblings",
      "friends",
      "self",
    ],

    thresholds: {
      peerMin: 1.2,
      wealthMin: 0.3,
      confirmedPeerMin: 1.6,
      weakWealthMax: 0.8,
    },

    semantic: {
      formation:
        "比劫成群而财星势单，一份财众人惦记，是比劫分财之象。",

      meaning:
        "得财不难在来路，难在守住、分明白。",

      manifestations: [
        "财路常经朋友和同辈的手。",
        "利益边界一含糊，钱就往外流。",
      ],

      strengths: [
        "借得上团队和圈子的力。",
      ],

      risks: [
        "分工和利益比例不清，就会多付出、少回收。",
      ],

      boundary:
        "官杀能管住比劫，或财星自身有根，分财之压便减。",
    },

    domainNarratives: {
      wealth: {
        overview:
          "财上机会与分夺同在，得财守财要一起打算。",

        manifestation:
          "财多经合伙与人脉而来，成本、分成要先小人后君子。",

        strength:
          "圈子就是财路的入口。",

        caution:
          "别因人情面子，省了合同和账本。",
      },

      siblings: {
        overview:
          "同辈之间，能共事，也会争利。",

        manifestation:
          "一起做事先把责任收益讲断，不然亲近的人也会翻脸。",

        strength:
          "能与旗鼓相当的人共事成事。",

        caution:
          "账不清，情分就保不住。",
      },

      friends: {
        overview:
          "朋友带来机会，往来必须账清。",

        manifestation:
          "圈子里消息和项目不断，搭进去的人情成本也不少。",

        strength:
          "社交面就是机会面。",

        caution:
          "借贷、担保、糊涂账，碰之前多想三分。",
      },

      self: {
        overview:
          "利益面前有主见，自己的判断轻易不让。",

        manifestation:
          "合作里既要公平，也不肯交出主导权。",

        strength:
          "护得住自己的利，担得起自己的责。",

        caution:
          "分利时认死自家标准，合作就僵。",
      },
    },
  },

  {
    id: "professional_output_wealth_work_chain",
    semanticGroup: "output_wealth_work_chain",
    title: "食伤生财做功候选",
    role: "core",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 92,

    school:
      professionalRuleSchool,

    replacementPolicy:
      "authoritative_refinement",

    sourceRefs: [
      professionalSourceRefs
        .cuiOutputWealth,
      professionalSourceRefs
        .yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "这盘的价值要靠手艺换钱：技能、作品、交付连成一条线，功才算做起来。",

      conclusion:
        "先建一条能反复出活的通道，别停在会与想。",
    },

    replacesRuleIds: [
      "output_wealth_chain",
    ],

    domains: [
      "career",
      "wealth",
      "children",
    ],

    thresholds: {
      outputMin: 0.5,
      wealthMin: 0.3,
      confirmedOutputMin: 0.9,
      confirmedWealthMin: 0.5,
    },

    semantic: {
      formation:
        "食伤与财都有落点；出口若稳、不被牵制，本事换钱的链条就能接通。",

      meaning:
        "凭手艺、凭作品、凭解决问题挣钱，是这盘的正路。",

      manifestations: [
        "收入立在看得见的成果上最稳。",
      ],

      strengths: [
        "本事能变现，技能连着财路。",
      ],

      risks: [
        "食伤弱了、被制了，财星再有落点也接不上。",
      ],

      boundary:
        "食伤财星同现只是候选，根气、主宾、受制都要复核。",
    },

    domainNarratives: {
      career: {
        overview:
          "事业里有一条本事换钱的做功候选。",

        manifestation:
          "靠技术、作品、方案立职业价值，最对路。",

        strength:
          "出活就长本事，出活就来钱。",

        caution:
          "只学不交、成果不能复制，链条就落不了地。",
      },

      wealth: {
        overview:
          "财从手艺和交付上来，不指望守着老本。",

        manifestation:
          "收入跟着出活的质量走，活好钱就稳。",

        strength:
          "有一条以能换利的明路。",

        caution:
          "输出一断，收入就跟着晃。",
      },

      children: {
        overview:
          "子女、作品，都是这盘的成果出口。",

        manifestation:
          "在作品和晚辈身上下的功夫，日后能见着果。",

        strength:
          "成果能滚大，能传下去。",

        caution:
          "别只起头，不收尾。",
      },
    },
  },

  {
    id: "professional_official_resource_work_chain",
    semanticGroup: "official_resource_work_chain",
    title: "官印承接做功候选",
    role: "support",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 90,

    school:
      professionalRuleSchool,

    replacementPolicy:
      "authoritative_refinement",

    sourceRefs: [
      professionalSourceRefs
        .cuiOfficialResource,
      professionalSourceRefs
        .yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "位置从规矩里来：担责任、考资质、进平台，官印一通，身份就稳。",

      conclusion:
        "在规则清楚、门槛明白的地方攒信用最合算；光有证书没有实绩，还是空。",
    },

    replacesRuleIds: [
      "official_resource_support",
    ],

    domains: [
      "career",
      "self",
      "parents",
    ],

    thresholds: {
      officerMin: 0.3,
      resourceMin: 0.5,
      confirmedOfficerMin: 0.7,
      confirmedResourceMin: 0.7,
    },

    semantic: {
      formation:
        "官杀印星都有落点；官有根、印能接，责任化能力的路就通。",

      meaning:
        "靠平台、靠资质、靠担事，挣一个社会位置。",

      manifestations: [
        "有规矩、有门槛、有责任的环境，最养这个盘。",
      ],

      strengths: [
        "压力到手里，能炼成本事和资历。",
      ],

      risks: [
        "官星太弱或藏而不显，位置要等平台和时机来推。",
      ],

      boundary:
        "官印同现只是候选；官根、印接、日主担不担得动，都要复核。",
    },

    domainNarratives: {
      career: {
        overview:
          "事业有一条靠规矩和资质立身的候选路。",

        manifestation:
          "专业门槛、资格认证、责任管理的环境最合适。",

        strength:
          "肯学肯担，位置就一级级上来。",

        caution:
          "官星弱而不透，升迁要靠平台推、靠时间熬。",
      },

      self: {
        overview:
          "碰上规矩和压力，先学会、再接住，是这盘的本能。",

        manifestation:
          "有要求先掌握方法，再按规范办。",

        strength:
          "压力进来，能力出去。",

        caution:
          "标准看得太重，自己给自己上枷。",
      },

      parents: {
        overview:
          "家里的规矩和长辈的路数，塑了命主对责任的理解。",

        manifestation:
          "早年的教养和规矩，是后来吃职业饭的底。",

        strength:
          "长辈的经验，接得住、用得上。",

        caution:
          "家里期待太高，压力就背成了习惯。",
      },
    },
  },

  {
    id: "professional_spouse_palace_tension_stack",
    semanticGroup: "spouse_palace_tension_stack",
    title: "夫妻宫多重关系牵动",
    role: "tension",
    baseStatus: "confirmed",
    importance: "high",
    baseConfidence: "high",
    priority: 94,

    school:
      professionalRuleSchool,

    replacementPolicy:
      "authoritative_refinement",

    sourceRefs: [
      professionalSourceRefs
        .yangHostGuest,
    ],

    masterNarrative: {
      lifePattern:
        "感情里的坎多是旧坎；翻篇要靠把话说透、把责任摆平。",

      conclusion:
        "感情不能靠猜；节奏、责任、真实需求，落到明处才算数。",
    },

    replacesRuleIds: [
      "spouse_palace_relation_tension",
    ],

    domains: [
      "spouse",
      "self",
    ],

    thresholds: {
      minimumTensionCount: 1,
    },

    semantic: {
      formation:
        "夫妻宫同时卷进刑冲害破，姻缘宫被实打实地牵动。",

      meaning:
        "相处里同一类问题爱回头。",

      manifestations: [
        "反复确认、心里较劲、节奏对不上，是常见的相。",
      ],

      strengths: [
        "磨合过后，反而更清楚自己要什么。",
      ],

      risks: [
        "话不说透，旧矛盾就一遍遍重演。",
      ],

      boundary:
        "宫被牵动不等于婚姻定局；配偶星状态、制化和后续引动还要一并复核。",
    },

    domainNarratives: {
      spouse: {
        overview:
          "夫妻宫被刑冲害破牵着，感情模式带着明显的重复相。",

        manifestation:
          "老要确认对方的心思；节奏、家务、说话方式，都能较上劲。",

        strength:
          "话说开、事摆平，边界立住关系就稳。",

        caution:
          "躲问题，或只守自己的尺度，坎还是那道坎。",
      },

      self: {
        overview:
          "感情的风吹草动，直接搅动心绪。",

        manifestation:
          "关系一不确定，就开始翻来覆去地想。",

        strength:
          "从感情里，能照见自己的真实需求。",

        caution:
          "别把关系的压力全闷在心里。",
      },
    },
  },

  {
    id: "professional_spouse_star_guest_position",
    semanticGroup: "spouse_star_guest_position",
    title: "配偶星落宾位",
    role: "conditional",
    baseStatus: "conditional",
    importance: "medium",
    baseConfidence: "medium",
    priority: 74,

    school:
      professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs
        .yangHostGuest,
      professionalSourceRefs
        .cuiMethodOrder,
    ],

    masterNarrative: {
      lifePattern:
        "姻缘多结在外面：圈子、条件、环境，都牵着这根线。",

      conclusion:
        "看感情要星、宫、现实三头对；单凭宾位不下断语。",
    },

    domains: [
      "spouse",
    ],

    thresholds: {},

    semantic: {
      formation:
        "配偶星落在年月宾位，跟外环境、家世、圈层连得紧。",

      meaning:
        "缘分的成色，多受外部条件牵动。",

      manifestations: [
        "对象多从工作、学业、圈子或介绍里来，异地也常见。",
      ],

      strengths: [
        "平台和圈子越宽，缘分的口子越大。",
      ],

      risks: [
        "距离、条件、家世，都可能拖慢关系的脚步。",
      ],

      boundary:
        "宾位只是位置，不直接等于异地婚或外地配偶。",
    },

    domainNarratives: {
      spouse: {
        overview:
          "配偶星在宾位，感情跟外环境和现实条件绑得紧。",

        manifestation:
          "关系要先过现实这道关，光凭感觉定不下来。",

        strength:
          "工作学习的场子，就是遇人的场子。",

        caution:
          "距离和家里的安排，都可能牵住关系的进度。",
      },

      movement: {
        overview:
          "姻缘跟挪动有缘：居住、圈层一换，感情线常跟着动。",

        manifestation:
          "换了环境，认识人的机会和关系状态都会动，异地的缘分也常见。",

        strength:
          "进新圈子，选择面就宽。",

        caution:
          "不能只凭宾位断异地。",
      },
    },
  },

  {
    id: "professional_output_anchor_in_host",
    semanticGroup: "output_anchor_in_host",
    title: "食伤落主位",
    role: "support",
    baseStatus: "confirmed",
    importance: "medium",
    baseConfidence: "high",
    priority: 78,

    school:
      professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs
        .yangHostGuest,
      professionalSourceRefs
        .yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "后劲在出口上：主位的食伤是留给命主的一扇门，越用越开。",

      conclusion:
        "把表达和完成度当考核重点，别一直停在准备里。",
    },

    domains: [
      "career",
      "children",
      "fortune",
    ],

    thresholds: {
      outputMin: 0.25,
    },

    semantic: {
      formation:
        "食神伤官在日时主位落了实，表达和成果的出口握在自己手里。",

      meaning:
        "出口落在主位，是自己手里的门；用起来就能放大。",

      manifestations: [
        "越到要出活、要担结果的时候，这个出口越顶用。",
      ],

      strengths: [
        "肯练就能出成果，底子在。",
      ],

      risks: [
        "出口偏弱，得主动养成出活的习惯。",
      ],

      boundary:
        "落主位只说明有门；成果高低，还看力量、根气和做功。",
    },

    domainNarratives: {
      career: {
        overview:
          "食伤守着主位，本事变成果的门没关。",

        manifestation:
          "项目、作品、技术实践，一路练一路显。",

        strength:
          "后期的成果，有得长。",

        caution:
          "别光备课，不开讲。",
      },

      children: {
        overview:
          "食伤落主位，子女和作品都有承接的位置。",

        manifestation:
          "在晚辈和成果上花的心思，要些时日才见回响。",

        strength:
          "具备持续培养和完成成果的能力。",

        caution:
          "果子熟得比心里预想的慢。",
      },

      fortune: {
        overview:
          "心思有处安放：动手做事，就是出口。",

        manifestation:
          "真去做，比闷头想更养精神。",

        strength:
          "做成一件事，心里就落一块石头。",

        caution:
          "门久不开，思虑照旧堆积。",
      },
    },
  },

  {
    id: "professional_wealth_officer_double_beauty",
    semanticGroup: "wealth_officer_double_beauty",
    title: "财官双美",
    role: "core",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 94,

    school: professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs.cuiMethodOrder,
      professionalSourceRefs.yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "这盘财官两样都立得住：既有拿得出手的进项，又有名分和位置托底，是求富贵双全的路数。",

      conclusion:
        "关键在担得起——身子稳、财官各归其位，富与贵才能一起落地，不必二选一。",
    },

    domains: [
      "self",
      "career",
      "wealth",
      "fortune",
    ],

    thresholds: {
      officerMin: 1,
      wealthMin: 1.2,
      confirmedOfficerMin: 1.4,
      confirmedWealthMin: 1.8,
    },

    semantic: {
      formation:
        "财星与官星都有根有力，日主又担得住，财生官、官护财，两头都成了气候。",

      meaning:
        "命主立身靠两条腿：一条是实打实的进项，一条是名分位置。",

      manifestations: [
        "做事既讲实利也讲体面，钱和位置都在盘算里。",
        "肯为长远的名分下本钱，不只盯眼前一笔进项。",
      ],

      strengths: [
        "财路与位置能互相抬，成色高时富贵并进。",
      ],

      risks: [
        "身子担不起时，财官反成负累；官杀混杂不清时，容易顾此失彼。",
      ],

      boundary:
        "财官双美看的是格局有此潜质，成色高低还要看日主能不能真担得起，不作富贵定论。",
    },

    domainNarratives: {
      self: {
        overview:
          "这盘性格里实利与体面并重，判断方式稳而周全，拿捏得住分寸。",

        manifestation:
          "凡事按轻重排布，做事节奏不慌不乱，该守的边界感也守得住。",

        strength:
          "既能算清利害，又懂进退名分，是难得的稳当。",

        caution:
          "两头都想要，担子太满时反而顾此失彼。",
      },

      career: {
        overview:
          "事业能走名利并进的路：既有进项，也有位置。",

        manifestation:
          "适合责权分明、既讲业绩又讲身份的环境，实务与名分一把抓。",

        strength:
          "财路与职位能互相托举，走得稳也走得远。",

        caution:
          "摊子铺太大、担子超过身量时，容易两头落空。",
      },

      wealth: {
        overview:
          "财与官相护，进项有名分托底，来得稳。",

        manifestation:
          "钱多走正途、和位置绑在一起，闷声大财与体面收入兼得。",

        strength:
          "财源正、有靠山，抗风险的底子厚。",

        caution:
          "贪大求全、财官一起扛时，也怕根气跟不上。",
      },

      fortune: {
        overview:
          "心气来自里外都立得住：有钱底，也有名分底。",

        manifestation:
          "遇事先掂量担不担得起，稳当行事，不逞一时之勇。",

        strength:
          "富贵潜质在，心里就有底气。",

        caution:
          "样样都想抓稳，压力一大反倒放不下。",
      },
    },
  },

  {
    id: "professional_kill_blade_authority",
    semanticGroup: "kill_blade_authority",
    title: "杀刃驾权",
    role: "core",
    baseStatus: "conditional",
    importance: "high",
    baseConfidence: "medium",
    priority: 92,

    school: professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs.yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "阳日主带刃又见七杀，这盘走的是以刚制刚、以魄力压场面的路数——刀在手，敢担事。",

      conclusion:
        "成器与否看杀刃能不能相济：制得住，是掌权担纲的材料；制不住，锋芒就伤自己。",
    },

    domains: [
      "self",
      "career",
      "siblings",
      "fortune",
    ],

    thresholds: {
      killMin: 0.9,
      bladePeerMin: 0.8,
      confirmedKillMin: 1.4,
    },

    semantic: {
      formation:
        "日主为阳干，坐刃或见刃有根，七杀又有力，杀来攻身、刃来抵挡，两股刚气对峙。",

      meaning:
        "命主行事带锋芒、有胆识，压得住场面，不是甘居人下的性子。",

      manifestations: [
        "遇硬不缩，越是压力大越来劲。",
        "做事雷厉、敢下狠手，讲究一言九鼎。",
      ],

      strengths: [
        "有魄力、扛得住重压，关键时刻拿得下硬仗。",
      ],

      risks: [
        "杀刃两刚无制时，脾气冲、易走极端，锋芒反噬自身。",
      ],

      boundary:
        "杀刃驾权说的是有掌权担纲的潜质，能不能成器要看有无制化调停，不作吉凶定论。",
    },

    domainNarratives: {
      self: {
        overview:
          "这盘性格刚直带锋，判断方式当机立断，边界感分明、不容侵越。",

        manifestation:
          "做事节奏快、下手果决，认准了就顶着压力往前推。",

        strength:
          "胆识与担当是这盘最硬的本钱，扛得起别人扛不住的担子。",

        caution:
          "锋芒太露、脾气太硬时，容易把路走窄、把人得罪。",
      },

      career: {
        overview:
          "事业吃的是魄力饭：压场面、拿硬仗的位置最合适。",

        manifestation:
          "军警、竞技、执法、开拓这类要担当、要杀伐决断的环境对路。",

        strength:
          "关键时刻顶得上、镇得住，是能扛纛的人。",

        caution:
          "没有约束和章法时，刚劲用过头就成了鲁莽。",
      },

      siblings: {
        overview:
          "同辈之间既是臂助也是较量，刃象带来竞争的锋芒。",

        manifestation:
          "合作时并肩能打硬仗，争起来也各不相让。",

        strength:
          "身边聚得起敢拼的人，成事时是助力。",

        caution:
          "分寸不清时，助力也会变成内耗。",
      },

      fortune: {
        overview:
          "心气刚，扛得住压，却也容易绷得太紧。",

        manifestation:
          "压力当前先硬顶，不轻易示弱。",

        strength:
          "越是难局越能提起精神，硬骨头顶得住。",

        caution:
          "一味硬扛不肯松，弦绷久了自己先累。",
      },
    },
  },

  {
    id: "professional_follow_pattern_candidate",
    semanticGroup: "follow_pattern_candidate",
    title: "从格候选",
    role: "conditional",
    baseStatus: "conditional",
    importance: "medium",
    baseConfidence: "low",
    priority: 74,

    school: professionalRuleSchool,

    sourceRefs: [
      professionalSourceRefs.cuiBalance,
      professionalSourceRefs.yangWorkForms,
    ],

    masterNarrative: {
      lifePattern:
        "日主极弱又无根无靠，印比帮不上身，全局倒向一方之势——这是弃命相从的路数，顺势者昌。",

      conclusion:
        "真从假从差在一线：印比确无接应，顺其旺势反成大器；一旦根气回补，又要按身弱担财另说。",
    },

    domains: [
      "self",
      "career",
      "movement",
      "fortune",
    ],

    thresholds: {
      selfSupportMax: 1,
      dominantMin: 2.6,
    },

    semantic: {
      formation:
        "日主孤弱、印比两项都轻到扶不起身，某一党（财、官杀或食伤）却旺到独占全局。",

      meaning:
        "命主不硬撑自我，而是顺着最旺的那股势走，借势成事。",

      manifestations: [
        "不与大势较劲，谁旺就靠谁、顺水推舟。",
        "识时务、会借力，善于把外部的势头化成自己的路。",
      ],

      strengths: [
        "顺势而为、借力打力，旺处能一路扶摇。",
      ],

      risks: [
        "从得不真时，最怕根气回补——一有帮身，顺势变逆势，反复难安。",
      ],

      boundary:
        "从格历来真假难分，此处只作候选口径；印比是否确无接应、旺势是否纯粹，须逐项核实后再定，不作定论。",
    },

    domainNarratives: {
      self: {
        overview:
          "这盘性格柔中带韧，判断方式重顺势审时，边界感随环境而调。",

        manifestation:
          "不硬争一时高下，做事节奏跟着大势走，借力使力。",

        strength:
          "识时务、会顺水行舟，是这盘立身的巧劲。",

        caution:
          "太随外势时，容易没了自己的主心骨。",
      },

      career: {
        overview:
          "事业靠借势：投身最旺的那一路，顺流而上最省力。",

        manifestation:
          "适合傍大平台、跟强势方向走，把外部势头化成自己的机会。",

        strength:
          "顺势时能借到别人借不到的力，走得快。",

        caution:
          "势一旦转向，没有自家根基就容易站不稳。",
      },

      movement: {
        overview:
          "从势之命多随环境流转，居住与出行常跟着大势走。",

        manifestation:
          "为顺旺势不惜异地谋事，生活节奏随外部环境起伏，居无长定也不觉难。",

        strength:
          "换环境、走异地反而顺，挪一挪往往柳暗花明。",

        caution:
          "环境一乱、旺势不纯时，漂泊感与不安也跟着来。",
      },

      fortune: {
        overview:
          "心气顺则安：顺着大势走，心里反倒踏实。",

        manifestation:
          "不逆大流较劲，借势时最舒展。",

        strength:
          "会认势、肯低头，柔处见韧。",

        caution:
          "势不明朗时，随波之感也最磨心。",
      },
    },
  },
];
