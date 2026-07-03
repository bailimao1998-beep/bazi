import { domainRules } from "./domainRuleDatabase.js";
import { buildDomainEvidence } from "./domainEvidenceEngine.js";

const domainCopy = {
  self: {
    title: "主见和理解系统较强，做事讲自己的节奏",
    judgement: "这个人有自己的理解系统，遇事喜欢先想清楚再行动，不太喜欢被别人安排得太死。",
    manifestation: "现实里容易表现为主见、边界感、学习吸收和自我判断，也会比较在意自己是否被尊重。",
    pressure: "压力点在于关系、人事或环境变化一多，状态容易被牵动，容易较快进入判断和调整模式。",
    low: "命主自身这一项不是最外放的主线，但日主、月令和五行底色仍会影响做事节奏与反应方式。",
  },
  parents: {
    title: "早年环境和家庭秩序有存在感",
    judgement: "早年环境和家庭秩序对这个人的底色有影响，家中规则、父母分工、成长资源或早期压力容易留下痕迹。",
    manifestation: "容易在现实里体现为重家庭规则、在意稳定来源，也会把早年经验带进后来的选择方式。",
    pressure: "压力点在于家庭责任和个人选择容易互相牵扯，现实里要看边界能不能分清。",
    low: "父母家庭不是原局最突出的主线，更多从年柱月柱看基础背景和早年环境。",
  },
  siblings: {
    title: "同辈关系带出竞争合作和资源边界",
    judgement: "同辈关系是这个盘里有存在感的一条线，兄弟姐妹、同龄人、合作伙伴容易带来竞争、分工和资源分配议题。",
    manifestation: "容易在朋友、同事、合伙关系里遇到分利、协作、边界和谁来主导的问题。",
    pressure: "压力点在于人情和利益混在一起时，容易出现消耗、比较或分配不均。",
    low: "兄弟同辈不是原局最突出的主线，更多作为同龄关系、合作分工和资源边界的辅助线索。",
  },
  spouse: {
    title: "感情里安全感和边界感较重要",
    judgement: "感情里安全感和边界感是重点，关系推进不只是情绪互动，也容易牵到沟通、责任和现实分配。",
    manifestation: "容易表现为在亲密关系中既重连接，也会在意对方是否尊重自己的节奏和边界。",
    pressure: "压力点在于关系里一旦牵涉现实责任，沟通节奏和边界感就会被放大。",
    low: "夫妻感情不是原局最重的外显主题，先以日支关系宫看基本相处模式。",
  },
  children: {
    title: "原局输出不算最外放，后天引动后成果感更明显",
    judgement: "子女和结果层不能直接断数量，原局更适合看后续作品、项目、表达和结果层。",
    manifestation: "这个方向要等食伤或时柱被现实阶段带动时，成果感才会更明显。",
    pressure: "压力点在于想法要持续落地，不能只停在计划或短期热度里。",
    low: "原局输出不算最外放，后天引动后成果感更明显。",
  },
  wealth: {
    title: "财星有迹，但更偏长期承载和现实责任",
    judgement: "钱财不是完全没有基础，但不太像纯流动快财，更适合看稳定资源、家庭承载、长期积累和岗位收益。",
    manifestation: "财务稳定度会受到现实责任、固定承载和资源承接影响。",
    pressure: "压力点在于财星有迹也要看能不能承住，不能只看钱财有没有出现。",
    low: "财帛财富这一项不是原局最突出的主线，更多要等现实阶段把财星或食伤带出来后才会明显。",
  },
  health: {
    title: "体质底子与脏腑取象",
    judgement: "健康看五行受伤的位置：受克、受冲、入墓的五行直接对应脏腑部位（木主肝胆筋目、火主心血、土主脾胃、金主肺与呼吸道皮肤、水主肾与泌尿），这是长期底子，岁运引动时才是应期。",
    manifestation: "受伤五行对应的部位容易在作息紊乱、压力累积或对应岁运引动时率先出现反应。",
    pressure: "压力点在于长期紧绷、作息不稳或引动流年叠加时，对应部位的体感反应会更明显。",
    low: "原局五行受伤不重时，健康以体质倾向和生活习惯作参考，重点部位待岁运引动后再看。",
  },
  movement: {
    title: "环境适应和信息流动感较明显",
    judgement: "这个人对环境、节奏和信息变化比较敏感，外部场景一变，状态和表现容易跟着调整。",
    manifestation: "它不一定代表强搬迁，而是说明环境变化会影响做事节奏。",
    pressure: "压力点在于外部环境一动，生活节奏、关系安排和工作状态也容易跟着调整。",
    low: "迁移环境不是原局最突出的主线，更多等现实计划或外部环境带动后才明显。",
  },
  friends: {
    title: "外部圈层带机会，也带人情牵连",
    judgement: "外部朋友和人脉资源容易带来机会，也容易带来牵连，合作、人情、资源边界是交友里要处理的重点。",
    manifestation: "容易在朋友圈、合作圈、资源交换里出现互相帮忙、互相消耗或边界不清的情况。",
    pressure: "压力点在于机会和牵连常常一起出现，人情成本和资源边界需要提前说清。",
    low: "交友人脉不是原局最突出的主线，外部圈层更多要看后天环境和现实阶段牵动。",
  },
  career: {
    title: "事业围绕规则、职责和能力输出展开",
    judgement: "事业上更容易围绕规则、岗位身份、职责压力、考核和技术输出展开，职业发展看规则承接和能力输出能否配合。",
    manifestation: "容易在岗位责任、专业能力、流程要求和成果交付之间找到事业落点。",
    pressure: "压力点在于规则压力和个人表达要能配合，否则容易在职责和自由度之间拉扯。",
    low: "官禄事业不是原局最突出的主线，事业落点更多要看后天行业和现实阶段承接。",
  },
  property: {
    title: "田宅资产看固定承载和家庭资源",
    judgement: "田宅资产这条线更适合看固定资产、居住环境、家庭资产和稳定承载力。",
    manifestation: "容易通过居住环境、家庭资源、长期积累或固定资产议题体现出来。",
    pressure: "压力点在于固定承载要看后天积累和家庭资源，不能只凭原局一处信号下结论。",
    low: "田宅资产取象证据不强，先看家庭背景、财星承接和土气稳定度。",
  },
  fortune: {
    title: "精神安全感和长期心态是重点",
    judgement: "福德精神不是单纯说享福，而是看这个人的精神安全感、长期心态、兴趣系统和内在消耗。",
    manifestation: "容易在学习兴趣、信念系统、享受能力、孤独感、内耗和舒适度上形成固定倾向。",
    pressure: "压力点在于内在消耗和安全感需求会反复出现，需要稳定系统来承接。",
    low: "福德精神不是原局最外显的主线，更多从印星、食伤和五行流通看长期心态。",
  },
};

const domainCoreKeywords = {
  self: ["性格底色", "主见", "脾气", "做事节奏", "边界感"],
  parents: ["早年环境", "家庭秩序", "父母分工", "成长资源", "责任感"],
  siblings: ["同辈关系", "竞争合作", "分工边界", "资源分配", "兄弟朋友"],
  spouse: ["安全感", "沟通方式", "亲密边界", "责任分配", "关系节奏"],
  children: ["输出能力", "作品成果", "长期规划", "后续落地", "结果意识"],
  wealth: ["收入方式", "资源调度", "承载力", "人情往来", "财务稳定"],
  health: ["体质倾向", "睡眠消化", "压力反应", "寒暖燥湿", "精力状态"],
  movement: ["环境变化", "出行迁动", "空间转换", "岗位切换", "生活节奏"],
  friends: ["朋友圈层", "人脉资源", "合作边界", "人情牵连", "资源交换"],
  career: ["岗位职责", "规则压力", "专业承接", "成果交付", "事业稳定"],
  property: ["居住环境", "固定资产", "家庭资源", "稳定承载", "长期积累"],
  fortune: ["精神安全感", "长期心态", "兴趣系统", "内在消耗", "放松能力"],
};

const domainCombinationPreference = {
  self: ["officer_visible_resource_support", "resource_visible_output_visible", "peer_heavy_wealth_weak", "element_bias_clear", "day_branch_clashed"],
  parents: ["earth_visible_wealth_resource_trace", "officer_visible_resource_support"],
  siblings: ["peer_heavy_wealth_weak", "peer_heavy_wealth_visible"],
  spouse: ["day_branch_clashed", "day_branch_combined", "day_branch_punished_harmed_broken"],
  children: ["resource_visible_output_visible", "output_visible_wealth_trace"],
  wealth: ["earth_visible_wealth_resource_trace", "output_visible_wealth_trace", "peer_heavy_wealth_weak", "peer_heavy_wealth_visible"],
  health: ["water_visible_cold_damp", "element_bias_clear", "day_branch_punished_harmed_broken", "day_branch_clashed"],
  movement: ["day_branch_clashed", "water_visible_cold_damp"],
  friends: ["peer_heavy_wealth_weak", "peer_heavy_wealth_visible", "day_branch_combined"],
  career: ["officer_visible_resource_support", "officer_visible_hurting_visible", "output_visible_wealth_trace", "resource_visible_output_visible"],
  property: ["earth_visible_wealth_resource_trace"],
  fortune: ["resource_visible_output_visible", "officer_visible_resource_support", "water_visible_cold_damp", "element_bias_clear"],
};

const domainFrontOverrides = {
  day_branch_clashed: {
    self: {
      title: "性格有主见，外部变化会牵动节奏",
      judgement: "这个人不是完全随环境走，性格里仍有主见和边界感，只是遇到关系、人事或外部变化时，做事节奏会更快被带动。",
      manifestation: "脾气上容易先判断再回应，现实里常从沟通、居住环境、工作节奏或生活安排里显出来。",
    },
    spouse: {
      title: "感情里安全感和边界感较重要",
      judgement: "感情里安全感和边界感是重点，关系推进不只是情绪互动，也容易牵涉沟通方式、现实责任和彼此节奏。",
      manifestation: "亲密关系里容易出现节奏拉扯、责任分配和边界确认的问题。",
    },
    health: {
      title: "压力和情绪容易转成体感反应",
      judgement: "关系、人事和环境变化一多，睡眠、紧绷感、消化或精神消耗就更容易被带出来。",
      manifestation: "体质层面更像长期压力反应，不是直接断疾病。",
    },
    movement: {
      title: "环境变化和空间转换容易应事",
      judgement: "搬动、出行、异地、岗位环境变化，往往比静态稳定更容易触发这个盘的状态。",
      manifestation: "外部环境一动，人的节奏、心态和现实安排也更容易跟着调整。",
    },
  },
  day_branch_combined: {
    spouse: {
      title: "关系推进容易带有牵连和现实责任",
      judgement: "亲密关系不只是情绪互动，也更容易带有绑定、合作、责任和现实分配。",
      manifestation: "感情里容易一边想靠近，一边又要处理彼此节奏和实际安排。",
    },
    friends: {
      title: "朋友合作带来机会，也容易带来牵连",
      judgement: "外部圈层容易形成互相帮忙和资源绑定，机会与人情往来常常一起出现。",
      manifestation: "合作、人情、资源边界，是交友里需要处理的重点。",
    },
    wealth: {
      title: "钱财容易和合作关系绑在一起",
      judgement: "财务方式不只是个人收入，也容易被合作、人情和现实责任牵动。",
      manifestation: "钱财进出常和项目、朋友、合作资源或关系承诺有关。",
    },
  },
  day_branch_punished_harmed_broken: {
    self: {
      title: "性格有边界，细碎压力容易耗神",
      judgement: "这个人性格里有自己的界线，脾气不一定外放，但细碎摩擦和被冒犯感容易慢慢累积。",
      manifestation: "现实里容易在沟通细节、日常压力和自我防御之间消耗精力。",
    },
    spouse: {
      title: "亲密关系里细节摩擦较有存在感",
      judgement: "感情不只是大起大落，很多时候是沟通细节、边界感和现实分配带来反复。",
      manifestation: "关系里的不舒服常从小事、节奏和未说清的责任里显出来。",
    },
    health: {
      title: "长期暗耗会影响体感和精神状态",
      judgement: "压力更容易变成慢性消耗，情绪、睡眠和紧绷感会比单一事件更有存在感。",
      manifestation: "体质取象偏向内耗、压力反应和生活节奏失衡。",
    },
  },
  peer_heavy_wealth_weak: {
    self: {
      title: "自我节奏明显，做事有自己的判断",
      judgement: "这个人自我意识比较明显，遇事通常会先按自己的判断推进，不太喜欢被别人安排太死。",
      manifestation: "容易表现为有主见、重边界，也比较在意自己是否被尊重。",
    },
    siblings: {
      title: "同辈竞争与资源边界较明显",
      judgement: "同辈关系是这个盘里比较重要的一条线，朋友、兄弟姐妹、同龄人、合作伙伴容易带来竞争、分工和资源分配问题。",
      manifestation: "合作时要把分工、收益和边界说清楚，否则容易消耗。",
    },
    friends: {
      title: "朋友合作带来机会，也容易带来牵连",
      judgement: "外部朋友和人脉资源容易带来机会，也容易带来牵连。",
      manifestation: "合作、人情、资源边界，是交友里需要处理的重点。",
    },
    wealth: {
      title: "钱财容易被合作、人情和资源分配牵动",
      judgement: "财不是完全没有机会，但不太适合只看有没有财，钱财更容易跟朋友、合作、项目和人情往来绑在一起。",
      manifestation: "钱进来以后也容易被分摊，或在合作、人情和项目周转里流动。",
    },
  },
  peer_heavy_wealth_visible: {
    siblings: {
      title: "同辈关系里有资源合作也有分配问题",
      judgement: "朋友、兄弟姐妹、同龄人和合作伙伴容易同时带来机会与分利问题。",
      manifestation: "合作有机会做出资源，但边界和收益分配要讲清楚。",
    },
    friends: {
      title: "人脉圈层能带资源，也会带人情成本",
      judgement: "外部圈层不是纯消耗，也有机会通过合作、人情和资源交换带来机会。",
      manifestation: "关键在于能不能把合作规则和分配方式定清楚。",
    },
    wealth: {
      title: "财富方式更看合作规则和资源调度",
      judgement: "钱财会受到合作规则和资源调度影响，有资源入口，也会带来分配压力。",
      manifestation: "适合看项目收益、规则边界和资源承接能力。",
    },
  },
  resource_visible_output_visible: {
    self: {
      title: "学习吸收和表达输出都有空间",
      judgement: "这个人既能靠资料、经验和系统训练积累，也有机会把学到的东西转成表达、作品或项目结果。",
      manifestation: "适合在学习、整理、表达和实际交付之间形成自己的节奏。",
    },
    children: {
      title: "有输出和成果意识，但需要持续落地",
      judgement: "子女和结果层更多体现为输出、作品、项目成果和长期规划。",
      manifestation: "这个方向更适合看作品、项目、表达成果和后续落地，不适合直接断子女数量。",
    },
    career: {
      title: "资质承接和能力输出都会影响事业路径",
      judgement: "事业不只看机会，也要看证书、平台、专业能力和实际交付能不能配合起来。",
      manifestation: "容易通过学习积累、专业训练、表达输出或项目成果形成事业落点。",
    },
    fortune: {
      title: "精神安全感来自学习、兴趣和稳定系统",
      judgement: "这个人需要一个能持续吸收、思考和表达的空间，内在才比较容易安定。",
      manifestation: "兴趣、资料、表达和作品感，会影响长期心态和放松能力。",
    },
  },
  output_visible_wealth_trace: {
    wealth: {
      title: "财富方式更看技能、项目和后天转化",
      judgement: "钱财更容易从技能、表达、项目、内容、交付成果或专业服务里转出来。",
      manifestation: "收入稳定度要看项目承接、合作分配和持续输出能力。",
    },
    career: {
      title: "事业路径重能力输出和成果交付",
      judgement: "职业发展更容易围绕技能、表达、项目和可见成果展开。",
      manifestation: "适合看专业服务、项目交付、内容表达或技术输出。",
    },
    children: {
      title: "结果层有作品和项目成果意识",
      judgement: "这个方向不只看子女，也看作品、项目、表达成果和长期规划。",
      manifestation: "想法更容易通过具体交付和持续输出变成结果。",
    },
  },
  officer_visible_resource_support: {
    self: {
      title: "主见和理解系统较强，做事讲自己的节奏",
      judgement: "这个人有自己的理解系统，遇事喜欢先想清楚再行动，责任和标准也会放进做事方式里。",
      manifestation: "现实里容易表现为主见、边界感、学习吸收和自我判断，规则压力来了反而会促使他找稳定承接。",
    },
    parents: {
      title: "家庭规则和成长秩序较有影响",
      judgement: "早年环境里规则、责任、长辈要求或资源保护感较容易留下底色。",
      manifestation: "家中秩序、父母分工和成长资源会参与塑造后来的选择方式。",
    },
    career: {
      title: "事业更看规则、职责和专业承接",
      judgement: "事业上更容易绕不开规则、职责、岗位身份和考核压力。",
      manifestation: "适合看专业能力、资质平台、规则承接和长期稳定性。",
    },
    fortune: {
      title: "精神安全感来自稳定规则和自我承接",
      judgement: "内在安定感和可依靠的系统有关，越有清楚规则和学习承接，心里越容易稳。",
      manifestation: "压力不全是坏事，能承接时会变成身份感和秩序感。",
    },
  },
  officer_visible_hurting_visible: {
    self: {
      title: "表达欲和规则压力容易同时出现",
      judgement: "这个人既有自己的表达和判断，也容易遇到规则、考核或责任的约束。",
      manifestation: "状态上会在想突破和要守规矩之间反复拉扯。",
    },
    spouse: {
      title: "关系里沟通方式和责任分配较关键",
      judgement: "感情里不只是情绪互动，也容易带出表达方式、规则感和现实责任。",
      manifestation: "说话方式、边界和谁来承担责任，会影响关系稳定度。",
    },
    career: {
      title: "事业路径重规则，也要看能力输出",
      judgement: "职业发展容易同时面对成果交付和制度要求，既要能做事，也要能承接规则。",
      manifestation: "适合在专业表达、技术输出和流程考核之间找到平衡。",
    },
  },
  earth_visible_wealth_resource_trace: {
    parents: {
      title: "家庭资源和稳定承接有存在感",
      judgement: "早年环境、家庭资源和稳定承接容易对这个人产生影响。",
      manifestation: "家中资产、居住环境、长辈支持或家庭责任会成为现实议题。",
    },
    property: {
      title: "固定资产和居住承载有观察点",
      judgement: "田宅资产这条线更适合看固定资产、居住环境、家庭资产和稳定承载力。",
      manifestation: "证据明显时说明有固定承载的观察点，证据弱时则要等现实阶段再带动。",
    },
    wealth: {
      title: "财星有迹，但更偏长期承载和现实责任",
      judgement: "钱财不是完全没有基础，但不太像纯流动快财，更适合看稳定资源、家庭承载、长期积累和岗位收益。",
      manifestation: "资产、居住、稳定项目和现实责任容易和财务方式连在一起。",
    },
  },
  water_visible_cold_damp: {
    health: {
      title: "体质层面偏向寒湿和压力体感",
      judgement: "体质取象更偏长期感受，不是直接断疾病。",
      manifestation: "睡眠、寒湿体感、精神敏感度和安全感需求会比较值得留意。",
    },
    movement: {
      title: "环境适应和信息流动感较明显",
      judgement: "这个人对环境、节奏和信息变化会比较敏感，外部变化容易带动状态。",
      manifestation: "通勤、异地、工作场景和生活节奏变化会影响表现。",
    },
    fortune: {
      title: "内在安定感容易受环境和情绪影响",
      judgement: "精神状态更看安全感、睡眠节奏和环境是否稳定。",
      manifestation: "当环境嘈杂或节奏不稳时，内耗感和敏感度更容易浮出来。",
    },
  },
  element_bias_clear: {
    self: {
      title: "性格和做事方式有固定倾向",
      judgement: "这个人的状态容易围绕某一类气象反复呈现，做事偏好和反应方式会比较有辨识度。",
      manifestation: "优点是风格清楚，压力点是容易卡在熟悉的模式里。",
    },
    health: {
      title: "体质层面更看长期偏性和压力反应",
      judgement: "体质层面更像长期倾向，不是直接断疾病。",
      manifestation: "睡眠、消化、压力反应、寒湿燥热和五行偏性会更容易形成固定体感。",
    },
    fortune: {
      title: "长期心态容易围绕固定模式反复",
      judgement: "精神安全感会受到自身偏好、生活节奏和压力承接方式影响。",
      manifestation: "内在消耗往往来自长期重复的思维和情绪模式。",
    },
  },
};

export function buildTwelveDomainPortrait({ chart, baseBaziViewModel, natalImageReport, featureVector, atomicFacts, domainEvidence } = {}) {
  const evidenceResult = domainEvidence ?? buildDomainEvidence({ chart, baseBaziViewModel, natalImageReport, featureVector, atomicFacts });
  const primaryCombinationUse = new Map();
  return domainRules.map((rule) => {
    const evidence = evidenceResult.domainEvidence[rule.key] ?? {
      score: 0,
      matchedSignals: [],
      matchedRules: [],
      matchedCombinations: [],
      confidence: "low",
    };
    const primaryCombination = pickPrimaryCombinationForDomain(rule.key, evidence, primaryCombinationUse);
    if (primaryCombination?.id) {
      primaryCombinationUse.set(primaryCombination.id, (primaryCombinationUse.get(primaryCombination.id) || 0) + 1);
    }
    return buildDomainPortrait(rule, evidence, primaryCombination);
  });
}

function buildDomainPortrait(rule, evidence, primaryCombination = null) {
  const copy = domainCopy[rule.key] ?? {};
  const combinations = evidence.matchedCombinations ?? [];
  const confidence = evidence.confidence ?? "low";
  const keywords = buildDomainKeywords(rule, combinations);
  const evidenceTexts = [
    evidence.primaryFact?.evidence,
    evidence.secondaryFacts?.flatMap((fact) => fact.evidence ?? []),
    evidence.tensionFact?.evidence,
    evidence.matchedSignals.map((signal) => signal.text || `${signal.source}：${signal.label}`),
  ].flat(Infinity).filter(Boolean).slice(0, 8);
  const condition = unique([
    evidence.primaryFact ? `主证：${evidence.primaryFact.label}` : "",
    ...(evidence.secondaryFacts ?? []).map((fact) => `辅证：${fact.label}`),
    evidence.tensionFact ? `压力：${evidence.tensionFact.label}` : "",
    ...evidence.matchedRules,
    ...combinations.map((item) => item.evidenceText),
    confidence === "low" ? rule.weakEvidenceText : "",
  ]).slice(0, 8);
  const counterEvidence = unique([
    evidence.counterFact ? evidence.counterFact.meaning : "",
    ...combinations.map((item) => item.pressure),
    confidence === "low" ? "这一项在原局不是主线，现实阶段不带动时表现会收敛。" : "",
    "若现实经历与命盘取象不贴合，优先回到柱位、十神强弱和现实阶段复核。",
  ]).slice(0, 6);
  const frontText = composeDomainNarrative({
    domain: rule,
    primaryFact: evidence.primaryFact,
    secondaryFacts: evidence.secondaryFacts,
    tensionFact: evidence.tensionFact,
    counterFact: evidence.counterFact,
    featureVector: evidence.featureVector,
    fallback: buildDomainFrontText(rule.key, evidence, rule, primaryCombination),
  });

  return {
    key: rule.key,
    label: rule.label,
    title: frontText.title || buildDomainHumanTitle(rule.key, evidence, primaryCombination),
    judgement: frontText.judgement,
    manifestation: frontText.manifestation,
    pressure: frontText.pressure,
    keywords: unique([...(frontText.keywords ?? []), ...keywords]).slice(0, 5),
    tags: keywords,
    evidence: evidenceTexts.length ? evidenceTexts : [rule.defaultJudgement],
    primaryFact: evidence.primaryFact ?? null,
    secondaryFacts: evidence.secondaryFacts ?? [],
    tensionFact: evidence.tensionFact ?? null,
    counterFact: evidence.counterFact ?? null,
    matchedFactIds: evidence.matchedFactIds ?? [],
    matchedCombinations: combinations.map((item) => ({
      id: item.id,
      label: item.label,
      judgement: item.judgement,
      manifestation: item.manifestation,
      pressure: item.pressure,
      evidenceText: item.evidenceText,
      keywords: item.keywords ?? [],
    })),
    condition,
    bookExplanation: buildBookExplanation(rule),
    counterEvidence,
    confidence,
    score: evidence.score,
  };
}

function composeDomainNarrative({
  domain = {},
  primaryFact = null,
  secondaryFacts = [],
  tensionFact = null,
  fallback = {},
} = {}) {
  if (!primaryFact) return fallback;
  const key = domain.key;
  const fragments = narrativeFragments[key] ?? narrativeFragments.default;
  const primaryText = factPhrase(primaryFact, key);
  const secondaryText = secondaryFacts.map((fact) => factPhrase(fact, key)).filter(Boolean).slice(0, 2);
  const tensionText = tensionFact ? tensionPhrase(tensionFact, key) : fallback.pressure;
  const title = buildFactTitle(key, primaryFact, secondaryFacts, tensionFact, fallback.title);
  const judgement = limitSentences(`${primaryText}${secondaryText[0] ? `，同时${secondaryText[0]}` : ""}。`, 2);
  const manifestation = limitSentences((fragments.manifestation || "现实里会落到对应领域的选择、节奏和承接方式上。")
    .replace("{primary}", primaryFact.meaning)
    .replace("{secondary}", secondaryText[0] || primaryFact.label), 2);
  const pressure = limitSentences(tensionText || fallback.pressure || "压力点要回到主证和反证之间复核。", 1);
  return {
    title: cleanFrontText(title),
    judgement: cleanFrontText(judgement),
    manifestation: cleanFrontText(manifestation),
    pressure: cleanFrontText(pressure),
    keywords: unique([primaryFact.tags, secondaryFacts.flatMap((fact) => fact.tags ?? []), tensionFact?.tags]).slice(0, 5),
  };
}

const narrativeFragments = {
  self: {
    manifestation: "现实里更容易表现为{primary}，并通过主见、边界、反应速度和自我判断显出来。",
  },
  wealth: {
    manifestation: "现实里更容易落在{primary}，收入方式、资源承接和钱财进出会受这条线影响。",
  },
  children: {
    manifestation: "现实里更容易落在{primary}，作品、项目、表达成果和后续规划要看这条线能否承接。",
  },
  movement: {
    manifestation: "现实里更容易落在{primary}，环境、节奏和空间变化会影响状态。",
  },
  career: {
    manifestation: "现实里更容易落在{primary}，岗位、职责、专业承接和成果交付会被带出来。",
  },
  spouse: {
    manifestation: "现实里更容易落在{primary}，亲密关系中的沟通、边界和责任分配会更有存在感。",
  },
  default: {
    manifestation: "现实里更容易落在{primary}，并通过这个领域的选择和承接方式显出来。",
  },
};

function buildFactTitle(domainKey, primaryFact, secondaryFacts = [], tensionFact = null, fallback = "") {
  const main = titlePhrase(primaryFact, domainKey);
  const secondary = secondaryFacts[0] ? titlePhrase(secondaryFacts[0], domainKey) : "";
  const dayMasterFact = [primaryFact, ...secondaryFacts].find((fact) => fact?.id === "day_master_profile");
  if (domainKey === "self" && /resource|officer|day_master/.test(primaryFact.id)) {
    const prefix = dayMasterFact?.label ? `${dayMasterFact.label}，` : "";
    return `${prefix}理解系统和自我节奏较有存在感`;
  }
  if (domainKey === "wealth" && /wealth_visible_year_month|earth_storage_bearing/.test(primaryFact.id)) return "财星有迹，偏长期承载和现实责任";
  if (domainKey === "children" && primaryFact.id === "output_weak") return "原局输出不算最外放，成果感靠后续承接";
  if (domainKey === "movement" && primaryFact.id === "water_wood_flow") return "环境适应和信息流动感较明显";
  if (tensionFact?.id === "day_branch_relation" && domainKey === "spouse") return "感情里安全感和边界感较重要";
  if (primaryFact.id === "day_branch_relation" && domainKey === "health") return "压力和关系牵动容易转成体感反应";
  if (primaryFact.id === "day_branch_relation" && domainKey === "movement") return "环境变化会牵动节奏和状态";
  if (primaryFact.id === "day_branch_relation" && domainKey === "spouse") return "感情里安全感和边界感较重要";
  return cleanFrontText(main && secondary && main !== secondary ? `${main}，${secondary}` : main || fallback);
}

function titlePhrase(fact = {}, domainKey = "") {
  if (!fact) return "";
  if (fact.id === "resource_visible_month_stem") {
    if (domainKey === "parents") return "家庭规则和学习承接较明显";
    if (domainKey === "career") return "专业承接和资质系统有存在感";
    if (domainKey === "fortune") return "精神安全感来自学习和稳定系统";
    return "理解吸收和系统意识较明显";
  }
  if (fact.id === "wealth_visible_year_month") {
    if (domainKey === "parents") return "早年资源和现实责任有存在感";
    if (domainKey === "property") return "家庭资产和固定承载有观察点";
    return "财星有迹，偏长期承载";
  }
  if (fact.id === "earth_storage_bearing") {
    if (domainKey === "wealth") return "钱财更看稳定资源和固定承载";
    if (domainKey === "parents") return "家庭承载和居住底色较明显";
    return "固定承载和居住资源有观察点";
  }
  if (fact.id === "peer_visible_hour_stem") {
    if (domainKey === "siblings") return "同辈分工和后续合作较明显";
    if (domainKey === "friends") return "朋友合作和圈层边界较明显";
    return "自我节奏和同辈关系较明显";
  }
  if (fact.id === "output_weak") return "原局输出不算最外放";
  if (fact.id === "officer_resource_chain") return "规则责任与资质承接较明显";
  if (fact.id === "output_wealth_chain") return "技能项目与财务转化相连";
  if (fact.id === "peer_wealth_tension") return domainKey === "wealth" ? "钱财受合作分配牵动" : "同辈合作与资源边界较明显";
  if (fact.id === "day_branch_relation") return "关系与现实节奏容易互相牵动";
  if (fact.id === "element_bias") return "长期状态带有固定偏性";
  return fact.label;
}

function factPhrase(fact = {}, domainKey = "") {
  if (!fact) return "";
  if (domainKey === "self" && fact.id === "day_master_profile") return `这个人以${fact.meaning}为底色`;
  if (domainKey === "self" && /resource|officer/.test(fact.id)) return "这个人有自己的理解系统，遇事会先形成判断，再看规则和责任怎么承接";
  if (domainKey === "wealth" && /wealth_visible_year_month|earth_storage_bearing/.test(fact.id)) return "钱财不只看流动收入，更偏长期资源、家庭承载和现实责任";
  if (domainKey === "wealth" && fact.id === "output_wealth_chain") return "钱财更容易从技能、项目、表达和交付成果里转出来";
  if (domainKey === "children" && fact.id === "output_weak") return "子女结果层不是原局最外放的主线";
  if (domainKey === "movement" && fact.id === "water_wood_flow") return "环境适应、信息流动和节奏变化较有存在感";
  return `这个领域以${fact.meaning}为主`;
}

function tensionPhrase(fact = {}, domainKey = "") {
  if (fact.id === "day_branch_relation") {
    if (domainKey === "spouse") return "压力点在于关系宫被牵动时，沟通、边界和责任分配会被放大。";
    if (domainKey === "self") return "压力点在于关系或环境变化容易打乱原有节奏。";
    return "压力点在于关系、人事或环境变化会带动这个领域的轻重。";
  }
  if (fact.id === "peer_wealth_tension") return "压力点在于人情、合作和资源分配容易互相牵扯。";
  return fact.meaning ? `压力点在于${fact.meaning}。` : "";
}

function buildDomainHumanTitle(domainKey, evidence = {}, primaryCombination = null) {
  if (domainKey === "wealth" && hasFixedWealthBearing(evidence)) return domainCopy.wealth.title;
  if (domainKey === "children" && !hasOriginalOutputSignal(evidence)) return domainCopy.children.title;
  if (domainKey === "movement" && !hasStrongMovementSignal(evidence)) return domainCopy.movement.title;
  const override = findDomainFrontOverride(domainKey, evidence, primaryCombination);
  const copy = domainCopy[domainKey] ?? {};
  return cleanFrontText(override?.title || copy.title || "这一项要看后天引动后的表现");
}

function buildDomainKeywords(rule = {}, combinations = []) {
  return unique([
    ...(domainCoreKeywords[rule.key] ?? []),
    ...rule.positiveImages,
    ...rule.pressureImages,
    ...combinations.flatMap((item) => item.keywords ?? []),
  ]).slice(0, 5);
}

function buildDomainFrontText(domainKey, evidence = {}, rule = {}, primaryCombination = null) {
  const copy = domainCopy[domainKey] ?? {};
  const shouldUseDomainCopy =
    (domainKey === "wealth" && hasFixedWealthBearing(evidence))
    || (domainKey === "children" && !hasOriginalOutputSignal(evidence))
    || (domainKey === "movement" && !hasStrongMovementSignal(evidence));
  const override = shouldUseDomainCopy ? null : findDomainFrontOverride(domainKey, evidence, primaryCombination);
  const confidence = evidence.confidence ?? "low";
  const lowText = copy.low || rule.weakEvidenceText || "这一项不是原局最突出的主线，更多要等现实阶段带动后才会明显。";
  const judgement = confidence === "low"
    ? lowText
    : (override?.judgement || copy.judgement || rule.defaultJudgement || lowText);
  const manifestation = confidence === "low"
    ? "阶段环境和现实触发到位时，这个方面才更容易显出来。"
    : (override?.manifestation || copy.manifestation || rule.weakEvidenceText || "");
  const pressure = confidence === "low"
    ? (copy.pressure || "压力点在于这一项原局证据较轻，现实阶段不带动时表现会收敛。")
    : (override?.pressure || copy.pressure || compact(evidence.matchedCombinations?.map((item) => item.pressure))[0] || rule.pressureImages.join("、"));

  return {
    judgement: limitSentences(cleanFrontText(judgement), 2),
    manifestation: limitSentences(cleanFrontText(manifestation), 2),
    pressure: limitSentences(cleanFrontText(pressure), 1),
  };
}

function pickPrimaryCombinationForDomain(domainKey, evidence = {}, useCounts = new Map()) {
  const combinations = evidence.matchedCombinations ?? [];
  const preferred = domainCombinationPreference[domainKey] ?? [];
  const ranked = [...combinations].sort((a, b) => {
    const aIndex = preferred.indexOf(a.id);
    const bIndex = preferred.indexOf(b.id);
    const aScore = aIndex >= 0 ? 100 - aIndex : 0;
    const bScore = bIndex >= 0 ? 100 - bIndex : 0;
    return bScore - aScore;
  });
  return ranked.find((combination) => {
    const copy = domainFrontOverrides[combination.id]?.[domainKey];
    if (!copy) return false;
    return (useCounts.get(combination.id) || 0) < 2;
  }) || null;
}

function findDomainFrontOverride(domainKey, evidence = {}, primaryCombination = null) {
  const primary = primaryCombination || pickPrimaryCombinationForDomain(domainKey, evidence);
  return primary ? domainFrontOverrides[primary.id]?.[domainKey] || null : null;
}

function hasFixedWealthBearing(evidence = {}) {
  const text = signalText(evidence);
  return /正财|偏财|财星/.test(text) && /(年柱|月柱|丑|辰|未|戌|土|固定|承载|家庭|资产)/.test(text);
}

function hasOriginalOutputSignal(evidence = {}) {
  const text = signalText(evidence);
  return /食神|伤官/.test(text);
}

function hasStrongMovementSignal(evidence = {}) {
  const text = signalText(evidence);
  if (/驿马|迁移强|多处|多组|集中/.test(text)) return true;
  const clashCount = (text.match(/冲/g) || []).length;
  return clashCount >= 2;
}

function signalText(evidence = {}) {
  return compact((evidence.matchedSignals ?? []).map((signal) => compact([
    signal.type,
    signal.label,
    signal.value,
    signal.source,
    signal.text,
  ]).join(" "))).join(" ");
}

function buildBookExplanation(rule) {
  return `${rule.label}主要参考${unique([
    ...rule.primarySignals,
    ...rule.secondarySignals.slice(0, 4),
    ...rule.relatedPillars,
  ]).slice(0, 9).join("、")}。${rule.defaultJudgement}`;
}

function cleanFrontText(text = "") {
  return String(text)
    .replace(/现实中可观察/g, "容易体现为")
    .replace(/需观察/g, "可落到")
    .replace(/需要观察/g, "可落到")
    .replace(/需复核/g, "可回到证据层复核")
    .replace(/需要复核/g, "可回到证据层复核")
    .replace(/待查/g, "证据较轻")
    .replace(/不宜直接/g, "不能只凭单象")
    .replace(/先看/g, "重点落在")
    .replace(/再看/g, "并参考")
    .replace(/需要结合/g, "还要参考")
    .replace(/资料取象中/g, "证据层中")
    .replace(/成立条件/g, "落地条件")
    .replace(/反证方式/g, "收敛边界")
    .replace(/命中来源/g, "来源")
    .replace(/命中依据/g, "依据")
    .trim();
}

function limitSentences(text = "", max = 2) {
  const normalized = String(text).replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  const parts = normalized.match(/[^。！？!?]+[。！？!?]?/g) ?? [normalized];
  return parts.slice(0, max).join("").trim();
}

function joinText(...parts) {
  return parts
    .filter((part) => part !== undefined && part !== null && String(part).trim())
    .map((part) => String(part).trim())
    .join(" ");
}

function compact(items = []) {
  return (Array.isArray(items) ? items : [items])
    .flat()
    .filter((item) => item !== undefined && item !== null && String(item).trim())
    .map((item) => String(item).trim());
}

function unique(items = []) {
  return [...new Set(compact(items))];
}
