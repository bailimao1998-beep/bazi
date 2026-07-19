// 由 scripts/build-timing-rule-bundle.mjs 从 data/rules 生成，请勿手工修改。
export const TIMING_DECLARATIVE_RULES = [
  {
    "id": "relationship-officer-year",
    "topic": "relationship",
    "tag": "关系规则被看见",
    "title": "流年官杀作为关系观察点",
    "when": {
      "yearTenGod": "正官"
    },
    "confidence": "medium",
    "needVerify": [
      "关系主题不能只看单一十神，需要结合日支和互动证据。"
    ],
    "sourceFile": "data/rules/natal/relationship.json"
  },
  {
    "id": "relationship-peer-year",
    "topic": "relationship",
    "tag": "边界与同频议题",
    "title": "流年比劫作为关系观察点",
    "when": {
      "yearTenGod": "比肩"
    },
    "confidence": "low",
    "needVerify": [
      "比劫只提供互动风格观察点。"
    ],
    "sourceFile": "data/rules/natal/relationship.json"
  },
  {
    "id": "relationship_day_branch_trigger_001",
    "topic": "relationship",
    "tag": "relationship_day_branch_trigger",
    "title": "流年引动夫妻宫",
    "condition": {
      "all": [
        {
          "type": "relation",
          "source": "year",
          "target": "dayBranch",
          "relation": [
            "冲",
            "合",
            "刑",
            "穿",
            "害",
            "破",
            "同支",
            "伏吟"
          ]
        }
      ],
      "any": [
        {
          "type": "tenGod",
          "source": "year",
          "value": [
            "正财",
            "偏财",
            "正官",
            "七杀"
          ]
        },
        {
          "type": "relation",
          "source": "luck",
          "target": "dayBranch",
          "relation": [
            "冲",
            "合",
            "刑",
            "穿",
            "害",
            "破",
            "同支",
            "伏吟"
          ]
        }
      ]
    },
    "evidence": {
      "templates": [
        "流年{yearPillar}与日支{dayBranch}形成{relation}，日支作为夫妻宫被引动。",
        "当前规则命中关系宫位触发，需结合现实关系状态复核。"
      ]
    },
    "score": {
      "base": 40,
      "boost": [
        {
          "when": "targetIsDayBranch",
          "value": 20
        },
        {
          "when": "spouseStarTriggered",
          "value": 20
        },
        {
          "when": "luckAlsoTriggered",
          "value": 15
        }
      ],
      "reduce": [
        {
          "when": "onlyWeakEvidence",
          "value": -10
        }
      ]
    },
    "timing": {
      "type": "annual",
      "windows": [
        "year",
        "matchedMonths"
      ],
      "text": "全年观察关系互动，若流月再次触发日支，则该月更容易落地。"
    },
    "counterEvidence": [
      "若现实中没有对象、没有暧昧、没有合作绑定，则只作为关系主题被引动，不直接断感情事件。",
      "若只有流月触发而无大运流年承接，则降级为短期情绪或沟通波动。"
    ],
    "needVerify": [
      "现实中是否已有对象或暧昧对象",
      "是否存在异地、冷战、确定关系、分手或关系重谈",
      "流月是否再次触发日支"
    ],
    "confidence": "medium",
    "sourceFile": "data/rules/natal/relationship.json"
  },
  {
    "id": "relationship_spouse_star_trigger_001",
    "topic": "relationship",
    "tag": "relationship_spouse_star_trigger",
    "title": "配偶星被岁运引动",
    "condition": {
      "any": [
        {
          "type": "tenGod",
          "source": "year",
          "value": [
            "正财",
            "偏财",
            "正官",
            "七杀"
          ]
        },
        {
          "type": "tenGod",
          "source": "luck",
          "value": [
            "正财",
            "偏财",
            "正官",
            "七杀"
          ]
        }
      ]
    },
    "evidence": {
      "templates": [
        "岁运出现{tenGod}，关系星被看见，可作为关系主题的观察入口。",
        "配偶星只说明关系议题被触发，仍需结合日支与现实互动复核。"
      ]
    },
    "score": {
      "base": 35,
      "boost": [
        {
          "when": "spouseStarTriggered",
          "value": 20
        },
        {
          "when": "luckAlsoTriggered",
          "value": 10
        }
      ],
      "reduce": [
        {
          "when": "onlyWeakEvidence",
          "value": -10
        }
      ]
    },
    "timing": {
      "type": "annual",
      "windows": [
        "year"
      ],
      "text": "以流年为观察主轴，若大运同见关系星，则主题延续性更强。"
    },
    "counterEvidence": [
      "若没有现实对象、合作绑定或关系互动，则仅作为关系主题背景，不直接落到感情事件。",
      "若日支、流月和现实互动均无承接，需降级为人际或合作观察。"
    ],
    "needVerify": [
      "命主性别与配偶星取法是否匹配",
      "现实中是否已有关系对象或合作绑定",
      "日支、流月是否有进一步触发"
    ],
    "confidence": "medium",
    "sourceFile": "data/rules/natal/relationship.json"
  },
  {
    "id": "career-officer",
    "topic": "career",
    "tag": "角色责任上升",
    "title": "官杀引动事业角色",
    "when": {
      "yearTenGod": "正官"
    },
    "confidence": "medium",
    "needVerify": [
      "事业变化需要结合现实岗位、行业和个人选择验证。"
    ],
    "sourceFile": "data/rules/natal/career.json"
  },
  {
    "id": "career-month-push",
    "topic": "career-month",
    "tag": "推进期适合交付",
    "title": "流月推进期",
    "when": {
      "monthRole": "推进期"
    },
    "confidence": "medium",
    "needVerify": [
      "月份角色只描述节奏，不单独对应事件。"
    ],
    "sourceFile": "data/rules/natal/career.json"
  },
  {
    "id": "career_officer_pressure_001",
    "topic": "career",
    "tag": "career_officer_pressure",
    "title": "官杀触发事业身份与规则压力",
    "condition": {
      "any": [
        {
          "type": "tenGod",
          "source": "year",
          "value": [
            "正官",
            "七杀"
          ]
        },
        {
          "type": "tenGod",
          "source": "luck",
          "value": [
            "正官",
            "七杀"
          ]
        }
      ]
    },
    "evidence": {
      "templates": [
        "岁运出现{tenGod}，事业身份、岗位责任或规则压力被引动。",
        "官杀触发需结合现实岗位、制度要求、考核与外部约束复核。"
      ]
    },
    "score": {
      "base": 40,
      "boost": [
        {
          "when": "careerStarTriggered",
          "value": 25
        },
        {
          "when": "luckAlsoTriggered",
          "value": 10
        }
      ],
      "reduce": [
        {
          "when": "onlyWeakEvidence",
          "value": -10
        }
      ]
    },
    "timing": {
      "type": "annual",
      "windows": [
        "year"
      ],
      "text": "全年观察岗位职责、制度约束、考核节点与外部要求。"
    },
    "counterEvidence": [
      "若现实中没有岗位、项目、考试、考核或规则压力，则只作为身份责任主题背景。",
      "若只有单一官杀而无大运、月柱或现实任务承接，不直接断职业变化。"
    ],
    "needVerify": [
      "现实中是否有岗位调整、项目责任、考试考核或制度要求",
      "大运是否同时承接官杀或事业宫位",
      "流月是否出现具体交付、审批或考核节点"
    ],
    "confidence": "medium",
    "sourceFile": "data/rules/natal/career.json"
  },
  {
    "id": "career_output_delivery_001",
    "topic": "career",
    "tag": "career_output_delivery",
    "title": "食伤触发输出、项目与交付",
    "condition": {
      "any": [
        {
          "type": "tenGod",
          "source": "year",
          "value": [
            "食神",
            "伤官"
          ]
        },
        {
          "type": "tenGod",
          "source": "month",
          "value": [
            "食神",
            "伤官"
          ]
        }
      ]
    },
    "evidence": {
      "templates": [
        "岁运或流月出现{tenGod}，输出、表达、作品、项目交付主题被看见。",
        "食伤触发需结合实际项目、文书、作品、表达场景复核。"
      ]
    },
    "score": {
      "base": 35,
      "boost": [
        {
          "when": "outputStarTriggered",
          "value": 25
        }
      ],
      "reduce": [
        {
          "when": "onlyWeakEvidence",
          "value": -10
        }
      ]
    },
    "timing": {
      "type": "annual-monthly",
      "windows": [
        "year",
        "matchedMonths"
      ],
      "text": "流年看输出主题，流月再见食伤时更适合观察发表、交付、沟通与材料节点。"
    },
    "counterEvidence": [
      "若现实中没有项目、作品、文书、表达或交付场景，则不直接断事业成果。",
      "若食伤被看见但官杀规则压力不足，可能偏向学习表达或沟通任务。"
    ],
    "needVerify": [
      "是否有项目交付、作品发布、材料提交或表达沟通任务",
      "流月是否再次出现食伤或推进期",
      "是否存在制度、客户或上级要求承接输出"
    ],
    "confidence": "medium",
    "sourceFile": "data/rules/natal/career.json"
  },
  {
    "id": "wealth-earth-dominant",
    "topic": "wealth",
    "tag": "资源承载议题",
    "title": "土气突出时看资源承载",
    "when": {
      "dominantElement": "earth"
    },
    "confidence": "low",
    "needVerify": [
      "财富主题需要结合财星、日主承载和现实收支。"
    ],
    "sourceFile": "data/rules/natal/wealth.json"
  },
  {
    "id": "liunian-resource",
    "topic": "year",
    "tag": "学习与资源进入年度主线",
    "title": "流年印星观察",
    "when": {
      "yearTenGod": "正印"
    },
    "confidence": "medium",
    "needVerify": [
      "年度主线需要结合大运和具体月份复核。"
    ],
    "sourceFile": "data/rules/transit/liunian.json"
  },
  {
    "id": "liunian-output",
    "topic": "year",
    "tag": "表达与作品被推到前台",
    "title": "流年食伤观察",
    "when": {
      "yearTenGod": "食神"
    },
    "confidence": "medium",
    "needVerify": [
      "表达主题需结合现实任务和流月窗口。"
    ],
    "sourceFile": "data/rules/transit/liunian.json"
  },
  {
    "id": "liuyue-visible",
    "topic": "month",
    "tag": "显化期适合观察结果",
    "title": "流月显化期",
    "when": {
      "monthRole": "显化期"
    },
    "confidence": "medium",
    "needVerify": [
      "显化期只代表时间线角色。"
    ],
    "sourceFile": "data/rules/transit/liuyue.json"
  },
  {
    "id": "liuyue-closing",
    "topic": "month",
    "tag": "收束期适合复盘",
    "title": "流月收束期",
    "when": {
      "monthRole": "收束期"
    },
    "confidence": "medium",
    "needVerify": [
      "收束期需要结合年度主线理解。"
    ],
    "sourceFile": "data/rules/transit/liuyue.json"
  },
  {
    "id": "event-career",
    "condition": {
      "tags": [
        "career",
        "pressure"
      ]
    },
    "tags": [
      "career"
    ],
    "weight": 4,
    "explanation": "事业分数来自官杀、食伤、规则压力和工作环境触发。",
    "realityMapping": "现实中对应岗位职责、任务交付、流程审核、上级标准和项目调整。",
    "caution": "事业分数是观察优先级，不等同于结果。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-wealth",
    "condition": {
      "tags": [
        "wealth",
        "resource"
      ]
    },
    "tags": [
      "wealth"
    ],
    "weight": 4,
    "explanation": "财运分数来自财星、资源承接、合象绑定和现实收支触发。",
    "realityMapping": "现实中对应预算、付款、报价、客户资源、家庭开支和资源分配。",
    "caution": "财运分数需要结合现实收支和日主承载复核。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-relationship",
    "condition": {
      "tags": [
        "relationship"
      ]
    },
    "tags": [
      "relationship"
    ],
    "weight": 4,
    "explanation": "感情与合作分数来自日柱、合冲害、官杀财星和互动结构触发。",
    "realityMapping": "现实中对应亲密互动、合作边界、沟通摩擦、协商绑定和关系规则。",
    "caution": "关系分数只提示互动主题，不单独推导关系结果。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-study",
    "condition": {
      "tags": [
        "study",
        "support"
      ]
    },
    "tags": [
      "study"
    ],
    "weight": 3,
    "explanation": "学业分数来自印星、食伤、木火属性和文书学习触发。",
    "realityMapping": "现实中对应课程证书、资料整理、作品输出、考试准备和技能训练。",
    "caution": "学业分数需要结合实际投入和反馈验证。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-health",
    "condition": {
      "tags": [
        "health",
        "pressure"
      ]
    },
    "tags": [
      "health"
    ],
    "weight": 3,
    "explanation": "健康分数只作为状态复核，来自害刑穿、压力累积和作息体感触发。",
    "realityMapping": "现实中对应作息体感、情绪负荷、流程压力、休息修复和安全操作。",
    "caution": "结合受伤五行指出对应脏腑部位；此为命理取象，重症以医学检查为准。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-movement",
    "condition": {
      "tags": [
        "movement"
      ]
    },
    "tags": [
      "movement"
    ],
    "weight": 4,
    "explanation": "迁移分数来自冲、流动五行、驿马类移动象和地点变化触发。",
    "realityMapping": "现实中对应搬动、出行、通勤变化、岗位地点调整和计划改期。",
    "caution": "迁移分数只提示变动主题，需要结合实际安排继续观察。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "event-social",
    "condition": {
      "tags": [
        "social",
        "relationship"
      ]
    },
    "tags": [
      "social"
    ],
    "weight": 3,
    "explanation": "人际分数来自比劫、食伤、合害和团队互动触发。",
    "realityMapping": "现实中对应同事同辈、朋友互动、合作分工、沟通表达和边界调整。",
    "caution": "人际分数只提示互动密度，不直接推导好坏。",
    "sourceFile": "data/rules/transit/fortune-engine/event-tags.json"
  },
  {
    "id": "relation-high-clash",
    "condition": {
      "relationTypes": [
        "冲"
      ],
      "minimumHits": 1
    },
    "tags": [
      "high-trigger",
      "movement",
      "pressure"
    ],
    "weight": 5,
    "explanation": "冲命中原局或大运时，触发强度上升。",
    "realityMapping": "现实中优先复核迁动、变更、冲突、调整和时间表变化。",
    "caution": "强触发只代表观察优先级上升，不代表事件结果。",
    "sourceFile": "data/rules/transit/fortune-engine/clash-combo-penalty.json"
  },
  {
    "id": "relation-medium-combo",
    "condition": {
      "relationTypes": [
        "合"
      ],
      "minimumHits": 1
    },
    "tags": [
      "medium-trigger",
      "relationship",
      "wealth"
    ],
    "weight": 3,
    "explanation": "合命中原局或大运时，合作、牵连和资源绑定主题上升。",
    "realityMapping": "现实中优先复核签约、协作、共同项目、资源共用和关系黏连。",
    "caution": "合象需要看是否有承接条件，不直接推导结果。",
    "sourceFile": "data/rules/transit/fortune-engine/clash-combo-penalty.json"
  },
  {
    "id": "relation-risk-harm-penalty",
    "condition": {
      "relationTypes": [
        "害",
        "刑",
        "穿"
      ],
      "minimumHits": 1
    },
    "tags": [
      "risk-trigger",
      "health",
      "social"
    ],
    "weight": 4,
    "explanation": "害、刑、穿命中时，隐性摩擦、流程反复和状态复核优先级上升。",
    "realityMapping": "现实中优先复核配合不畅、细节返工、作息体感、流程合规和出行操作安全。",
    "caution": "风险标签只作为复核清单，需要结合现实反馈继续验证。",
    "sourceFile": "data/rules/transit/fortune-engine/clash-combo-penalty.json"
  },
  {
    "id": "same-pillar-boost",
    "condition": {
      "specialTypes": [
        "伏吟",
        "岁运并临"
      ]
    },
    "tags": [
      "high-trigger",
      "repeat-theme"
    ],
    "weight": 5,
    "explanation": "伏吟或岁运并临可作为旧题重现、主题反复和阶段节点的观察入口。",
    "realityMapping": "现实中优先复核旧项目、旧关系、重复任务、同类问题和阶段性节点。",
    "caution": "重复信号需要结合流月和现实反馈复核，不单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/clash-combo-penalty.json"
  },
  {
    "id": "branch-clash",
    "condition": {
      "type": "冲",
      "pairs": [
        [
          "子",
          "午"
        ],
        [
          "丑",
          "未"
        ],
        [
          "寅",
          "申"
        ],
        [
          "卯",
          "酉"
        ],
        [
          "辰",
          "戌"
        ],
        [
          "巳",
          "亥"
        ]
      ]
    },
    "tags": [
      "movement",
      "pressure",
      "relationship"
    ],
    "weight": 5,
    "explanation": "冲可作为变动、拉扯、迁动、重新安排和关系张力的观察入口。",
    "realityMapping": "现实中可观察搬动出行、岗位项目调整、沟通冲突、日程改动和环境变化。",
    "caution": "冲的轻重需要结合被冲柱位、大运背景和流月是否继续触发，不能单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/stem-branch-relations.json"
  },
  {
    "id": "branch-combo",
    "condition": {
      "type": "合",
      "pairs": [
        [
          "子",
          "丑"
        ],
        [
          "寅",
          "亥"
        ],
        [
          "卯",
          "戌"
        ],
        [
          "辰",
          "酉"
        ],
        [
          "巳",
          "申"
        ],
        [
          "午",
          "未"
        ]
      ]
    },
    "tags": [
      "relationship",
      "wealth",
      "social"
    ],
    "weight": 3,
    "explanation": "合可作为合作、绑定、牵连、协商和资源共用的观察入口。",
    "realityMapping": "现实中可观察签约协商、共同项目、资源责任绑定、关系黏连和合作承接。",
    "caution": "合不默认成化，需要看月令、透干、根气和整体力量，不能单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/stem-branch-relations.json"
  },
  {
    "id": "branch-harm",
    "condition": {
      "type": "害",
      "pairs": [
        [
          "子",
          "未"
        ],
        [
          "丑",
          "午"
        ],
        [
          "寅",
          "巳"
        ],
        [
          "卯",
          "辰"
        ],
        [
          "申",
          "亥"
        ],
        [
          "酉",
          "戌"
        ]
      ]
    },
    "tags": [
      "relationship",
      "health",
      "social"
    ],
    "weight": 4,
    "explanation": "害可作为隐性摩擦、配合不畅、暗处牵连和细节返工的观察入口。",
    "realityMapping": "现实中可观察沟通误会、流程卡点、小事反复、合作别扭和体感节奏波动。",
    "caution": "害不适合单独推导关系或状态结果，需要结合柱位和岁运层级继续验证。",
    "sourceFile": "data/rules/transit/fortune-engine/stem-branch-relations.json"
  },
  {
    "id": "branch-punishment",
    "condition": {
      "type": "刑",
      "pairs": [
        [
          "寅",
          "巳"
        ],
        [
          "巳",
          "申"
        ],
        [
          "丑",
          "戌"
        ],
        [
          "戌",
          "未"
        ],
        [
          "子",
          "卯"
        ]
      ]
    },
    "tags": [
      "pressure",
      "health",
      "career"
    ],
    "weight": 4,
    "explanation": "刑可作为规则挤压、内部消耗、流程纠结和压力累积的观察入口。",
    "realityMapping": "现实中可观察流程反复、标准压迫、内耗拉扯、作息体感和责任压力。",
    "caution": "刑只提示压力结构，需要结合现实反馈和其他触发共同复核。",
    "sourceFile": "data/rules/transit/fortune-engine/stem-branch-relations.json"
  },
  {
    "id": "branch-pierce",
    "condition": {
      "type": "穿",
      "pairs": [
        [
          "子",
          "未"
        ],
        [
          "丑",
          "午"
        ],
        [
          "寅",
          "巳"
        ],
        [
          "卯",
          "辰"
        ],
        [
          "申",
          "亥"
        ],
        [
          "酉",
          "戌"
        ]
      ]
    },
    "tags": [
      "relationship",
      "movement",
      "health"
    ],
    "weight": 4,
    "explanation": "穿按本版本作为害的实务近似口径，可观察隐性破坏、细节失配和暗处牵动。",
    "realityMapping": "现实中可观察合作细节不合、计划被插入、出行操作安全和流程复核。",
    "caution": "穿的流派口径差异较大，本版本只作为辅助观察点，不能单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/stem-branch-relations.json"
  },
  {
    "id": "ten-god-officer",
    "condition": {
      "tenGods": [
        "正官",
        "七杀"
      ]
    },
    "tags": [
      "career",
      "pressure",
      "relationship"
    ],
    "weight": 4,
    "explanation": "官杀可作为规则、职责、标准和约束系统的观察入口。",
    "realityMapping": "现实中可观察岗位职责、流程审核、证照材料、合作边界和关系规则是否被提到台前。",
    "caution": "官杀信号只提示规则压力和角色主题，需要结合原局承接、旺衰和岁运继续验证，不能单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/ten-gods.json"
  },
  {
    "id": "ten-god-wealth",
    "condition": {
      "tenGods": [
        "正财",
        "偏财"
      ]
    },
    "tags": [
      "wealth",
      "resource",
      "relationship"
    ],
    "weight": 4,
    "explanation": "财星可作为资源、收支、现实经营和责任承载的观察入口。",
    "realityMapping": "现实中可观察预算、付款、报价、客户资源、家庭开支和资源分配是否被触发。",
    "caution": "财星不等于实际收益，需要结合日主承载、原局位置和现实选择继续验证，不能单独作为结论。",
    "sourceFile": "data/rules/transit/fortune-engine/ten-gods.json"
  },
  {
    "id": "ten-god-seal",
    "condition": {
      "tenGods": [
        "正印",
        "偏印"
      ]
    },
    "tags": [
      "study",
      "support",
      "health"
    ],
    "weight": 3,
    "explanation": "印星可作为学习、资质、信息吸收、支持系统和修复方式的观察入口。",
    "realityMapping": "现实中可观察课程证书、文书材料、长辈上级支持、制度资源和作息修复需求。",
    "caution": "印星需要看是否能转化为行动或输出，不能只凭印星推导具体结果。",
    "sourceFile": "data/rules/transit/fortune-engine/ten-gods.json"
  },
  {
    "id": "ten-god-output",
    "condition": {
      "tenGods": [
        "食神",
        "伤官"
      ]
    },
    "tags": [
      "study",
      "career",
      "social"
    ],
    "weight": 3,
    "explanation": "食伤可作为表达、作品、技术呈现、沟通输出和才艺展示的观察入口。",
    "realityMapping": "现实中可观察汇报发布、写作创作、方案展示、客户沟通、技术交付和公开表达。",
    "caution": "食伤需要看是否受规则承接或制约，不能单独作为事业或关系结果。",
    "sourceFile": "data/rules/transit/fortune-engine/ten-gods.json"
  },
  {
    "id": "ten-god-peer",
    "condition": {
      "tenGods": [
        "比肩",
        "劫财"
      ]
    },
    "tags": [
      "social",
      "relationship",
      "wealth"
    ],
    "weight": 3,
    "explanation": "比劫可作为自我、同辈、竞争、协作和资源分摊的观察入口。",
    "realityMapping": "现实中可观察团队分工、同事同辈竞争、朋友互动、合伙边界和资源分配。",
    "caution": "比劫只提示互动结构，需要结合财星、官杀和现实合作方式继续验证。",
    "sourceFile": "data/rules/transit/fortune-engine/ten-gods.json"
  }
];
