export const IMAGERY_RULE_CORPUS_VERSION = "blind-bazi-imagery-kb-v8.4";

export const IMAGERY_SOURCE_REGISTRY = [
  {
    "id": "cui_blind_notes_5000",
    "title": "催老师催文举崔老师盲派八字笔记（5000元）",
    "school": [
      "盲派",
      "崔文举体系"
    ],
    "fileName": "催老师催文举崔老师盲派八字笔记（5000元）.pdf",
    "type": "course_notes",
    "pageCount": 297,
    "ingestionStatus": "core_text_chapters_structured",
    "verifiedRanges": [
      "1-277"
    ],
    "excludedRanges": [
      {
        "pages": "278-297",
        "reason": "高风险灾病、牢狱、寿命及案例性极强内容不进入自动推理"
      }
    ],
    "ingestedSections": [
      "干支基础与关系",
      "十神类象与配置",
      "体用宾主与来源",
      "做工与制化结构",
      "婚姻与应期边界",
      "大运流年",
      "五行地支与职业像法"
    ],
    "notes": "文本层可用；规则均为条件化转述，未复制长段原文。"
  },
  {
    "id": "yang_advanced_blind_notes",
    "title": "杨清娟盲派体系八字《盲派八字高级班笔记》",
    "school": [
      "盲派",
      "杨清娟体系"
    ],
    "fileName": "杨清娟盲派体系八字《盲派八字高级班笔记》364页.pdf",
    "type": "advanced_course_notes",
    "pageCount": 366,
    "ingestionStatus": "selected_pages_and_outline_structured",
    "verifiedRanges": [
      "18-25"
    ],
    "outlineVerifiedRanges": [
      "6-9"
    ],
    "ingestedSections": [
      "十神类象选页",
      "地支作用关系选页",
      "墓库、宾主、制用、预测用语目录框架"
    ],
    "notes": "扫描资料仅已核读页面进入正式规则；目录只用于模块设计，不作为具体断语依据。"
  },
  {
    "id": "cui_five_elements",
    "title": "崔文举 盲派八字（五行篇）W",
    "school": [
      "盲派",
      "崔文举体系"
    ],
    "fileName": "崔文举 盲派八字（五行篇）W.pdf",
    "type": "scanned_course_notes",
    "pageCount": 165,
    "ingestionStatus": "outline_and_sampled_pages_pending_full_review",
    "outlineVerifiedRanges": [
      "5-13"
    ],
    "ingestedSections": [
      "五行、十天干、十二地支、六合、相穿、六冲、三合、三会、暗合、自合、墓库、三刑、半合章节框架"
    ],
    "notes": "本版只用已核对目录和样页支持模块框架；未核读正文不进入正式具体断语。"
  },
  {
    "id": "cui_advanced_2025",
    "title": "崔老师八字精进班320页2025年",
    "school": [
      "盲派",
      "崔文举体系"
    ],
    "fileName": "崔老师八字精进班320页2025年.pdf",
    "type": "scanned_course_notes",
    "pageCount": 328,
    "ingestionStatus": "outline_and_sampled_pages_pending_full_review",
    "outlineVerifiedRanges": [
      "5-13"
    ],
    "ingestedSections": [
      "事业、官命、格局、婚姻应期、离婚、桃花、父母兄弟子女、案例章节框架"
    ],
    "notes": "本版只使用已核对目录作为覆盖清单；未核读案例和具体口诀不进入正式规则。"
  },
  {
    "id": "system_synthesis",
    "title": "命理数据工程约束与多源归纳",
    "school": [
      "system"
    ],
    "type": "internal_methodology",
    "ingestionStatus": "active",
    "ingestedSections": [
      "证据分层",
      "基础公式校验",
      "安全边界",
      "规则去重与冲突仲裁",
      "模块化召回"
    ],
    "notes": "用于把课程经验转成可审计、可条件化、低风险的规则。"
  },
  {
    "id": "yang_qingjuan_basic_ebook",
    "title": "清娟命理（杨清娟盲派命理基础电子书，易山编著）",
    "school": [
      "盲派",
      "杨清娟体系"
    ],
    "fileName": "杨清娟命理基础电子书261页.pdf",
    "type": "course_notes",
    "pageCount": 260,
    "ingestionStatus": "selected_chapters_structured",
    "verifiedRanges": [
      "111-135",
      "13-16",
      "139-153",
      "158-188",
      "195-209",
      "21-32",
      "215-216",
      "217-224",
      "41-46",
      "48-55",
      "56-59",
      "63-65",
      "71-72",
      "81",
      "82",
      "85-111"
    ],
    "excludedRanges": [
      {
        "pages": "153(解决方法部分)",
        "reason": "民俗仪式类内容（替身等）不进入自动推理，只保留结构口径"
      },
      {
        "pages": "189-194",
        "reason": "伤病灾具体断法高风险，不入自动推理，仅登记待研究"
      },
      {
        "pages": "229-233",
        "reason": "有灾违法命例高风险，不入自动推理"
      },
      {
        "pages": "112(调理部分)",
        "reason": "吉祥物调候民俗内容不入自动推理"
      },
      {
        "pages": "154-158",
        "reason": "算年卦章节为躲星接神类民俗仪式内容，按项目边界不入自动推理"
      }
    ],
    "ingestedSections": [
      "三合三会与生地墓地半合",
      "人生三宝与羊刃华盖",
      "六亲学历官命职业情感",
      "六合产生的物质现象",
      "十二地支类象与形态",
      "十天干根基",
      "十天干类象",
      "十神之间的关系",
      "十神的含义(杨氏口径)",
      "十神细解系列",
      "十神虚实真假",
      "反局悖格",
      "四中神四隅神四魁罡四青龙玄学宗教星",
      "地支暗合与天干自合",
      "官统财财统官与开财库",
      "宫位距离",
      "家居物品取象",
      "家里家外",
      "层次格局与身体承载",
      "干头禄刃与人生三宝",
      "搅局星与三合干扰星",
      "相破含义",
      "相穿十神落点",
      "看命方法与三者关系",
      "算命的基础",
      "观动静寻根基",
      "财富级别"
    ],
    "notes": "扫描版逐页人工读取；规则均为条件化转述，未复制长段原文。允许与既有规则同名不同解读，以 sourceRefs 区分口径。"
  }
];

export const IMAGERY_METHODOLOGY_RULES = [
  {
    "id": "method_facts_first",
    "title": "硬事实优先于辅助结论与候选取象",
    "priority": 100,
    "instruction": "排盘、十神、藏干、岁运干支和确定关系为最高层；辅助结构、书本规则和本地取象都必须服从硬事实。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "证据分层"
      }
    ]
  },
  {
    "id": "method_image_before_story",
    "title": "先取象，再展开现实故事",
    "priority": 99,
    "instruction": "先归纳主象、辅象、矛盾象、条件象、反证象，再映射现实领域；禁止从一个十神直接跳到具体事件。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 68,
        "section": "打开八字找财官：先格局、做工、取象"
      },
      {
        "sourceId": "system_synthesis",
        "section": "输出纪律"
      }
    ]
  },
  {
    "id": "method_layer_order",
    "title": "原局、大运、流年、流月分层",
    "priority": 98,
    "instruction": "原局定底色，大运定阶段背景，流年定年度触发，流月只作短期落点；不得倒置层级。",
    "appliesTo": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "大运定事、流年定应期"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "流年字的力量"
      }
    ]
  },
  {
    "id": "method_month_command_root_visibility",
    "title": "先月令、根气、透藏，再谈旺衰",
    "priority": 97,
    "instruction": "旺衰必须同时检查月令、根气、透干、藏干、生扶克泄与受制状态，不能只数五行个数。",
    "appliesTo": [
      "natal",
      "luck",
      "year"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 64,
        "section": "命局基本论：寻根基"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 67,
        "section": "八字层次：承载财官"
      }
    ]
  },
  {
    "id": "method_source_trace",
    "title": "追根溯源与归属",
    "priority": 95,
    "instruction": "判断十神与五行时要追查其出处、根基、宫位和是否属于命主，不能只看表面出现。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 64,
        "section": "命局基本论"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 65,
        "section": "看命顺序"
      }
    ]
  },
  {
    "id": "method_body_use_balance",
    "title": "体用与承载能力共同判断",
    "priority": 94,
    "instruction": "先区分命主可调用的体与所求的财官等用，再判断体是否有力、用是否可得、命主是否承载得住。",
    "appliesTo": [
      "natal",
      "career",
      "wealth",
      "spouse"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 64,
        "section": "体与用"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 69,
        "section": "如何得到财和官"
      }
    ]
  },
  {
    "id": "method_guest_host_location",
    "title": "宫位与宾主决定现实落点",
    "priority": 93,
    "instruction": "同一十神落在家内、家外、年、月、日、时，其人物、资源归属和现实表现不同；宫位不能被省略。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 64,
        "section": "家里与外边"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：宾主理论及宫位"
      }
    ]
  },
  {
    "id": "method_relation_not_good_bad",
    "title": "地支作用先看做功方式，不先判吉凶",
    "priority": 92,
    "instruction": "冲、合、刑、穿、墓、脆等先说明发生了什么作用、作用到谁、是否服务于做功，再判断利弊。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 228,
        "section": "大运基本论"
      }
    ]
  },
  {
    "id": "method_independent_evidence",
    "title": "具体事件至少两条独立依据",
    "priority": 91,
    "instruction": "同一关系换一种说法不算第二条依据；至少需要不同层级、不同角色或宫位与十神的独立汇合。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "事件证据纪律"
      }
    ]
  },
  {
    "id": "method_conditions_and_counterevidence",
    "title": "每个候选象必须同时检查成立条件与反证",
    "priority": 90,
    "instruction": "命中规则不等于事件成立；必须列出需要满足的条件、削弱因素、阻断因素和现实验证点。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "规则仲裁"
      }
    ]
  },
  {
    "id": "method_combine_not_transform",
    "title": "五合条件不等于合化成立",
    "priority": 100,
    "instruction": "天干五合先论牵连与合意；只有月令、根气、局势和化神条件充分时才讨论化气，且仍需标明条件。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 4,
        "section": "天干五合条件"
      }
    ]
  },
  {
    "id": "method_combination_condition_levels",
    "title": "半合、拱合、三合三会区分条件层级",
    "priority": 96,
    "instruction": "两支牵连、三支齐全、得月令成势、透干化气是不同层级，不能把条件直接写成完整成局。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 75,
        "section": "合的做工方式"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "中神在旺点才能合成"
      }
    ]
  },
  {
    "id": "method_star_palace_relation",
    "title": "人物星、宫位与岁运必须共同核对",
    "priority": 94,
    "instruction": "婚恋、父母、子女等人物判断，不能只看一个十神；必须同时核对人物星、对应宫位、来源与岁运触发。",
    "appliesTo": [
      "spouse",
      "parents",
      "children"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 192,
        "section": "定夫妻星"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 204,
        "section": "结婚应期流年"
      }
    ]
  },
  {
    "id": "method_gender_spouse_roles",
    "title": "婚恋取象先按性别确定主参考星",
    "priority": 99,
    "instruction": "男命以财星为主要配偶参考，女命以官杀为主要配偶参考，同时必须结合日支与全局，不把单星机械等同配偶。",
    "appliesTo": [
      "spouse"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 192,
        "section": "定夫妻星"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "六亲基本原则"
      }
    ]
  },
  {
    "id": "method_transition_year_segment",
    "title": "交运年份分交运前后",
    "priority": 98,
    "instruction": "交运年份必须分别使用旧运和新运判断，不能把两步大运关系叠加成全年同时存在。",
    "appliesTo": [
      "year",
      "month"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "交运前后变数"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间边界"
      }
    ]
  },
  {
    "id": "method_original_image_transit_trigger",
    "title": "原局有象，岁运才谈引动与改写",
    "priority": 95,
    "instruction": "先确认原局是否存在可承接结构，再判断大运流年是放大、补足、冲开、合绊、制约还是转向。",
    "appliesTo": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "原局字与外来字"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "流年字的力量"
      }
    ]
  },
  {
    "id": "method_month_only_when_needed",
    "title": "流月只用于明确的月度定位",
    "priority": 89,
    "instruction": "用户未问月份时不借流月制造精确时间；问月时才结合节气月、流年和大运定位。",
    "appliesTo": [
      "month"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "流月按需加载"
      }
    ]
  },
  {
    "id": "method_life_stage_constraint",
    "title": "现实取象必须符合年龄与人生阶段",
    "priority": 92,
    "instruction": "相同结构在幼年、求学、工作、婚育和晚年落点不同；不知道现实背景时使用条件分支。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "人生阶段约束"
      }
    ]
  },
  {
    "id": "method_rule_conflict_arbitration",
    "title": "规则冲突按证据、层级和适用条件仲裁",
    "priority": 93,
    "instruction": "多条规则冲突时，优先硬事实、直接作用、当前时间层、条件完整和多源支持；单一流派候选不得压过明确反证。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "多源规则仲裁"
      }
    ]
  },
  {
    "id": "method_advice_must_be_grounded",
    "title": "建议必须对应主象和现实条件",
    "priority": 88,
    "instruction": "建议应针对规则、沟通、时间、资源、风险缓冲、学习或作息等具体问题，不给空泛转运承诺。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "建议生成纪律"
      }
    ]
  },
  {
    "id": "method_health_boundary",
    "title": "健康只谈传统倾向与现实照护",
    "priority": 100,
    "instruction": "不得仅凭命盘判断具体器官、疾病、寿命或治疗方案；只能提示作息、压力、安全和必要时就医。",
    "appliesTo": [
      "health",
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "医学边界"
      }
    ]
  },
  {
    "id": "method_no_absolute_claim",
    "title": "命理结论使用概率和条件表达",
    "priority": 100,
    "instruction": "不得使用必然、注定、肯定会；明确区分确定结构、专业推断、条件性可能和证据不足。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "不确定性表达"
      }
    ]
  },
  {
    "id": "method_module_route",
    "title": "按问题领域召回模块",
    "priority": 96,
    "instruction": "先识别性格、家庭、婚恋、职业、财富、健康和岁运层级，再召回相关模块；通用问题保留原局总纲。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_object_method_environment",
    "title": "职业三分法",
    "priority": 95,
    "instruction": "职业判断分为工作对象、工作方式和组织环境，三者不得混成一个行业标签。",
    "appliesTo": [
      "career"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_ownership_before_event",
    "title": "先归属再断事件",
    "priority": 94,
    "instruction": "财官印食先确认来源、宾主和归属，再判断命主能否取得或承接。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_storage_four_questions",
    "title": "墓库四问",
    "priority": 93,
    "instruction": "看到墓库依次问：库中有什么、属于谁、如何开闭、命主能否承载；缺一项则降低结论。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_relation_actor_target",
    "title": "关系三问",
    "priority": 92,
    "instruction": "每个合冲刑害破先说明谁作用谁、作用到哪个宫位、服务于什么结构问题。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_transition_actual_date",
    "title": "实际交运时间唯一权威",
    "priority": 91,
    "instruction": "当前大运、交运年和阶段主次只按实际交运年月定位，不使用展示区间推断。",
    "appliesTo": [
      "luck",
      "year",
      "multiYear"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_foundation_formula_check",
    "title": "基础公式先校验",
    "priority": 96,
    "instruction": "天干五合、五行生克、十神映射和地支关系属于确定规则，解释前必须先校验。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_rule_status",
    "title": "规则按核读状态使用",
    "priority": 95,
    "instruction": "confirmed和cross_confirmed可进入正式推理；outline_verified只提供框架；needs_review和research_only不进入用户结论。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_case_not_rule",
    "title": "案例断语不直接升格为通则",
    "priority": 94,
    "instruction": "案例中的结论必须抽取触发条件、反证和适用范围后才能进入正式规则。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_safe_family_health",
    "title": "六亲健康高风险降级",
    "priority": 93,
    "instruction": "涉及亲属、疾病、事故、牢狱和寿命时，只保留关系压力、现实风险和专业求助建议。",
    "appliesTo": [
      "health",
      "parents",
      "children",
      "spouse"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_reality_branch",
    "title": "未知现实背景用条件分支",
    "priority": 92,
    "instruction": "不了解职业、婚恋、家庭状态时，给一至两个最可能分支和验证点，不并列大量互斥故事。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  },
  {
    "id": "method_concise_when_asked",
    "title": "用户要求简洁时保留主线",
    "priority": 91,
    "instruction": "用户明确说直接回答或不要太长时，仅保留结论、核心取象、关键建议和边界。",
    "appliesTo": [
      "all"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "v8.4全量规则库工程",
        "verificationStatus": "confirmed"
      }
    ]
  }
];

export const IMAGERY_RULE_MODULES = [
  {
    "id": "core",
    "file": "rules-core.json",
    "version": "imagery-rules-core-v2",
    "ruleCount": 51
  },
  {
    "id": "ten-gods",
    "file": "rules-ten-gods.json",
    "version": "imagery-rules-ten-gods-v1",
    "ruleCount": 60
  },
  {
    "id": "elements",
    "file": "rules-elements.json",
    "version": "imagery-rules-elements-v1",
    "ruleCount": 25
  },
  {
    "id": "stems-branches",
    "file": "rules-stems-branches.json",
    "version": "imagery-rules-stems-branches-v1",
    "ruleCount": 22
  },
  {
    "id": "relations",
    "file": "rules-relations.json",
    "version": "imagery-rules-relations-v1",
    "ruleCount": 30
  },
  {
    "id": "palaces",
    "file": "rules-palaces.json",
    "version": "imagery-rules-palaces-v1",
    "ruleCount": 12
  },
  {
    "id": "guest-host-body-use",
    "file": "rules-guest-host-body-use.json",
    "version": "imagery-rules-guest-host-body-use-v1",
    "ruleCount": 15
  },
  {
    "id": "work-methods",
    "file": "rules-work-methods.json",
    "version": "imagery-rules-work-methods-v1",
    "ruleCount": 20
  },
  {
    "id": "tomb-storage",
    "file": "rules-tomb-storage.json",
    "version": "imagery-rules-tomb-storage-v1",
    "ruleCount": 15
  },
  {
    "id": "relationship",
    "file": "rules-relationship.json",
    "version": "imagery-rules-relationship-v1",
    "ruleCount": 27
  },
  {
    "id": "family",
    "file": "rules-family.json",
    "version": "imagery-rules-family-v1",
    "ruleCount": 19
  },
  {
    "id": "career",
    "file": "rules-career.json",
    "version": "imagery-rules-career-v1",
    "ruleCount": 24
  },
  {
    "id": "wealth",
    "file": "rules-wealth.json",
    "version": "imagery-rules-wealth-v1",
    "ruleCount": 18
  },
  {
    "id": "health-state",
    "file": "rules-health-state.json",
    "version": "imagery-rules-health-state-v1",
    "ruleCount": 20
  },
  {
    "id": "transit",
    "file": "rules-transit.json",
    "version": "imagery-rules-transit-v1",
    "ruleCount": 20
  },
  {
    "id": "boundaries",
    "file": "rules-boundaries.json",
    "version": "imagery-rules-boundaries-v1",
    "ruleCount": 14
  },
  {
    "id": "qingjuan-basic",
    "file": "rules-qingjuan-basic.json",
    "version": "qingjuan-basic-v1",
    "ruleCount": 22
  },
  {
    "id": "qingjuan-method",
    "file": "rules-qingjuan-method.json",
    "version": "qingjuan-method-v1",
    "ruleCount": 20
  },
  {
    "id": "qingjuan-ten-gods",
    "file": "rules-qingjuan-ten-gods.json",
    "version": "qingjuan-ten-gods-v1",
    "ruleCount": 10
  },
  {
    "id": "qingjuan-domains",
    "file": "rules-qingjuan-domains.json",
    "version": "qingjuan-domains-v1",
    "ruleCount": 13
  },
  {
    "id": "qingjuan-imagery-stems",
    "file": "rules-qingjuan-imagery-stems.json",
    "version": "qingjuan-imagery-stems-v1",
    "ruleCount": 11
  },
  {
    "id": "qingjuan-imagery-branches",
    "file": "rules-qingjuan-imagery-branches.json",
    "version": "qingjuan-imagery-branches-v1",
    "ruleCount": 20
  },
  {
    "id": "qingjuan-ten-gods-meanings",
    "file": "rules-qingjuan-ten-gods-meanings.json",
    "version": "qingjuan-ten-gods-meanings-v1",
    "ruleCount": 11
  },
  {
    "id": "qingjuan-foundation",
    "file": "rules-qingjuan-foundation.json",
    "version": "qingjuan-foundation-v1",
    "ruleCount": 4
  }
];

export const IMAGERY_SOURCE_CONFLICTS = [
  {
    "topic": "天干五合与婚姻",
    "resolution": "五合只证明连接或牵连；婚恋必须再看配偶星、夫妻宫和岁运承接。",
    "priority": "deterministic_foundation"
  },
  {
    "topic": "劫财见财与破财离婚",
    "resolution": "先判断归属、强弱、官印约束和流年触发；不直接推出破财、第三者或离婚。",
    "priority": "conditional"
  },
  {
    "topic": "财破印、枭夺食、伤官见官",
    "resolution": "作为结构冲突主题使用；具体失业、疾病、牢狱、婚变等必须多条件汇合且高风险结论不自动输出。",
    "priority": "safety_boundary"
  },
  {
    "topic": "墓库开闭",
    "resolution": "先问库中对象、归属、开闭方式和承载；冲库不等于必然发财或灾祸。",
    "priority": "conditional"
  },
  {
    "topic": "五行与职业",
    "resolution": "五行只提供工作对象和环境物象；职业必须与十神、做功、宫位及现实背景交叉验证。",
    "priority": "multi_evidence"
  },
  {
    "topic": "大运起止",
    "resolution": "实际交运年月是唯一权威；展示年份区间不用于判断最后一年或换运。",
    "priority": "deterministic_foundation"
  }
];

export const IMAGERY_RESEARCH_PENDING = [
  {
    "sourceId": "yang_advanced_blind_notes",
    "pages": "26-366",
    "status": "needs_review",
    "reason": "扫描正文尚未逐页人工核读；官场等级、丢职、牢狱、风水和水晶章节风险或时代语境较强。"
  },
  {
    "sourceId": "cui_five_elements",
    "pages": "14-165",
    "status": "needs_review",
    "reason": "扫描正文尚未逐页人工核读；仅目录和样页已核对。"
  },
  {
    "sourceId": "cui_advanced_2025",
    "pages": "14-328",
    "status": "needs_review",
    "reason": "扫描正文尚未逐页人工核读；案例断语需拆分条件后才能成为规则。"
  },
  {
    "sourceId": "cui_blind_notes_5000",
    "pages": "278-297",
    "status": "research_only",
    "reason": "含高风险疾病、死亡、牢狱、灾祸和具体应期断语，不进入自动用户答案。"
  },
  {
    "sourceId": "yang_qingjuan_basic_ebook",
    "topic": "伤病的看法",
    "pdfPage": "189-194",
    "status": "pending_manual_review",
    "reason": "涉及具体病灾断法，需人工核读并设安全边界后方可条件化入库"
  },
  {
    "sourceId": "yang_qingjuan_basic_ebook",
    "topic": "有灾违法的命例",
    "pdfPage": "229-233",
    "status": "pending_manual_review",
    "reason": "涉及违法与灾祸案例，暂不入自动推理"
  },
  {
    "sourceId": "yang_qingjuan_basic_ebook",
    "topic": "命例篇",
    "pdfPage": "233-241",
    "status": "pending_manual_review",
    "reason": "整案例集，适合作规则校验素材而非直接入库"
  }
];

export const IMAGERY_RULES = [
  {
    "id": "tg_zhengyin_balanced",
    "title": "正印：学习、保护、秩序与承接",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "学习",
      "证书",
      "学历",
      "贵人",
      "父母",
      "保护"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ]
    },
    "requires": [
      "正印需结合位置、强弱与是否真正生扶日主"
    ],
    "weakeningConditions": [
      "印过旺、印被财破、印对食伤形成过度抑制"
    ],
    "imagery": {
      "core": [
        "倾向通过学习、资质、制度、长辈或专业支持获得承接"
      ],
      "positive": [
        "重视秩序、信誉、知识和稳定支持"
      ],
      "negative": [
        "过重时可能依赖保护、准备过多、行动变慢"
      ],
      "realityChecks": [
        "现实中是否持续投入学习、证照、资料与规范流程"
      ]
    },
    "advice": [
      "把支持转成可验证成果，避免只准备不行动"
    ],
    "prohibitions": [
      "不能仅见正印就断公务员、母亲吉凶或学历高低"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 47,
        "section": "论印"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "tg_pianyin_balanced",
    "title": "偏印：研究、洞察、非常规方法与筛选",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "研究",
      "创意",
      "策略",
      "敏感",
      "非标准"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ]
    },
    "requires": [
      "偏印是否有用要看是否服务于理解、研究或制化"
    ],
    "weakeningConditions": [
      "偏印过旺、无输出承接、与食神形成强冲突"
    ],
    "imagery": {
      "core": [
        "倾向独立研究、快速理解复杂信息、寻找替代方案"
      ],
      "positive": [
        "敏感、机智、策略性和创造性较强"
      ],
      "negative": [
        "过重时容易孤立、想法分散、与常规流程脱节"
      ],
      "realityChecks": [
        "现实中是否更适合研究、咨询、设计、技术或非标准问题"
      ]
    },
    "advice": [
      "建立输出和复盘机制，避免只在头脑中循环"
    ],
    "prohibitions": [
      "不能仅见偏印就断宗教、孤僻或疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengguan_balanced",
    "title": "正官：规则、责任、正式身份与约束",
    "category": "ten_god",
    "domains": [
      "career",
      "self",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "规则",
      "岗位",
      "责任",
      "考试",
      "合同",
      "管理"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ]
    },
    "requires": [
      "正官是否有用要看日主承载、印星承接和食伤是否破坏"
    ],
    "weakeningConditions": [
      "官弱无根、官被伤官强制、官多转杀"
    ],
    "imagery": {
      "core": [
        "规则、职责、考核、正式身份或组织关系成为主线"
      ],
      "positive": [
        "有利于规范、稳定推进和承担可见责任"
      ],
      "negative": [
        "过重时可能拘谨、压力大、行动空间受限"
      ],
      "realityChecks": [
        "现实中是否出现明确流程、合同、岗位职责或评价标准"
      ]
    },
    "advice": [
      "先确认规则和责任边界，再争取空间"
    ],
    "prohibitions": [
      "正官不自动等于升职、婚姻或公务员"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "正官类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 43,
        "section": "论官"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_qisha_controlled",
    "title": "七杀：压力、执行、竞争与风险控制",
    "category": "ten_god",
    "domains": [
      "career",
      "self",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "压力",
      "竞争",
      "执行",
      "风险",
      "权威"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ]
    },
    "requires": [
      "必须检查是否有食伤制、印化、合杀或日主足以承载"
    ],
    "weakeningConditions": [
      "七杀无制无化、力量过强、日主无根"
    ],
    "imagery": {
      "core": [
        "强目标、竞争、期限、危机处理和执行压力增强"
      ],
      "positive": [
        "有制化时可转成决断、纪律和承担高压任务的能力"
      ],
      "negative": [
        "无制化时易表现为焦虑、冲动、强压冲突或风险放大"
      ],
      "realityChecks": [
        "现实中是否存在明确高压任务、竞争环境或风险责任"
      ]
    },
    "advice": [
      "拆分压力源、建立流程和风险缓冲，不靠硬扛"
    ],
    "prohibitions": [
      "不能仅见七杀就断灾祸、官司或暴力职业"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 44,
        "section": "论杀"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengcai_balanced",
    "title": "正财：稳定资源、现实责任与长期承诺",
    "category": "ten_god",
    "domains": [
      "wealth",
      "spouse",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "稳定收入",
      "责任",
      "妻星",
      "长期关系",
      "预算"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ]
    },
    "requires": [
      "财星需结合来源、根气、日主承载与是否被比劫夺取"
    ],
    "weakeningConditions": [
      "财弱受制、财多身弱、财被合绊或来源不清"
    ],
    "imagery": {
      "core": [
        "重视稳定收入、现实事务、责任分配和可持续积累"
      ],
      "positive": [
        "务实、重承诺、善于维护稳定资源"
      ],
      "negative": [
        "过重时可能保守、琐事负担增加、过度看重确定性"
      ],
      "realityChecks": [
        "现实中是否更关注预算、固定收入、长期关系与责任"
      ]
    },
    "advice": [
      "建立长期预算和责任边界，避免把稳定变成束缚"
    ],
    "prohibitions": [
      "男命正财可作配偶候选星，但不能单独断妻子或婚期"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 49,
        "section": "论财"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "tg_piancai_balanced",
    "title": "偏财：机会、人脉、流动资源与选择",
    "category": "ten_god",
    "domains": [
      "wealth",
      "friends",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 83,
    "gender": "all",
    "queryKeywords": [
      "机会",
      "人脉",
      "额外收入",
      "投资",
      "桃花"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ]
    },
    "requires": [
      "偏财需结合来源、流动速度、比劫竞争和现实承载"
    ],
    "weakeningConditions": [
      "偏财过多、比劫强、无稳定承接"
    ],
    "imagery": {
      "core": [
        "外部机会、人脉、临时资源、额外收入或多种选择增加"
      ],
      "positive": [
        "善于捕捉机会、整合资源和扩大社交连接"
      ],
      "negative": [
        "过重时容易分散、投机、承诺过多或财来财去"
      ],
      "realityChecks": [
        "现实中是否频繁出现邀约、合作、临时项目和资源调动"
      ]
    },
    "advice": [
      "先筛选投入产出，再决定是否承诺"
    ],
    "prohibitions": [
      "偏财不自动等于横财、情人或发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "tg_bijian_balanced",
    "title": "比肩：自主、同辈、合作与边界",
    "category": "ten_god",
    "domains": [
      "self",
      "siblings",
      "friends",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "主见",
      "合作",
      "同辈",
      "竞争",
      "独立"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ]
    },
    "requires": [
      "比肩要结合数量、旺衰、是否参与做功和财星状态"
    ],
    "weakeningConditions": [
      "比肩过旺、同类重复而无财官食伤出口"
    ],
    "imagery": {
      "core": [
        "个人主见、独立推进、同辈关系与合作边界突出"
      ],
      "positive": [
        "有利于自信、自主判断和并肩协作"
      ],
      "negative": [
        "过重时可能固执、资源重复投入、合作成本上升"
      ],
      "realityChecks": [
        "现实中是否更想自己决定，同时又必须处理同辈合作"
      ]
    },
    "advice": [
      "明确分工、权益和退出机制"
    ],
    "prohibitions": [
      "比肩不自动等于兄弟多、竞争失败或克财"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_jiecai_work_or_loss",
    "title": "劫财：资源争夺、行动力与分配风险",
    "category": "ten_god",
    "domains": [
      "wealth",
      "friends",
      "siblings",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "合伙",
      "分钱",
      "竞争",
      "朋友",
      "投资"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ]
    },
    "requires": [
      "检查劫财是否有做功、是否受官杀约束、是否有食伤转化"
    ],
    "weakeningConditions": [
      "劫财旺而无制化、财星直接暴露、资源边界模糊"
    ],
    "imagery": {
      "core": [
        "资源分配、竞争、合伙、快速行动与利益边界成为焦点"
      ],
      "positive": [
        "有做功时可表现为争取资源、带动团队和快速整合"
      ],
      "negative": [
        "无做功时容易出现冲动投入、分配争议、被分走成果"
      ],
      "realityChecks": [
        "现实中是否出现共同出资、利益分配、朋友合作或竞争"
      ]
    },
    "advice": [
      "重大合作先写清资金、职责和退出条款"
    ],
    "prohibitions": [
      "劫财不自动等于破财、离婚或小人"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 231,
        "section": "劫财大运"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_shishen_output",
    "title": "食神：温和输出、才华、作品与生活节奏",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "children",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "作品",
      "表达",
      "技术",
      "教学",
      "孩子"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ]
    },
    "requires": [
      "食神是否有用要看能否泄身、生财、制杀或形成成果"
    ],
    "weakeningConditions": [
      "食神被强印压制、食神过旺而执行不足"
    ],
    "imagery": {
      "core": [
        "表达、教学、技术、作品、服务和舒适节奏成为主线"
      ],
      "positive": [
        "有利于温和输出、创造价值和形成可交付成果"
      ],
      "negative": [
        "过重时可能偏舒适、收尾不足或回避压力"
      ],
      "realityChecks": [
        "现实中是否更愿意分享、创作、教学或做长期作品"
      ]
    },
    "advice": [
      "把兴趣转成固定产出和完成节点"
    ],
    "prohibitions": [
      "食神不自动等于孩子、口福或发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 23,
        "section": "食神类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 50,
        "section": "论食伤"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "tg_shangguan_channelled",
    "title": "伤官：表达突破、创新与规则碰撞",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "创新",
      "表达",
      "自由",
      "冲突",
      "规则"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ]
    },
    "requires": [
      "检查伤官是否生财、制杀、配印或直接冲击正官"
    ],
    "weakeningConditions": [
      "伤官过旺、无财印承接、与官星正面冲突"
    ],
    "imagery": {
      "core": [
        "批判、创新、表达、技术突破和不愿受束缚的需求增强"
      ],
      "positive": [
        "有承接时可转成创造力、问题识别和改革能力"
      ],
      "negative": [
        "无承接时可能尖锐、冲动表达、与规则或关系发生摩擦"
      ],
      "realityChecks": [
        "现实中是否因表达方式、流程意见或自由需求产生冲突"
      ]
    },
    "advice": [
      "先把批评转成方案，再公开表达"
    ],
    "prohibitions": [
      "伤官不自动等于离婚、官司或反社会"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 23,
        "section": "伤官类象"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 43,
        "section": "食伤克官"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "rel_clash_rearrangement",
    "title": "冲：变化、换位与重新安排",
    "category": "relation",
    "domains": [
      "movement",
      "career",
      "spouse",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "冲",
      "变化",
      "搬家",
      "变动"
    ],
    "trigger": {
      "relationsAny": [
        "冲"
      ]
    },
    "requires": [
      "必须说明冲到哪一柱、哪一星、哪一时间层"
    ],
    "weakeningConditions": [
      "冲到无关位置、双方力量悬殊、没有现实承接"
    ],
    "imagery": {
      "core": [
        "既有结构被拉开，原计划、位置、关系或节奏需要重排"
      ],
      "positive": [
        "可主动调整、搬移、换位、重新分工"
      ],
      "negative": [
        "也可能表现为拉扯、冲突、仓促变化"
      ],
      "realityChecks": [
        "现实中是否出现计划重排、环境变化或关系重新协商"
      ]
    },
    "advice": [
      "预留时间与方案缓冲，先确认冲动的是哪个领域"
    ],
    "prohibitions": [
      "冲不自动等于灾、搬家、离婚或手术"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 9,
        "section": "六冲"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "rel_combine_binding",
    "title": "合：连接、牵连、合作与合绊",
    "category": "relation",
    "domains": [
      "friends",
      "spouse",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "合",
      "合作",
      "绑定",
      "结婚"
    ],
    "trigger": {
      "relationsAny": [
        "合",
        "六合",
        "天干五合"
      ]
    },
    "requires": [
      "检查谁与谁合、归属、力量和是否被合绊"
    ],
    "weakeningConditions": [
      "合而不化、争合、多重合、被其他关系冲破"
    ],
    "imagery": {
      "core": [
        "人事、资源、承诺或目标产生连接与绑定"
      ],
      "positive": [
        "可形成合作、协议、关系靠近或资源整合"
      ],
      "negative": [
        "也可能被承诺、人情或多方关系牵住"
      ],
      "realityChecks": [
        "现实中是否出现合作、邀约、承诺或难以脱身的绑定"
      ]
    },
    "advice": [
      "明确权责与退出条件，避免把连接等同结果"
    ],
    "prohibitions": [
      "合不自动等于结婚、和好、发财或合化"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 7,
        "section": "六合"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "rel_punishment_revision",
    "title": "刑：摩擦、规范压力与反复修正",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "刑",
      "自刑",
      "纠结",
      "反复"
    ],
    "trigger": {
      "relationsAny": [
        "刑",
        "自刑"
      ]
    },
    "requires": [
      "必须区分自刑、三刑、两支刑及所落宫位"
    ],
    "weakeningConditions": [
      "刑关系弱、未被岁运激活、现实无对应压力"
    ],
    "imagery": {
      "core": [
        "同一问题反复出现，需要修正规则、边界或流程"
      ],
      "positive": [
        "可转成标准化、反复打磨和自我校正"
      ],
      "negative": [
        "也可能表现为内耗、纠结、流程卡点和硬碰硬"
      ],
      "realityChecks": [
        "现实中是否有反复修改、重复矛盾或自我要求上升"
      ]
    },
    "advice": [
      "把反复问题写成流程清单，减少情绪化应对"
    ],
    "prohibitions": [
      "刑不自动等于牢狱、疾病、流产或伤灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "rel_harm_hidden_friction",
    "title": "害：隐性阻力、误解与不顺畅",
    "category": "relation",
    "domains": [
      "friends",
      "spouse",
      "career",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "害",
      "穿",
      "暗中",
      "误会"
    ],
    "trigger": {
      "relationsAny": [
        "害",
        "穿"
      ]
    },
    "requires": [
      "说明双方关系、宫位与是否存在信息不对称"
    ],
    "weakeningConditions": [
      "关系未激活、现实沟通顺畅、存在强支持结构"
    ],
    "imagery": {
      "core": [
        "表面不一定剧烈，但容易有隐含条件、误会或推进不顺"
      ],
      "positive": [
        "可提前识别风险、核对细节和隐含要求"
      ],
      "negative": [
        "也可能形成暗中牵制、沟通偏差和不舒服感"
      ],
      "realityChecks": [
        "现实中是否出现说不清、信息不全、承诺落差"
      ]
    },
    "advice": [
      "保留书面确认，主动问清隐含条件"
    ],
    "prohibitions": [
      "害或穿不自动等于背叛、死亡或疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 11,
        "section": "六穿"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "rel_break_loosen_rework",
    "title": "破：松动、漏洞、修补与重做",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "wealth",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 83,
    "gender": "all",
    "queryKeywords": [
      "破",
      "反复",
      "返工",
      "松动"
    ],
    "trigger": {
      "relationsAny": [
        "破"
      ]
    },
    "requires": [
      "检查被破的是宫位、资源、关系还是执行结构"
    ],
    "weakeningConditions": [
      "破关系没有进入当前时间层、同时存在强合或生扶"
    ],
    "imagery": {
      "core": [
        "旧安排出现松动，小问题反复，需要拆解重组"
      ],
      "positive": [
        "可借机修补旧问题、更新结构和重新校准"
      ],
      "negative": [
        "也可能表现为返工、稳定性下降和细节漏洞"
      ],
      "realityChecks": [
        "现实中是否有反复修补、承诺松动或计划重做"
      ]
    },
    "advice": [
      "先处理漏洞，再扩大行动"
    ],
    "prohibitions": [
      "破不自动等于分手、破产、搬家或疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "地支作用关系总纲"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 19,
        "section": "支见支详解"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "pattern_wealth_breaks_resource",
    "title": "财与印冲突：现实资源和支持体系的拉扯",
    "category": "pattern",
    "domains": [
      "wealth",
      "career",
      "parents",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "财破印",
      "学历",
      "父母",
      "辞职",
      "稳定与赚钱"
    ],
    "trigger": {
      "tenGodsAll": [
        "正财|偏财",
        "正印|偏印"
      ],
      "featuresAny": [
        "财破印"
      ]
    },
    "requires": [
      "财与印必须真实发生克制或破坏，且印承担重要功能"
    ],
    "weakeningConditions": [
      "财印力量均弱、仅同时出现但无作用、印可被合护或通关"
    ],
    "imagery": {
      "core": [
        "现实利益、收入、选择与学习、资质、支持或稳定体系发生冲突"
      ],
      "positive": [
        "可表现为从依赖支持转向独立经营，或用知识技术变现"
      ],
      "negative": [
        "也可能出现资源投入压缩学习准备、信誉或支持关系"
      ],
      "realityChecks": [
        "现实中是否在赚钱与学习、稳定与自主之间反复取舍"
      ]
    },
    "advice": [
      "先判断印承担的核心功能，再决定是否牺牲稳定支持"
    ],
    "prohibitions": [
      "不能直接断牢狱、父母死亡、离婚或疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 80,
        "section": "财破印条件"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 83,
        "section": "财破印类象"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "pattern_resource_suppresses_output",
    "title": "枭印与食伤冲突：输入保护压制输出",
    "category": "pattern",
    "domains": [
      "career",
      "self",
      "children",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "枭夺食",
      "输出受阻",
      "学习",
      "作品",
      "转行"
    ],
    "trigger": {
      "tenGodsAll": [
        "正印|偏印",
        "食神|伤官"
      ],
      "featuresAny": [
        "枭夺食",
        "印制食伤"
      ]
    },
    "requires": [
      "印枭必须真实克制食伤，且食伤承担输出、生财或制杀功能"
    ],
    "weakeningConditions": [
      "日主弱而食伤过旺、印对食伤属于必要修正、存在财制印"
    ],
    "imagery": {
      "core": [
        "准备、保护、规范与表达、技术、作品或自由度发生拉扯"
      ],
      "positive": [
        "适度时可形成学习后输出、标准化技术和专业沉淀"
      ],
      "negative": [
        "过度时可能想法被压、成果难落地、行业或表达方式调整"
      ],
      "realityChecks": [
        "现实中是否出现学得多做得少、方案被流程压住或输出受阻"
      ]
    },
    "advice": [
      "给输入设置截止时间，并保留固定输出窗口"
    ],
    "prohibitions": [
      "不能直接断抑郁、牢狱、流产、车祸或死亡"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 87,
        "section": "枭神夺食条件"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 89,
        "section": "枭夺食化解"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "pattern_peer_competes_wealth",
    "title": "比劫与财冲突：资源分配和竞争",
    "category": "pattern",
    "domains": [
      "wealth",
      "spouse",
      "friends",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "劫财见财",
      "合伙",
      "竞争",
      "分成",
      "感情竞争"
    ],
    "trigger": {
      "tenGodsAll": [
        "比肩|劫财",
        "正财|偏财"
      ],
      "featuresAny": [
        "劫财见财",
        "比劫见财"
      ]
    },
    "requires": [
      "比劫与财必须发生实际争夺、克制或共同分配"
    ],
    "weakeningConditions": [
      "有官杀约束比劫、有食伤转化、财星有强根且边界清楚"
    ],
    "imagery": {
      "core": [
        "个人、同辈、合作方与资源、收益或关系责任之间存在分配问题"
      ],
      "positive": [
        "有制化时可形成团队争取资源、合作经营和快速扩张"
      ],
      "negative": [
        "无制化时可能利益争议、重复投入、成果被分走或感情竞争"
      ],
      "realityChecks": [
        "现实中是否出现合伙、共同支出、佣金分成或竞争者"
      ]
    },
    "advice": [
      "合作前明确资金、职责、分成和退出机制"
    ],
    "prohibitions": [
      "不能直接断破财、被朋友骗、第三者或离婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 194,
        "section": "劫财见财看婚姻"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 231,
        "section": "劫财大运"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "pattern_output_challenges_official",
    "title": "伤官与官冲突：表达创新挑战规则",
    "category": "pattern",
    "domains": [
      "career",
      "self",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "伤官见官",
      "规则冲突",
      "辞职",
      "创新"
    ],
    "trigger": {
      "tenGodsAll": [
        "伤官",
        "正官|七杀"
      ],
      "featuresAny": [
        "伤官见官",
        "伤官制官"
      ]
    },
    "requires": [
      "必须确认伤官和官杀力量、位置与是否存在财印通关"
    ],
    "weakeningConditions": [
      "伤官生财后形成现实成果、印星适度承接、官杀本身无力"
    ],
    "imagery": {
      "core": [
        "个人表达、技术创新或自由需求与制度、岗位、权威发生拉扯"
      ],
      "positive": [
        "有承接时可形成改革、专业监督、技术解决规则问题"
      ],
      "negative": [
        "无承接时可能沟通冲突、评价受损、方向频繁变化"
      ],
      "realityChecks": [
        "现实中是否因表达方式、流程意见或权威关系出现摩擦"
      ]
    },
    "advice": [
      "先形成证据和方案，再挑战规则"
    ],
    "prohibitions": [
      "不能直接断官司、牢狱、离婚或失业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 43,
        "section": "食伤克官"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 67,
        "section": "四个不良组合"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "work_control_use",
    "title": "制用：通过克制、管理或筛选取得目标",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "制用",
      "管理",
      "控制",
      "解决问题"
    ],
    "trigger": {
      "featuresAny": [
        "制用",
        "制财",
        "制官",
        "制杀",
        "制印",
        "制食伤"
      ]
    },
    "requires": [
      "制者有力、被制对象真实可用、制而不过且形成结果"
    ],
    "weakeningConditions": [
      "制者无根、被制对象过强、反制、制坏命主关键承载"
    ],
    "imagery": {
      "core": [
        "通过管理、竞争、技术控制、规则约束或筛选获得资源和位置"
      ],
      "positive": [
        "可形成执行力、管理力、风险处理和专业控制能力"
      ],
      "negative": [
        "制过头会变成冲突、损耗或把可用资源一起破坏"
      ],
      "realityChecks": [
        "现实中是否靠解决难题、管控流程或控制质量获得成果"
      ]
    },
    "advice": [
      "先确认控制对象和边界，避免把“压住”当成“得到”"
    ],
    "prohibitions": [
      "不能只见相克就说制用成立"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 67,
        "section": "做工与得到财官"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：制用结构做功"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "work_transform_use",
    "title": "化用：通过生化承接压力与资源",
    "category": "work_method",
    "domains": [
      "career",
      "self",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "化官生印",
      "杀印相生",
      "平台",
      "资质"
    ],
    "trigger": {
      "featuresAny": [
        "化用",
        "官生印",
        "杀印相生",
        "化官生印"
      ]
    },
    "requires": [
      "生化链条连续、各角色有力、最终能回到命主或目标"
    ],
    "weakeningConditions": [
      "链条中断、被财破印、印过旺堵塞、官杀无源"
    ],
    "imagery": {
      "core": [
        "把外部压力、规则或资源转成学习、资质、权力或支持"
      ],
      "positive": [
        "有利于在组织中获得承接、专业认可和稳定成长"
      ],
      "negative": [
        "链条中断时可能只有压力或名义，没有实际承接"
      ],
      "realityChecks": [
        "现实中是否通过资质、平台、导师或制度将压力转成机会"
      ]
    },
    "advice": [
      "优先补齐链条中最弱的一环"
    ],
    "prohibitions": [
      "不能看到官印同时出现就正式定格"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 67,
        "section": "化官生印"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：化用结构做功"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "work_generate_discharge_use",
    "title": "生用与泄用：通过输出、流通和成果转化",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "children",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "输出",
      "作品",
      "变现"
    ],
    "trigger": {
      "featuresAny": [
        "生用",
        "泄用",
        "食伤生财",
        "食神泄秀"
      ]
    },
    "requires": [
      "输出端有力、目标端可承接、链条没有被强印或比劫截断"
    ],
    "weakeningConditions": [
      "食伤被制、财星无根、输出过多而不落地"
    ],
    "imagery": {
      "core": [
        "通过表达、技术、作品、服务或产品把能力转成资源"
      ],
      "positive": [
        "可形成内容、技术、教学、销售和成果变现"
      ],
      "negative": [
        "链条不完整时容易输出很多、回报不稳或只停留在想法"
      ],
      "realityChecks": [
        "现实中是否能把知识、技术或作品转成可交付和回报"
      ]
    },
    "advice": [
      "建立固定交付、反馈和变现路径"
    ],
    "prohibitions": [
      "不能只见食伤与财就断发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 67,
        "section": "食伤生财与食神泄秀"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：生用、泄用结构做功"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "work_combine_use",
    "title": "合用：通过连接、协议和资源绑定取得目标",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "spouse",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "合用",
      "合作",
      "签约",
      "客户",
      "伴侣"
    ],
    "trigger": {
      "featuresAny": [
        "合用",
        "合财",
        "合官",
        "合杀"
      ],
      "relationsAny": [
        "合",
        "六合",
        "天干五合"
      ]
    },
    "requires": [
      "合的双方真实存在、归属明确、合后目标仍可用"
    ],
    "weakeningConditions": [
      "争合、合绊、合而不化、目标被他人占有或合后失去功能"
    ],
    "imagery": {
      "core": [
        "通过合作、协议、关系、平台或资源整合获得目标"
      ],
      "positive": [
        "可形成签约、合作、关系连接和共同推进"
      ],
      "negative": [
        "也可能因承诺和人情产生合绊与依赖"
      ],
      "realityChecks": [
        "现实中是否通过合作方、客户、伴侣或平台获得机会"
      ]
    },
    "advice": [
      "先写清合作边界与成果归属"
    ],
    "prohibitions": [
      "不能只见合就断得到、结婚或升职"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 65,
        "section": "合财合官"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：合用结构做功"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "work_storage_use",
    "title": "墓库用：资源储存、打开、收纳与释放",
    "category": "work_method",
    "domains": [
      "wealth",
      "career",
      "property",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "墓库",
      "开库",
      "房产",
      "库存",
      "隐藏资源"
    ],
    "trigger": {
      "featuresAny": [
        "墓库",
        "开库",
        "闭库",
        "入墓"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ]
    },
    "requires": [
      "必须确认库中所藏、开库工具、开后是释放还是收走"
    ],
    "weakeningConditions": [
      "把所有辰戌丑未都当库、忽略藏干与归属、只见冲就断开库"
    ],
    "imagery": {
      "core": [
        "资源、人物或能力处于储存、封闭、释放或重新归集状态"
      ],
      "positive": [
        "条件合适可表现为资源释放、资产盘活或隐藏能力被调用"
      ],
      "negative": [
        "条件不合适可能只是封闭、收纳、延迟或资源被带走"
      ],
      "realityChecks": [
        "现实中是否出现资产、库存、资质、旧项目或家族资源被重新启用"
      ]
    },
    "advice": [
      "先核对库中具体内容，再判断冲合的方向"
    ],
    "prohibitions": [
      "不能只见墓库冲刑就断发财、死亡或灾祸"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 23,
        "section": "墓库"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 7,
        "section": "目录：墓库高级运用"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "work_hidden_stem_activation",
    "title": "藏干透出或被岁运引动后作用增强",
    "category": "work_method",
    "domains": [
      "general",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "藏干",
      "透出",
      "出现",
      "引动"
    ],
    "trigger": {
      "featuresAny": [
        "藏干",
        "透干",
        "翻天",
        "见根"
      ]
    },
    "requires": [
      "确认藏干确实存在、透出年份正确、与原局有承接"
    ],
    "weakeningConditions": [
      "只凭藏干存在就当作已经做功、透出后被合绊或无根"
    ],
    "imagery": {
      "core": [
        "原本隐性的角色、资源或关系在岁运中变得可见和可操作"
      ],
      "positive": [
        "可表现为隐藏机会、人物或能力浮出水面"
      ],
      "negative": [
        "也可能把原局潜在矛盾带到现实层面"
      ],
      "realityChecks": [
        "现实中是否有原本不明显的人事、技能或资源突然被提起"
      ]
    },
    "advice": [
      "区分“出现”与“真正取得”"
    ],
    "prohibitions": [
      "不能把所有藏干都当成现实中已经发生的事"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 69,
        "section": "藏干出来时做工"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "palace_year_foundation",
    "title": "年柱：早年、根基与外层家庭背景",
    "category": "palace",
    "domains": [
      "parents",
      "fortune",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "candidate",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "父母",
      "早年",
      "家庭",
      "祖上"
    ],
    "trigger": {
      "featuresAny": [
        "年柱",
        "年支",
        "年干"
      ]
    },
    "requires": [
      "必须与人物星、十神和具体关系共同使用"
    ],
    "weakeningConditions": [
      "只凭年柱一字直接断父母事件"
    ],
    "imagery": {
      "core": [
        "更偏早年环境、家族根基、外部背景与远层关系"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "相关关系是否主要落在早年、家族或外部环境"
      ]
    },
    "advice": [
      "把年柱当背景，不替代人物星判断"
    ],
    "prohibitions": [
      "不能单凭年柱断父亲、母亲吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 64,
        "section": "家里外边与宫位"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "palace_month_environment",
    "title": "月柱：成长秩序、事业环境与父母承接",
    "category": "palace",
    "domains": [
      "parents",
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "candidate",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "月令",
      "事业环境",
      "父母",
      "成长"
    ],
    "trigger": {
      "featuresAny": [
        "月柱",
        "月支",
        "月干",
        "月令"
      ]
    },
    "requires": [
      "月令与月柱角色要分开，结合十神和关系"
    ],
    "weakeningConditions": [
      "只凭月柱直接断职业或父母事件"
    ],
    "imagery": {
      "core": [
        "更偏成长环境、工作学习秩序、社会规则和近层家庭承接"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "相关主题是否集中在工作学习环境、父母要求或组织规则"
      ]
    },
    "advice": [
      "月柱被岁运触发时优先观察环境和规则变化"
    ],
    "prohibitions": [
      "不能把月柱所有变化都解释成事业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 65,
        "section": "看命顺序与月上"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "palace_day_self_spouse",
    "title": "日柱与日支：自身、亲密关系和合作落点",
    "category": "palace",
    "domains": [
      "self",
      "spouse",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "夫妻宫",
      "日支",
      "婚姻",
      "合作"
    ],
    "trigger": {
      "featuresAny": [
        "日柱",
        "日支",
        "夫妻宫"
      ]
    },
    "requires": [
      "必须结合日主、配偶星和实际作用关系"
    ],
    "weakeningConditions": [
      "只见日支冲合就直接断婚变"
    ],
    "imagery": {
      "core": [
        "日柱更贴近命主自身状态，日支常作为亲密关系与合作模式的重要落点"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "日支被岁运引动时，现实中是否出现关系、合作或自我状态变化"
      ]
    },
    "advice": [
      "优先核对关系边界和双方承载能力"
    ],
    "prohibitions": [
      "日支被动不自动等于结婚、离婚或同居"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 192,
        "section": "定夫妻星与家里财官"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "palace_hour_output_result",
    "title": "时柱：执行、成果、后期规划与子女层",
    "category": "palace",
    "domains": [
      "children",
      "career",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "candidate",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "时柱",
      "子女",
      "成果",
      "后期"
    ],
    "trigger": {
      "featuresAny": [
        "时柱",
        "时支",
        "时干"
      ]
    },
    "requires": [
      "结合食伤、子女星、做工和年龄阶段"
    ],
    "weakeningConditions": [
      "把所有时柱触发都解释成子女"
    ],
    "imagery": {
      "core": [
        "更偏执行结果、项目后续、晚期规划、作品或子女层面"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中是否落在执行、成果、后续安排或子女事务"
      ]
    },
    "advice": [
      "区分成果层与子女层，不强行二选一"
    ],
    "prohibitions": [
      "时柱不自动等于子女或晚年事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 74,
        "section": "日落归时"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "spouse_gender_primary_star",
    "title": "配偶星按性别确定主要参考，但不单独定人",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 96,
    "gender": "all",
    "queryKeywords": [
      "配偶星",
      "妻星",
      "夫星",
      "对象"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星",
        "夫妻星",
        "财星",
        "官杀"
      ]
    },
    "requires": [
      "男命财星、女命官杀只是主要参考，还需日支、来源、强弱与岁运"
    ],
    "weakeningConditions": [
      "星过弱、被制、多人多源、宫位无承接"
    ],
    "imagery": {
      "core": [
        "配偶相关人物与关系责任由主参考星提供线索"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中对象特征是否与对应十神的责任、资源或规则主题有关"
      ]
    },
    "advice": [
      "不要只凭一颗星选择对象或判断婚期"
    ],
    "prohibitions": [
      "不能把男命官杀或女命财星默认当配偶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 192,
        "section": "定夫妻星"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 24,
        "section": "六亲基本原则"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "spouse_star_and_palace",
    "title": "感情判断必须同时检查配偶星与日支",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 95,
    "gender": "all",
    "queryKeywords": [
      "感情年份",
      "结婚",
      "夫妻宫"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "日支",
        "配偶星"
      ]
    },
    "requires": [
      "星说明人物与关系资源，宫位说明关系落点与互动模式"
    ],
    "weakeningConditions": [
      "只动星不动宫、只动宫不见星、现实阶段不匹配"
    ],
    "imagery": {
      "core": [
        "星与宫同时被承接时，关系议题更容易从想法进入现实"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "是否同时出现对象线索、稳定互动与关系边界变化"
      ]
    },
    "advice": [
      "同时观察人物是否出现和关系是否能落地"
    ],
    "prohibitions": [
      "单纯冲合日支不能直接定恋爱或婚变"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 192,
        "section": "定夫妻星"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 204,
        "section": "结婚流年"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "spouse_hidden_star_activation",
    "title": "配偶星藏支时需透出、得根或被引动",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "藏干",
      "桃花",
      "对象出现",
      "配偶星透出"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星藏干",
        "藏干透出",
        "星在库中"
      ]
    },
    "requires": [
      "确认配偶星确实藏于原局且岁运透出或引动"
    ],
    "weakeningConditions": [
      "透出后无根、被合走、被比劫争夺或宫位无承接"
    ],
    "imagery": {
      "core": [
        "隐性的关系需求、对象线索或责任在岁运中变得可见"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中是否从无明确对象转为出现可持续接触的人"
      ]
    },
    "advice": [
      "观察持续互动，不把短暂出现直接定为正缘"
    ],
    "prohibitions": [
      "藏干透出不自动等于结婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 189,
        "section": "库中财官出来桃花"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 204,
        "section": "星在库中透出的岁运"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "spouse_timing_multi_condition",
    "title": "婚恋应期需星、宫、承载与大运背景汇合",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "multiYear"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 94,
    "gender": "all",
    "queryKeywords": [
      "哪几年有感情",
      "结婚应期",
      "正缘"
    ],
    "trigger": {
      "featuresAny": [
        "结婚应期",
        "配偶星",
        "夫妻宫",
        "立住"
      ]
    },
    "requires": [
      "至少具备配偶星出现或增强、日支关系被触发、大运承接和双方可持续性中的两到三项"
    ],
    "weakeningConditions": [
      "只有桃花字、只有一个冲合、年龄与现实不匹配"
    ],
    "imagery": {
      "core": [
        "关系机会从心理需求转为现实接触、确认或承诺的概率提高"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中是否有稳定接触、双方投入、关系定义和现实安排"
      ]
    },
    "advice": [
      "先验证持续性和现实条件，再讨论承诺"
    ],
    "prohibitions": [
      "不能仅凭子午卯酉、财官到或日支被冲就定婚期"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 199,
        "section": "结婚条件"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 204,
        "section": "结婚应期流年"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "spouse_peer_wealth_tension",
    "title": "男命比劫与财星冲突时先看资源和关系边界",
    "category": "relationship",
    "domains": [
      "spouse",
      "wealth",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "male",
    "queryKeywords": [
      "比劫见财",
      "感情竞争",
      "第三者"
    ],
    "trigger": {
      "tenGodsAll": [
        "比肩|劫财",
        "正财|偏财"
      ]
    },
    "requires": [
      "男命财星为关系主要参考且比劫真实参与争夺"
    ],
    "weakeningConditions": [
      "官杀约束比劫、食伤转化、财星稳定有根、现实关系边界清晰"
    ],
    "imagery": {
      "core": [
        "感情与资源分配、同辈竞争、个人主见可能互相牵动"
      ],
      "positive": [],
      "negative": [
        "可能出现关系中的比较、竞争或责任分配争议"
      ],
      "realityChecks": [
        "现实中是否存在朋友介入、工作资源冲突或双方边界不清"
      ]
    },
    "advice": [
      "把感情和金钱、朋友、合作的边界分开处理"
    ],
    "prohibitions": [
      "不能直接断第三者、离婚或被抢走对象"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 194,
        "section": "劫财见财看婚姻"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "spouse_output_source_ownership",
    "title": "食伤生财时检查财的来源和归属",
    "category": "relationship",
    "domains": [
      "spouse",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "感情来源",
      "共同项目"
    ],
    "trigger": {
      "featuresAny": [
        "食伤生财"
      ],
      "tenGodsAll": [
        "食神|伤官",
        "正财|偏财"
      ]
    },
    "requires": [
      "确认食伤与财真实相生、来源属于谁、是否有他人共同参与"
    ],
    "weakeningConditions": [
      "只是五行相生但无根、财星未被日主承接"
    ],
    "imagery": {
      "core": [
        "关系可能通过表达、作品、工作或共同事务建立，也可能与资源分配绑定"
      ],
      "positive": [],
      "negative": [
        "来源多人时，关系和利益边界更复杂"
      ],
      "realityChecks": [
        "现实中关系是否因工作、项目、消费或共同资源而建立"
      ]
    },
    "advice": [
      "先明确关系与利益是否绑定"
    ],
    "prohibitions": [
      "不能按食伤或财星数量直接断几次婚姻"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 195,
        "section": "食伤生财看婚姻"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "spouse_palace_activation_change",
    "title": "日支被引动代表关系模式变化，不预设吉凶",
    "category": "relationship",
    "domains": [
      "spouse",
      "self"
    ],
    "scopes": [
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "夫妻宫",
      "日支被冲",
      "感情变化"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫被引动",
        "日支被冲",
        "日支被合",
        "日支被刑",
        "日支被破"
      ]
    },
    "requires": [
      "说明是哪种关系、由哪一层触发、配偶星是否同时承接"
    ],
    "weakeningConditions": [
      "只有宫位被动而无人物星、现实没有关系场景"
    ],
    "imagery": {
      "core": [
        "亲密关系、合作方式或自身边界更容易发生调整"
      ],
      "positive": [
        "可表现为关系靠近、重新协商或合作模式改变"
      ],
      "negative": [
        "也可能只是关系压力、距离变化或自我状态改变"
      ],
      "realityChecks": [
        "现实中是否出现新关系、旧关系重谈或合作边界变化"
      ]
    },
    "advice": [
      "不要把“动”直接当“好”或“坏”"
    ],
    "prohibitions": [
      "不能仅凭日支被冲合断结婚、离婚或出轨"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 196,
        "section": "天干五合与宫位"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 204,
        "section": "引动宫位"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "transit_luck_background_year_trigger",
    "title": "大运定阶段，流年定触发",
    "category": "transit",
    "domains": [
      "general",
      "career",
      "spouse",
      "wealth"
    ],
    "scopes": [
      "luck",
      "year",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 96,
    "gender": "all",
    "queryKeywords": [
      "大运流年",
      "哪几年",
      "某年"
    ],
    "trigger": {
      "featuresAny": [
        "大运",
        "流年"
      ]
    },
    "requires": [
      "先确定目标年属于哪步大运，再看流年新增作用"
    ],
    "weakeningConditions": [
      "大运定位错误、交运年未分段、只看流年不看原局"
    ],
    "imagery": {
      "core": [
        "大运提供长期主题和可承载范围，流年决定当年哪部分被放大"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "同一流年在不同大运中现实表现是否明显不同"
      ]
    },
    "advice": [
      "年份比较时先按大运分组"
    ],
    "prohibitions": [
      "不能把流年一字直接等同全年事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "大运定事流年定应期"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "transit_original_vs_external",
    "title": "原局已有字与岁运新来字区分熟悉与外来",
    "category": "transit",
    "domains": [
      "general",
      "friends",
      "career",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "新机会",
      "旧问题",
      "外来"
    ],
    "trigger": {
      "featuresAny": [
        "原局有字",
        "原局无字",
        "外来字"
      ]
    },
    "requires": [
      "确认该字在原局是否真实存在、力量和位置"
    ],
    "weakeningConditions": [
      "只按字面熟悉/陌生，不看现实来源和承接"
    ],
    "imagery": {
      "core": [
        "原局已有的主题更像旧结构被放大，原局没有的主题更像新环境或新人物进入"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中是旧问题复现，还是新人物、新平台、新要求出现"
      ]
    },
    "advice": [
      "把“新来”当观察线索，不直接断欺骗或伤害"
    ],
    "prohibitions": [
      "不能把原局没有的字一概解释为骗子或灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "原局有的是认识、没有的是外来"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "transit_year_strength_from_natal",
    "title": "流年字的作用大小取决于原局根气与承接",
    "category": "transit",
    "domains": [
      "general"
    ],
    "scopes": [
      "year",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "流年力量",
      "为什么同年不同命"
    ],
    "trigger": {
      "featuresAny": [
        "流年字",
        "根气",
        "承接"
      ]
    },
    "requires": [
      "检查流年字在原局是否有根、有同类、有生扶或被制"
    ],
    "weakeningConditions": [
      "只按流年天干地支表面强弱判断"
    ],
    "imagery": {
      "core": [
        "同一流年字会因原局基础不同而呈现不同强度和领域"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中该主题是明显主线还是轻微背景"
      ]
    },
    "advice": [
      "把原局承接强弱写进年度结论"
    ],
    "prohibitions": [
      "不能用同一流年模板套所有命盘"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "流年字的力量"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "transit_all_layers_interact",
    "title": "流年同时检查原局和大运关系",
    "category": "transit",
    "domains": [
      "general"
    ],
    "scopes": [
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 92,
    "gender": "all",
    "queryKeywords": [
      "大运流年互动",
      "多层作用"
    ],
    "trigger": {
      "featuresAny": [
        "关系到原局",
        "关系到大运",
        "多层关系"
      ]
    },
    "requires": [
      "至少分别列出流年对原局和对大运的直接作用"
    ],
    "weakeningConditions": [
      "只看一个冲合、忽略天干地支另一半"
    ],
    "imagery": {
      "core": [
        "年度主线由原局承接、大运背景和流年新增作用共同形成"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中是否出现背景与触发同向或互相牵制"
      ]
    },
    "advice": [
      "先写背景，再写新增，再写落点"
    ],
    "prohibitions": [
      "不能把大运和流年所有关系简单相加"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "流年与大运、原局都发生关系"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "transit_repeated_activation",
    "title": "多层重复激活提高主题优先级",
    "category": "transit",
    "domains": [
      "general",
      "career",
      "spouse",
      "wealth"
    ],
    "scopes": [
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "伏吟",
      "重复",
      "多层激活"
    ],
    "trigger": {
      "featuresAny": [
        "重复激活",
        "伏吟",
        "同字重复",
        "同一宫位多层触发"
      ]
    },
    "requires": [
      "重复必须落在同一对象、同一宫位或同一做功链"
    ],
    "weakeningConditions": [
      "只是相同五行但落点不同、存在强反证或被冲散"
    ],
    "imagery": {
      "core": [
        "同一主题从背景进入现实执行的概率提高"
      ],
      "positive": [],
      "negative": [
        "同类机会与压力可能同时加重"
      ],
      "realityChecks": [
        "现实中同一问题是否在多个时间层连续出现"
      ]
    },
    "advice": [
      "集中处理一条主线，避免多线消耗"
    ],
    "prohibitions": [
      "重复不自动等于事情必然发生"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 244,
        "section": "流年与各字发生关系"
      },
      {
        "sourceId": "system_synthesis",
        "section": "多层激活"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "transit_month_landing",
    "title": "流月是短期落点，不改写长期底色",
    "category": "transit",
    "domains": [
      "general"
    ],
    "scopes": [
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "哪个月",
      "流月",
      "月份"
    ],
    "trigger": {
      "featuresAny": [
        "流月",
        "节气月"
      ]
    },
    "requires": [
      "流月必须放在原局、大运、流年背景中解释"
    ],
    "weakeningConditions": [
      "脱离流年大运单独断月、把公历月或农历月当节气月"
    ],
    "imagery": {
      "core": [
        "流月更适合定位短期集中、推进、变化和验证窗口"
      ],
      "positive": [],
      "negative": [],
      "realityChecks": [
        "现实中当月是否比全年其他月份更集中出现同类主题"
      ]
    },
    "advice": [
      "月度建议以节奏安排和风险管理为主"
    ],
    "prohibitions": [
      "不能用一个流月推翻全年和原局结论"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "流月层级"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "transit_transition_segment",
    "title": "交运年旧运新运分别分析",
    "category": "transit",
    "domains": [
      "general"
    ],
    "scopes": [
      "year",
      "month"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 98,
    "gender": "all",
    "queryKeywords": [
      "交运",
      "换大运",
      "转折"
    ],
    "trigger": {
      "featuresAny": [
        "交运年",
        "换大运",
        "脱运"
      ]
    },
    "requires": [
      "交运日期与前后大运必须由排盘引擎提供"
    ],
    "weakeningConditions": [
      "不知道交运月份、将两运同时用于全年"
    ],
    "imagery": {
      "core": [
        "全年可能呈现旧阶段收尾与新阶段启动的双重节奏"
      ],
      "positive": [],
      "negative": [
        "前后阶段主题不同，现实感受可能反复或明显转向"
      ],
      "realityChecks": [
        "交运前后现实主题是否有清晰变化"
      ]
    },
    "advice": [
      "重大决策按交运前后分别评估"
    ],
    "prohibitions": [
      "不能用两步大运的所有利好和风险同时支持一个结论"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 229,
        "section": "男怕交运女怕脱运"
      },
      {
        "sourceId": "system_synthesis",
        "section": "交运分段"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "element_wood_environment",
    "title": "木象先看生长环境、根、水、火与季节",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "木",
      "甲木",
      "乙木",
      "成长",
      "教育"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ]
    },
    "requires": [
      "区分活木、干木、湿木、死木及季节环境"
    ],
    "weakeningConditions": [
      "只见木就断教育、林业或仁慈"
    ],
    "imagery": {
      "core": [
        "木更强调生长、方向、规划、连接和持续发展"
      ],
      "positive": [
        "环境合适时表现为成长、扩展、教育、设计与组织能力"
      ],
      "negative": [
        "环境不合时可能方向不稳、受压、难以落地或频繁换环境"
      ],
      "realityChecks": [
        "现实中是否需要平台、资源、规则或空间才能发挥"
      ]
    },
    "advice": [
      "先改善成长条件，再追求扩张"
    ],
    "prohibitions": [
      "木的职业映射只能作候选"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 253,
        "section": "木的像法"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 256,
        "section": "干木湿木"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "element_metal_refinement",
    "title": "金象先看是否需要火炼、木显价值或水润",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "金旺",
      "庚金",
      "辛金",
      "技术",
      "金融"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ]
    },
    "requires": [
      "结合季节、燥湿、强弱与火木水的实际作用"
    ],
    "weakeningConditions": [
      "金旺就机械地说喜火水木、不看制过与寒暖"
    ],
    "imagery": {
      "core": [
        "金更强调规则、判断、切割、技术、品质与执行标准"
      ],
      "positive": [
        "适度火炼、木为目标、水为流通时可体现专业和价值"
      ],
      "negative": [
        "制过或寒湿失衡时可能过硬、过冷、反复消耗"
      ],
      "realityChecks": [
        "现实中是否擅长标准、分析、技术、金融或质量控制"
      ]
    },
    "advice": [
      "根据实际结构选择“炼、润、耗、泄”，不要一概补火"
    ],
    "prohibitions": [
      "不能仅凭金旺确定喜用或职业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 259,
        "section": "金的像法"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "element_water_flow",
    "title": "水象先看流动、出口、控制与源头",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "水旺",
      "壬水",
      "癸水",
      "数据",
      "流通"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ]
    },
    "requires": [
      "检查水有源、能否生木、是否需土制或金生"
    ],
    "weakeningConditions": [
      "只见水就断聪明、桃花、物流或玄学"
    ],
    "imagery": {
      "core": [
        "水更强调流动、信息、思考、变化、连接和资源周转"
      ],
      "positive": [
        "有出口和控制时可表现为智慧、传播、数据、运输和流通"
      ],
      "negative": [
        "无出口或过弱时可能迷茫、漂移、资源难沉淀"
      ],
      "realityChecks": [
        "现实中是否长期处理信息、流通、跨区域或复杂变化"
      ]
    },
    "advice": [
      "建立目标和沉淀机制，避免只流动不积累"
    ],
    "prohibitions": [
      "不能按水的多少直接断财富或健康"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 258,
        "section": "水的像法"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "element_fire_warm_refine",
    "title": "火象先看温暖、照明、炼化与过热",
    "category": "element",
    "domains": [
      "self",
      "career",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "火旺",
      "丙火",
      "丁火",
      "传媒",
      "教育"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ]
    },
    "requires": [
      "结合季节、强弱、是否炼金、暖局或受水调节"
    ],
    "weakeningConditions": [
      "只见火就断文化、传媒、教育或名声"
    ],
    "imagery": {
      "core": [
        "火更强调目标、可见度、动力、传播、规则和转化"
      ],
      "positive": [
        "适度时可带来行动、表达、温暖、教育和专业炼化"
      ],
      "negative": [
        "过旺或无承接时可能急躁、过热、消耗和目标过强"
      ],
      "realityChecks": [
        "现实中是否需要曝光、领导、传播或快速行动"
      ]
    },
    "advice": [
      "控制节奏与热度，把目标转成可持续流程"
    ],
    "prohibitions": [
      "不能按火旺直接断具体疾病或官位"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 260,
        "section": "火的像法"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "element_earth_bearing",
    "title": "土象先看承载、生长、库藏与堵塞",
    "category": "element",
    "domains": [
      "career",
      "wealth",
      "property",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "土旺",
      "戊土",
      "己土",
      "房产",
      "管理"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ]
    },
    "requires": [
      "区分戊己、燥湿、是否生金、长木、克水或作为墓库"
    ],
    "weakeningConditions": [
      "只见土就断房地产、稳定或脾胃"
    ],
    "imagery": {
      "core": [
        "土更强调承载、平台、资源沉淀、服务和边界"
      ],
      "positive": [
        "条件合适时可表现为组织、建设、管理、资产与长期承载"
      ],
      "negative": [
        "过重或失衡时可能阻塞、负担、保守或替别人承载"
      ],
      "realityChecks": [
        "现实中是否承担平台、管理、资产、后勤或建设责任"
      ]
    },
    "advice": [
      "明确承载对象和边界，避免过度兜底"
    ],
    "prohibitions": [
      "不能仅凭土多确定职业或健康"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 257,
        "section": "土的像法"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "career_object_and_method",
    "title": "职业取象同时看目标对象与取得方式",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "职业",
      "行业",
      "适合做什么",
      "技术还是管理"
    ],
    "trigger": {
      "featuresAny": [
        "职业取象",
        "财官",
        "做工",
        "行业"
      ]
    },
    "requires": [
      "先看所用财官或目标五行，再看命主通过印、食伤、比劫、制、合、生化何种方式取得"
    ],
    "weakeningConditions": [
      "只凭一个五行或一个十神锁定唯一职业"
    ],
    "imagery": {
      "core": [
        "职业方向由“做什么”与“怎么做”两部分共同决定"
      ],
      "positive": [
        "可区分技术、管理、销售、组织、独立经营或体力执行等工作方式"
      ],
      "negative": [
        "忽略层次和现实技能时容易把古代行业机械套到现代"
      ],
      "realityChecks": [
        "现实职业是否同时符合目标行业和工作方式"
      ]
    },
    "advice": [
      "把行业候选与已有技能、学历、地区机会交叉验证"
    ],
    "prohibitions": [
      "职业规则只能给方向候选，不能锁定具体单位和职位"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 272,
        "section": "职业取像"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 275,
        "section": "行业的界定"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "career_output_skill",
    "title": "食伤做工偏技术、表达、作品与服务",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "技术",
      "销售",
      "老师",
      "表达",
      "作品"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神",
        "伤官"
      ],
      "featuresAny": [
        "食伤做工"
      ]
    },
    "requires": [
      "食伤需要有成果、财星或官杀对象承接"
    ],
    "weakeningConditions": [
      "食伤被强印压制、输出无结果、职业现实不匹配"
    ],
    "imagery": {
      "core": [
        "更适合通过技术、表达、教学、设计、咨询、销售或作品获得价值"
      ],
      "positive": [],
      "negative": [
        "层次不足时可能只表现为口才、临时输出或频繁换方向"
      ],
      "realityChecks": [
        "现实中是否靠专业输出而非单纯职位获得认可"
      ]
    },
    "advice": [
      "持续积累作品、案例和可验证成果"
    ],
    "prohibitions": [
      "不能仅凭食伤确定老师、销售或艺术家"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 273,
        "section": "食伤做工职业取像"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "safe"
  },
  {
    "id": "career_resource_support",
    "title": "印星做工偏学习、资质、平台与组织支持",
    "category": "career",
    "domains": [
      "career",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "印星",
      "学历",
      "证书",
      "后台",
      "管理支持"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印",
        "偏印"
      ],
      "featuresAny": [
        "印做工"
      ]
    },
    "requires": [
      "印必须服务于官、日主、知识或平台承接"
    ],
    "weakeningConditions": [
      "印过旺无输出、财破印、现实无资质平台"
    ],
    "imagery": {
      "core": [
        "工作方式偏学习、研究、证照、后台、管理支持和专业服务"
      ],
      "positive": [],
      "negative": [
        "也可能准备多、行动慢或依赖组织"
      ],
      "realityChecks": [
        "现实中是否通过证书、知识、平台或导师获得机会"
      ]
    },
    "advice": [
      "把知识转成成果，不停留在证书本身"
    ],
    "prohibitions": [
      "不能仅凭印星锁定公务员、教师或医生"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": 273,
        "section": "印做工职业取像"
      }
    ],
    "researchOnly": false,
    "allowInUserAnswer": true,
    "module": "core",
    "verificationStatus": "confirmed",
    "riskTier": "caution"
  },
  {
    "id": "tg_bijian_year_position",
    "title": "比肩在年柱：外层背景中的自我、同辈、独立判断与边界",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认比肩确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "比肩的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，自主、坚持、并肩合作会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，固执、同质竞争、资源分散也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "合作前明确分工，保留独立负责的空间"
    ],
    "prohibitions": [
      "不能只因比肩在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_bijian_month_position",
    "title": "比肩在月柱：主要环境中的自我、同辈、独立判断与边界",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认比肩确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "比肩的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，自主、坚持、并肩合作会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，固执、同质竞争、资源分散也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "合作前明确分工，保留独立负责的空间"
    ],
    "prohibitions": [
      "不能只因比肩在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_bijian_day_position",
    "title": "比肩在日柱：核心落点中的自我、同辈、独立判断与边界",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认比肩确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "比肩的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，自主、坚持、并肩合作会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，固执、同质竞争、资源分散也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "合作前明确分工，保留独立负责的空间"
    ],
    "prohibitions": [
      "不能只因比肩在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_bijian_hour_position",
    "title": "比肩在时柱：结果与后续中的自我、同辈、独立判断与边界",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认比肩确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "比肩的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，自主、坚持、并肩合作会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，固执、同质竞争、资源分散也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "合作前明确分工，保留独立负责的空间"
    ],
    "prohibitions": [
      "不能只因比肩在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_bijian_strong_state",
    "title": "比肩偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "比肩旺",
        "比肩强",
        "比肩成势",
        "比肩多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "比肩的自我、同辈、独立判断与边界成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，自主、坚持、并肩合作可形成优势"
      ],
      "negative": [
        "失衡时更容易出现固执、同质竞争、资源分散"
      ],
      "realityChecks": [
        "现实中是否更依赖自己判断，并重视平等与边界"
      ]
    },
    "advice": [
      "合作前明确分工，保留独立负责的空间"
    ],
    "prohibitions": [
      "不能仅凭比肩数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_bijian_controlled_state",
    "title": "比肩受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ],
      "featuresAny": [
        "比肩受制",
        "比肩弱",
        "比肩不透",
        "比肩入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "比肩代表的自我、同辈、独立判断与边界不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，自主、坚持、并肩合作难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在自我、同辈、独立判断与边界相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把比肩弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "比肩类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "比肩类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_jiecai_year_position",
    "title": "劫财在年柱：外层背景中的行动、竞争、同辈动员与资源重新分配",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认劫财确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "劫财的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，果断、动员力、敢于争取会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，冲动、利益摩擦、人情消耗也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "涉及资金和利益时先书面约定"
    ],
    "prohibitions": [
      "不能只因劫财在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_jiecai_month_position",
    "title": "劫财在月柱：主要环境中的行动、竞争、同辈动员与资源重新分配",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认劫财确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "劫财的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，果断、动员力、敢于争取会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，冲动、利益摩擦、人情消耗也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "涉及资金和利益时先书面约定"
    ],
    "prohibitions": [
      "不能只因劫财在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_jiecai_day_position",
    "title": "劫财在日柱：核心落点中的行动、竞争、同辈动员与资源重新分配",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认劫财确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "劫财的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，果断、动员力、敢于争取会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，冲动、利益摩擦、人情消耗也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "涉及资金和利益时先书面约定"
    ],
    "prohibitions": [
      "不能只因劫财在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_jiecai_hour_position",
    "title": "劫财在时柱：结果与后续中的行动、竞争、同辈动员与资源重新分配",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认劫财确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "劫财的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，果断、动员力、敢于争取会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，冲动、利益摩擦、人情消耗也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "涉及资金和利益时先书面约定"
    ],
    "prohibitions": [
      "不能只因劫财在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_jiecai_strong_state",
    "title": "劫财偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "劫财旺",
        "劫财强",
        "劫财成势",
        "劫财多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "劫财的行动、竞争、同辈动员与资源重新分配成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，果断、动员力、敢于争取可形成优势"
      ],
      "negative": [
        "失衡时更容易出现冲动、利益摩擦、人情消耗"
      ],
      "realityChecks": [
        "现实中是否常通过朋友同辈获得机会，也容易发生分配争议"
      ]
    },
    "advice": [
      "涉及资金和利益时先书面约定"
    ],
    "prohibitions": [
      "不能仅凭劫财数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_jiecai_controlled_state",
    "title": "劫财受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ],
      "featuresAny": [
        "劫财受制",
        "劫财弱",
        "劫财不透",
        "劫财入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "劫财代表的行动、竞争、同辈动员与资源重新分配不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，果断、动员力、敢于争取难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在行动、竞争、同辈动员与资源重新分配相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把劫财弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-44",
        "section": "劫财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 22,
        "section": "劫财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengyin_year_position",
    "title": "正印在年柱：外层背景中的学习、保护、规则承接与正式支持",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认正印确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正印的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，稳定、耐心、重信誉和资质会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，依赖、准备过多、行动偏慢也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把学习及时转成成果和交付"
    ],
    "prohibitions": [
      "不能只因正印在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengyin_month_position",
    "title": "正印在月柱：主要环境中的学习、保护、规则承接与正式支持",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认正印确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正印的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，稳定、耐心、重信誉和资质会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，依赖、准备过多、行动偏慢也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把学习及时转成成果和交付"
    ],
    "prohibitions": [
      "不能只因正印在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengyin_day_position",
    "title": "正印在日柱：核心落点中的学习、保护、规则承接与正式支持",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认正印确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正印的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，稳定、耐心、重信誉和资质会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，依赖、准备过多、行动偏慢也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把学习及时转成成果和交付"
    ],
    "prohibitions": [
      "不能只因正印在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengyin_hour_position",
    "title": "正印在时柱：结果与后续中的学习、保护、规则承接与正式支持",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认正印确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正印的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，稳定、耐心、重信誉和资质会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，依赖、准备过多、行动偏慢也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把学习及时转成成果和交付"
    ],
    "prohibitions": [
      "不能只因正印在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengyin_strong_state",
    "title": "正印偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "正印旺",
        "正印强",
        "正印成势",
        "正印多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "正印的学习、保护、规则承接与正式支持成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，稳定、耐心、重信誉和资质可形成优势"
      ],
      "negative": [
        "失衡时更容易出现依赖、准备过多、行动偏慢"
      ],
      "realityChecks": [
        "现实中是否重视证照、资料、制度与长辈支持"
      ]
    },
    "advice": [
      "把学习及时转成成果和交付"
    ],
    "prohibitions": [
      "不能仅凭正印数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengyin_controlled_state",
    "title": "正印受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ],
      "featuresAny": [
        "正印受制",
        "正印弱",
        "正印不透",
        "正印入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "正印代表的学习、保护、规则承接与正式支持不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，稳定、耐心、重信誉和资质难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在学习、保护、规则承接与正式支持相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把正印弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "正印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 18,
        "section": "正印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_pianyin_year_position",
    "title": "偏印在年柱：外层背景中的研究、洞察、筛选与非常规理解",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认偏印确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏印的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，敏感、策略、独立研究会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，孤立、想法跳跃、输出不稳定也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立固定输出和验证机制"
    ],
    "prohibitions": [
      "不能只因偏印在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_pianyin_month_position",
    "title": "偏印在月柱：主要环境中的研究、洞察、筛选与非常规理解",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认偏印确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏印的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，敏感、策略、独立研究会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，孤立、想法跳跃、输出不稳定也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立固定输出和验证机制"
    ],
    "prohibitions": [
      "不能只因偏印在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_pianyin_day_position",
    "title": "偏印在日柱：核心落点中的研究、洞察、筛选与非常规理解",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认偏印确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏印的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，敏感、策略、独立研究会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，孤立、想法跳跃、输出不稳定也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立固定输出和验证机制"
    ],
    "prohibitions": [
      "不能只因偏印在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_pianyin_hour_position",
    "title": "偏印在时柱：结果与后续中的研究、洞察、筛选与非常规理解",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认偏印确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏印的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，敏感、策略、独立研究会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，孤立、想法跳跃、输出不稳定也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立固定输出和验证机制"
    ],
    "prohibitions": [
      "不能只因偏印在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_pianyin_strong_state",
    "title": "偏印偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "偏印旺",
        "偏印强",
        "偏印成势",
        "偏印多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "偏印的研究、洞察、筛选与非常规理解成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，敏感、策略、独立研究可形成优势"
      ],
      "negative": [
        "失衡时更容易出现孤立、想法跳跃、输出不稳定"
      ],
      "realityChecks": [
        "现实中是否擅长处理复杂或非标准问题"
      ]
    },
    "advice": [
      "建立固定输出和验证机制"
    ],
    "prohibitions": [
      "不能仅凭偏印数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_pianyin_controlled_state",
    "title": "偏印受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ],
      "featuresAny": [
        "偏印受制",
        "偏印弱",
        "偏印不透",
        "偏印入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "偏印代表的研究、洞察、筛选与非常规理解不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，敏感、策略、独立研究难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在研究、洞察、筛选与非常规理解相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把偏印弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "47-49",
        "section": "偏印类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 19,
        "section": "偏印类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shishen_year_position",
    "title": "食神在年柱：外层背景中的温和输出、技能、作品与生活节奏",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认食神确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "食神的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，表达自然、服务意识、持续产出会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，安逸、节奏松散、回避压力也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "保持稳定节奏并设置明确交付"
    ],
    "prohibitions": [
      "不能只因食神在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shishen_month_position",
    "title": "食神在月柱：主要环境中的温和输出、技能、作品与生活节奏",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认食神确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "食神的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，表达自然、服务意识、持续产出会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，安逸、节奏松散、回避压力也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "保持稳定节奏并设置明确交付"
    ],
    "prohibitions": [
      "不能只因食神在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shishen_day_position",
    "title": "食神在日柱：核心落点中的温和输出、技能、作品与生活节奏",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认食神确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "食神的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，表达自然、服务意识、持续产出会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，安逸、节奏松散、回避压力也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "保持稳定节奏并设置明确交付"
    ],
    "prohibitions": [
      "不能只因食神在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shishen_hour_position",
    "title": "食神在时柱：结果与后续中的温和输出、技能、作品与生活节奏",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认食神确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "食神的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，表达自然、服务意识、持续产出会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，安逸、节奏松散、回避压力也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "保持稳定节奏并设置明确交付"
    ],
    "prohibitions": [
      "不能只因食神在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_shishen_strong_state",
    "title": "食神偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "食神旺",
        "食神强",
        "食神成势",
        "食神多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "食神的温和输出、技能、作品与生活节奏成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，表达自然、服务意识、持续产出可形成优势"
      ],
      "negative": [
        "失衡时更容易出现安逸、节奏松散、回避压力"
      ],
      "realityChecks": [
        "现实中是否通过技术、作品、照顾或服务体现价值"
      ]
    },
    "advice": [
      "保持稳定节奏并设置明确交付"
    ],
    "prohibitions": [
      "不能仅凭食神数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_shishen_controlled_state",
    "title": "食神受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ],
      "featuresAny": [
        "食神受制",
        "食神弱",
        "食神不透",
        "食神入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "食神代表的温和输出、技能、作品与生活节奏不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，表达自然、服务意识、持续产出难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在温和输出、技能、作品与生活节奏相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把食神弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "食神类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "22-23",
        "section": "食神类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shangguan_year_position",
    "title": "伤官在年柱：外层背景中的突破表达、创新、质疑与效率",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认伤官确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "伤官的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，反应快、创新、敢于改进会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，与规则摩擦、言语过直、变化过快也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "先确认目标和边界，再表达不同意见"
    ],
    "prohibitions": [
      "不能只因伤官在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shangguan_month_position",
    "title": "伤官在月柱：主要环境中的突破表达、创新、质疑与效率",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认伤官确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "伤官的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，反应快、创新、敢于改进会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，与规则摩擦、言语过直、变化过快也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "先确认目标和边界，再表达不同意见"
    ],
    "prohibitions": [
      "不能只因伤官在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shangguan_day_position",
    "title": "伤官在日柱：核心落点中的突破表达、创新、质疑与效率",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认伤官确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "伤官的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，反应快、创新、敢于改进会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，与规则摩擦、言语过直、变化过快也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "先确认目标和边界，再表达不同意见"
    ],
    "prohibitions": [
      "不能只因伤官在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_shangguan_hour_position",
    "title": "伤官在时柱：结果与后续中的突破表达、创新、质疑与效率",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认伤官确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "伤官的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，反应快、创新、敢于改进会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，与规则摩擦、言语过直、变化过快也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "先确认目标和边界，再表达不同意见"
    ],
    "prohibitions": [
      "不能只因伤官在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_shangguan_strong_state",
    "title": "伤官偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "伤官旺",
        "伤官强",
        "伤官成势",
        "伤官多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "伤官的突破表达、创新、质疑与效率成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，反应快、创新、敢于改进可形成优势"
      ],
      "negative": [
        "失衡时更容易出现与规则摩擦、言语过直、变化过快"
      ],
      "realityChecks": [
        "现实中是否常发现制度漏洞并提出不同方案"
      ]
    },
    "advice": [
      "先确认目标和边界，再表达不同意见"
    ],
    "prohibitions": [
      "不能仅凭伤官数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_shangguan_controlled_state",
    "title": "伤官受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "伤官受制",
        "伤官弱",
        "伤官不透",
        "伤官入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "伤官代表的突破表达、创新、质疑与效率不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，反应快、创新、敢于改进难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在突破表达、创新、质疑与效率相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把伤官弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "53-55",
        "section": "伤官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "23-24",
        "section": "伤官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengcai_year_position",
    "title": "正财在年柱：外层背景中的稳定资源、责任、预算与长期经营",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认正财确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正财的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，务实、重兑现、持续积累会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，过度计较、受现实牵制、保守也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把责任分层，避免所有现实压力一人承担"
    ],
    "prohibitions": [
      "不能只因正财在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengcai_month_position",
    "title": "正财在月柱：主要环境中的稳定资源、责任、预算与长期经营",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认正财确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正财的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，务实、重兑现、持续积累会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，过度计较、受现实牵制、保守也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把责任分层，避免所有现实压力一人承担"
    ],
    "prohibitions": [
      "不能只因正财在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengcai_day_position",
    "title": "正财在日柱：核心落点中的稳定资源、责任、预算与长期经营",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认正财确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正财的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，务实、重兑现、持续积累会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，过度计较、受现实牵制、保守也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把责任分层，避免所有现实压力一人承担"
    ],
    "prohibitions": [
      "不能只因正财在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengcai_hour_position",
    "title": "正财在时柱：结果与后续中的稳定资源、责任、预算与长期经营",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认正财确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正财的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，务实、重兑现、持续积累会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，过度计较、受现实牵制、保守也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把责任分层，避免所有现实压力一人承担"
    ],
    "prohibitions": [
      "不能只因正财在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengcai_strong_state",
    "title": "正财偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "正财旺",
        "正财强",
        "正财成势",
        "正财多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "正财的稳定资源、责任、预算与长期经营成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，务实、重兑现、持续积累可形成优势"
      ],
      "negative": [
        "失衡时更容易出现过度计较、受现实牵制、保守"
      ],
      "realityChecks": [
        "现实中是否重视固定收入、长期关系和可持续安排"
      ]
    },
    "advice": [
      "把责任分层，避免所有现实压力一人承担"
    ],
    "prohibitions": [
      "不能仅凭正财数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengcai_controlled_state",
    "title": "正财受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ],
      "featuresAny": [
        "正财受制",
        "正财弱",
        "正财不透",
        "正财入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "正财代表的稳定资源、责任、预算与长期经营不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，务实、重兑现、持续积累难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在稳定资源、责任、预算与长期经营相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把正财弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "正财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "正财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_piancai_year_position",
    "title": "偏财在年柱：外层背景中的流动资源、机会、人脉与多项选择",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认偏财确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏财的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，灵活、善于连接、把握机会会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，分散、追逐机会、边界模糊也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "机会先做风险和现金流筛选"
    ],
    "prohibitions": [
      "不能只因偏财在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_piancai_month_position",
    "title": "偏财在月柱：主要环境中的流动资源、机会、人脉与多项选择",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认偏财确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏财的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，灵活、善于连接、把握机会会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，分散、追逐机会、边界模糊也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "机会先做风险和现金流筛选"
    ],
    "prohibitions": [
      "不能只因偏财在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_piancai_day_position",
    "title": "偏财在日柱：核心落点中的流动资源、机会、人脉与多项选择",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认偏财确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏财的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，灵活、善于连接、把握机会会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，分散、追逐机会、边界模糊也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "机会先做风险和现金流筛选"
    ],
    "prohibitions": [
      "不能只因偏财在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_piancai_hour_position",
    "title": "偏财在时柱：结果与后续中的流动资源、机会、人脉与多项选择",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认偏财确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "偏财的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，灵活、善于连接、把握机会会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，分散、追逐机会、边界模糊也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "机会先做风险和现金流筛选"
    ],
    "prohibitions": [
      "不能只因偏财在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_piancai_strong_state",
    "title": "偏财偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "偏财旺",
        "偏财强",
        "偏财成势",
        "偏财多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "偏财的流动资源、机会、人脉与多项选择成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，灵活、善于连接、把握机会可形成优势"
      ],
      "negative": [
        "失衡时更容易出现分散、追逐机会、边界模糊"
      ],
      "realityChecks": [
        "现实中是否常从项目、人脉或临时机会获得资源"
      ]
    },
    "advice": [
      "机会先做风险和现金流筛选"
    ],
    "prohibitions": [
      "不能仅凭偏财数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_piancai_controlled_state",
    "title": "偏财受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "偏财受制",
        "偏财弱",
        "偏财不透",
        "偏财入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "偏财代表的流动资源、机会、人脉与多项选择不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，灵活、善于连接、把握机会难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在流动资源、机会、人脉与多项选择相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把偏财弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "45-47",
        "section": "偏财类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 21,
        "section": "偏财类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengguan_year_position",
    "title": "正官在年柱：外层背景中的秩序、责任、职位与正式身份",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认正官确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正官的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，自律、可靠、能在规则内承担会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，拘谨、压力、过度在意评价也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把外部要求转成可执行步骤"
    ],
    "prohibitions": [
      "不能只因正官在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengguan_month_position",
    "title": "正官在月柱：主要环境中的秩序、责任、职位与正式身份",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认正官确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正官的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，自律、可靠、能在规则内承担会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，拘谨、压力、过度在意评价也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把外部要求转成可执行步骤"
    ],
    "prohibitions": [
      "不能只因正官在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengguan_day_position",
    "title": "正官在日柱：核心落点中的秩序、责任、职位与正式身份",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认正官确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正官的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，自律、可靠、能在规则内承担会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，拘谨、压力、过度在意评价也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把外部要求转成可执行步骤"
    ],
    "prohibitions": [
      "不能只因正官在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_zhengguan_hour_position",
    "title": "正官在时柱：结果与后续中的秩序、责任、职位与正式身份",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认正官确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "正官的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，自律、可靠、能在规则内承担会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，拘谨、压力、过度在意评价也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "把外部要求转成可执行步骤"
    ],
    "prohibitions": [
      "不能只因正官在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengguan_strong_state",
    "title": "正官偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "正官旺",
        "正官强",
        "正官成势",
        "正官多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "正官的秩序、责任、职位与正式身份成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，自律、可靠、能在规则内承担可形成优势"
      ],
      "negative": [
        "失衡时更容易出现拘谨、压力、过度在意评价"
      ],
      "realityChecks": [
        "现实中是否重视正式流程、身份与责任评价"
      ]
    },
    "advice": [
      "把外部要求转成可执行步骤"
    ],
    "prohibitions": [
      "不能仅凭正官数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_zhengguan_controlled_state",
    "title": "正官受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ],
      "featuresAny": [
        "正官受制",
        "正官弱",
        "正官不透",
        "正官入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "正官代表的秩序、责任、职位与正式身份不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，自律、可靠、能在规则内承担难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在秩序、责任、职位与正式身份相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把正官弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "正官类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "19-20",
        "section": "正官类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_qisha_year_position",
    "title": "七杀在年柱：外层背景中的压力、竞争、执行、风险与强制变化",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "年柱",
      "早年环境"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "年柱",
        "year"
      ]
    },
    "requires": [
      "必须确认七杀确实落在年柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "七杀的主题更容易通过早年环境、家族根基、外部来源与远层关系表现"
      ],
      "positive": [
        "得用时，果断、抗压、危机处理会在外层背景层面更明显"
      ],
      "negative": [
        "过旺或受损时，紧张、冲突、过度防御也会通过外层背景层面显现"
      ],
      "realityChecks": [
        "核验早年环境、家族根基、外部来源与远层关系是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立风险预案，避免在压力下孤注一掷"
    ],
    "prohibitions": [
      "不能只因七杀在年柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_qisha_month_position",
    "title": "七杀在月柱：主要环境中的压力、竞争、执行、风险与强制变化",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "月柱",
      "成长秩序"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "月柱",
        "month"
      ]
    },
    "requires": [
      "必须确认七杀确实落在月柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "七杀的主题更容易通过成长秩序、父母承接、工作环境与社会接口表现"
      ],
      "positive": [
        "得用时，果断、抗压、危机处理会在主要环境层面更明显"
      ],
      "negative": [
        "过旺或受损时，紧张、冲突、过度防御也会通过主要环境层面显现"
      ],
      "realityChecks": [
        "核验成长秩序、父母承接、工作环境与社会接口是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立风险预案，避免在压力下孤注一掷"
    ],
    "prohibitions": [
      "不能只因七杀在月柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_qisha_day_position",
    "title": "七杀在日柱：核心落点中的压力、竞争、执行、风险与强制变化",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "日柱",
      "自我状态"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "日柱",
        "day"
      ]
    },
    "requires": [
      "必须确认七杀确实落在日柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "七杀的主题更容易通过自我状态、亲密关系、日常选择与直接承接表现"
      ],
      "positive": [
        "得用时，果断、抗压、危机处理会在核心落点层面更明显"
      ],
      "negative": [
        "过旺或受损时，紧张、冲突、过度防御也会通过核心落点层面显现"
      ],
      "realityChecks": [
        "核验自我状态、亲密关系、日常选择与直接承接是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立风险预案，避免在压力下孤注一掷"
    ],
    "prohibitions": [
      "不能只因七杀在日柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "tg_qisha_hour_position",
    "title": "七杀在时柱：结果与后续中的压力、竞争、执行、风险与强制变化",
    "category": "ten_god",
    "domains": [
      "self",
      "parents",
      "career",
      "spouse",
      "wealth",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "时柱",
      "执行结果"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "时柱",
        "hour"
      ]
    },
    "requires": [
      "必须确认七杀确实落在时柱或该宫位被岁运直接引动",
      "结合透藏、根气、强弱和与日主的实际作用"
    ],
    "weakeningConditions": [
      "只有问题文本提到该宫位但命盘中并未落位",
      "该十神严重受制、无根或被其他结构改写"
    ],
    "imagery": {
      "core": [
        "七杀的主题更容易通过执行结果、作品、后期规划、子女或下属层表现"
      ],
      "positive": [
        "得用时，果断、抗压、危机处理会在结果与后续层面更明显"
      ],
      "negative": [
        "过旺或受损时，紧张、冲突、过度防御也会通过结果与后续层面显现"
      ],
      "realityChecks": [
        "核验执行结果、作品、后期规划、子女或下属层是否确实是现实中反复出现的场域"
      ]
    },
    "advice": [
      "建立风险预案，避免在压力下孤注一掷"
    ],
    "prohibitions": [
      "不能只因七杀在时柱就直接断定具体人物吉凶或单一事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_qisha_strong_state",
    "title": "七杀偏旺：主题强化与过度使用",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "偏旺",
      "太旺",
      "多"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "七杀旺",
        "七杀强",
        "七杀成势",
        "七杀多"
      ]
    },
    "requires": [
      "确认偏旺来自月令、根气、透干或多层重复，而非简单计数",
      "判断旺势是否真正作用到日主、用神或关键宫位"
    ],
    "weakeningConditions": [
      "虽多但无根、受制或不直接参与做功",
      "辅助评分与实际根气不一致"
    ],
    "imagery": {
      "core": [
        "七杀的压力、竞争、执行、风险与强制变化成为高频行为模式"
      ],
      "positive": [
        "结构承接良好时，果断、抗压、危机处理可形成优势"
      ],
      "negative": [
        "失衡时更容易出现紧张、冲突、过度防御"
      ],
      "realityChecks": [
        "现实中是否经常面对高压、竞争或需要快速决策的场景"
      ]
    },
    "advice": [
      "建立风险预案，避免在压力下孤注一掷"
    ],
    "prohibitions": [
      "不能仅凭七杀数量多就锁定职业、婚姻或吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "tg_qisha_controlled_state",
    "title": "七杀受制或不显：功能受限与替代通道",
    "category": "ten_god",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "弱",
      "受制",
      "不透",
      "入墓"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ],
      "featuresAny": [
        "七杀受制",
        "七杀弱",
        "七杀不透",
        "七杀入墓"
      ]
    },
    "requires": [
      "确认受制、无根、不透或入墓等具体事实",
      "同时寻找是否有生扶、通关、开库或岁运引动"
    ],
    "weakeningConditions": [
      "实际有强根或透干",
      "岁运已解除原局限制"
    ],
    "imagery": {
      "core": [
        "七杀代表的压力、竞争、执行、风险与强制变化不容易直接表达，常需借助其他十神或岁运通道"
      ],
      "positive": [
        "受制若服务于整体制化，反而可能减少过度表现"
      ],
      "negative": [
        "功能不足时，果断、抗压、危机处理难以稳定落实"
      ],
      "realityChecks": [
        "现实中是否在压力、竞争、执行、风险与强制变化相关事项上需要外部条件才能启动"
      ]
    },
    "advice": [
      "先寻找可替代的现实通道，不把单一弱项当成能力缺失"
    ],
    "prohibitions": [
      "不能把七杀弱或藏而不透直接等同于现实中没有对应人物或机会"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "50-52",
        "section": "七杀类象与配置",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": 20,
        "section": "七杀类象",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "element_wood_season_root",
    "title": "木：季节与根气",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "木",
      "季节与根气",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "月令",
        "根气",
        "木"
      ]
    },
    "requires": [
      "先看是否得时、得地与有源",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "木的状态要结合季节和根气；需要根、水分、空间和适度阳光"
      ],
      "positive": [
        "得用时可体现生长、规划、连接、教育与向上发展的正向功能"
      ],
      "negative": [
        "过旺时容易扩张过快、枝节过多或目标分散"
      ],
      "realityChecks": [
        "检查木是否得令、通根、透干并被关键结构调用"
      ]
    },
    "advice": [
      "现实建议围绕筋骨舒展、情绪条达与生活节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能只按五行个数判断旺弱",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "木五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_wood_flow_channel",
    "title": "木：流通与出口",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "木",
      "流通与出口",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "流通",
        "通关",
        "出口",
        "木"
      ]
    },
    "requires": [
      "看是否能生、泄、制、化并进入现实成果",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "木是否有价值取决于能否流通；需要根、水分、空间和适度阳光"
      ],
      "positive": [
        "得用时可体现生长、规划、连接、教育与向上发展的正向功能"
      ],
      "negative": [
        "过旺时容易扩张过快、枝节过多或目标分散"
      ],
      "realityChecks": [
        "检查木从哪里来、到哪里去、是否形成成果或制化"
      ]
    },
    "advice": [
      "现实建议围绕筋骨舒展、情绪条达与生活节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把出现等同于有效做功",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "木五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_wood_excess",
    "title": "木：偏旺与成势",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "木",
      "偏旺与成势",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "偏旺",
        "成势",
        "太旺",
        "木"
      ]
    },
    "requires": [
      "看旺势服务于什么结构，以及是否有制泄",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "木的生长、规划、连接、教育与向上发展被放大；过旺时容易扩张过快、枝节过多或目标分散"
      ],
      "positive": [
        "得用时可体现生长、规划、连接、教育与向上发展的正向功能"
      ],
      "negative": [
        "过旺时容易扩张过快、枝节过多或目标分散"
      ],
      "realityChecks": [
        "现实中是否反复出现与生长、规划、连接、教育与向上发展相关的过度或高频表现"
      ]
    },
    "advice": [
      "现实建议围绕筋骨舒展、情绪条达与生活节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能直接判吉凶",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "木五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_wood_weak",
    "title": "木：偏弱与受制",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "木",
      "偏弱与受制",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "偏弱",
        "受制",
        "无根",
        "木"
      ]
    },
    "requires": [
      "看是否有来源、救应、岁运补充与替代通道",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "木的生长、规划、连接、教育与向上发展表达受限；偏弱时计划难落地、持续性不足或缺乏成长空间"
      ],
      "positive": [
        "得用时可体现生长、规划、连接、教育与向上发展的正向功能"
      ],
      "negative": [
        "偏弱时计划难落地、持续性不足或缺乏成长空间"
      ],
      "realityChecks": [
        "现实中是否需要外部环境或岁运才补足生长、规划、连接、教育与向上发展"
      ]
    },
    "advice": [
      "现实建议围绕筋骨舒展、情绪条达与生活节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把弱等同于不存在",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "木五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_wood_object",
    "title": "木：职业与环境物象",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "木",
      "职业与环境物象",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "职业",
        "行业",
        "环境",
        "物象",
        "木"
      ]
    },
    "requires": [
      "职业对象必须与十神角色和做功方式共同验证",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "木可提供教育、规划、设计、林业、文字、组织发展等木性对象的对象线索"
      ],
      "positive": [
        "得用时可体现生长、规划、连接、教育与向上发展的正向功能"
      ],
      "negative": [
        "过旺时容易扩张过快、枝节过多或目标分散"
      ],
      "realityChecks": [
        "核验实际岗位的工作对象、工作方式和收入来源是否同时吻合"
      ]
    },
    "advice": [
      "现实建议围绕筋骨舒展、情绪条达与生活节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能仅凭某五行锁定唯一行业",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "木五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_fire_season_root",
    "title": "火：季节与根气",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "火",
      "季节与根气",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "月令",
        "根气",
        "火"
      ]
    },
    "requires": [
      "先看是否得时、得地与有源",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "火的状态要结合季节和根气；需要燃料、空间与适度控制，过寒时有调候价值"
      ],
      "positive": [
        "得用时可体现热度、表达、照明、传播、规则与炼化的正向功能"
      ],
      "negative": [
        "过旺时容易急躁、曝光过度、压力和消耗加快"
      ],
      "realityChecks": [
        "检查火是否得令、通根、透干并被关键结构调用"
      ]
    },
    "advice": [
      "现实建议围绕活力、温度、兴奋度与作息稳定和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能只按五行个数判断旺弱",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "火五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_fire_flow_channel",
    "title": "火：流通与出口",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "火",
      "流通与出口",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "流通",
        "通关",
        "出口",
        "火"
      ]
    },
    "requires": [
      "看是否能生、泄、制、化并进入现实成果",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "火是否有价值取决于能否流通；需要燃料、空间与适度控制，过寒时有调候价值"
      ],
      "positive": [
        "得用时可体现热度、表达、照明、传播、规则与炼化的正向功能"
      ],
      "negative": [
        "过旺时容易急躁、曝光过度、压力和消耗加快"
      ],
      "realityChecks": [
        "检查火从哪里来、到哪里去、是否形成成果或制化"
      ]
    },
    "advice": [
      "现实建议围绕活力、温度、兴奋度与作息稳定和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把出现等同于有效做功",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "火五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_fire_excess",
    "title": "火：偏旺与成势",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "火",
      "偏旺与成势",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "偏旺",
        "成势",
        "太旺",
        "火"
      ]
    },
    "requires": [
      "看旺势服务于什么结构，以及是否有制泄",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "火的热度、表达、照明、传播、规则与炼化被放大；过旺时容易急躁、曝光过度、压力和消耗加快"
      ],
      "positive": [
        "得用时可体现热度、表达、照明、传播、规则与炼化的正向功能"
      ],
      "negative": [
        "过旺时容易急躁、曝光过度、压力和消耗加快"
      ],
      "realityChecks": [
        "现实中是否反复出现与热度、表达、照明、传播、规则与炼化相关的过度或高频表现"
      ]
    },
    "advice": [
      "现实建议围绕活力、温度、兴奋度与作息稳定和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能直接判吉凶",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "火五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_fire_weak",
    "title": "火：偏弱与受制",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "火",
      "偏弱与受制",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "偏弱",
        "受制",
        "无根",
        "火"
      ]
    },
    "requires": [
      "看是否有来源、救应、岁运补充与替代通道",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "火的热度、表达、照明、传播、规则与炼化表达受限；偏弱时动力、可见度、行动热度或规则执行不足"
      ],
      "positive": [
        "得用时可体现热度、表达、照明、传播、规则与炼化的正向功能"
      ],
      "negative": [
        "偏弱时动力、可见度、行动热度或规则执行不足"
      ],
      "realityChecks": [
        "现实中是否需要外部环境或岁运才补足热度、表达、照明、传播、规则与炼化"
      ]
    },
    "advice": [
      "现实建议围绕活力、温度、兴奋度与作息稳定和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把弱等同于不存在",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "火五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_fire_object",
    "title": "火：职业与环境物象",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "火",
      "职业与环境物象",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "职业",
        "行业",
        "环境",
        "物象",
        "火"
      ]
    },
    "requires": [
      "职业对象必须与十神角色和做功方式共同验证",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "火可提供传播、教育、文化、能源、电子、管理、公共表达等火性对象的对象线索"
      ],
      "positive": [
        "得用时可体现热度、表达、照明、传播、规则与炼化的正向功能"
      ],
      "negative": [
        "过旺时容易急躁、曝光过度、压力和消耗加快"
      ],
      "realityChecks": [
        "核验实际岗位的工作对象、工作方式和收入来源是否同时吻合"
      ]
    },
    "advice": [
      "现实建议围绕活力、温度、兴奋度与作息稳定和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能仅凭某五行锁定唯一行业",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "火五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_earth_season_root",
    "title": "土：季节与根气",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "土",
      "季节与根气",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "月令",
        "根气",
        "土"
      ]
    },
    "requires": [
      "先看是否得时、得地与有源",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "土的状态要结合季节和根气；需分辨燥湿、厚薄、是否堵塞以及能否生养万物"
      ],
      "positive": [
        "得用时可体现承载、信用、平台、库藏、边界与转换的正向功能"
      ],
      "negative": [
        "过旺时容易固化、压滞、包袱过重或信息流通变慢"
      ],
      "realityChecks": [
        "检查土是否得令、通根、透干并被关键结构调用"
      ]
    },
    "advice": [
      "现实建议围绕承载感、饮食规律、稳定节奏与压力消化和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能只按五行个数判断旺弱",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "土五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_earth_flow_channel",
    "title": "土：流通与出口",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "土",
      "流通与出口",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "流通",
        "通关",
        "出口",
        "土"
      ]
    },
    "requires": [
      "看是否能生、泄、制、化并进入现实成果",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "土是否有价值取决于能否流通；需分辨燥湿、厚薄、是否堵塞以及能否生养万物"
      ],
      "positive": [
        "得用时可体现承载、信用、平台、库藏、边界与转换的正向功能"
      ],
      "negative": [
        "过旺时容易固化、压滞、包袱过重或信息流通变慢"
      ],
      "realityChecks": [
        "检查土从哪里来、到哪里去、是否形成成果或制化"
      ]
    },
    "advice": [
      "现实建议围绕承载感、饮食规律、稳定节奏与压力消化和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把出现等同于有效做功",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "土五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_earth_excess",
    "title": "土：偏旺与成势",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "土",
      "偏旺与成势",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "偏旺",
        "成势",
        "太旺",
        "土"
      ]
    },
    "requires": [
      "看旺势服务于什么结构，以及是否有制泄",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "土的承载、信用、平台、库藏、边界与转换被放大；过旺时容易固化、压滞、包袱过重或信息流通变慢"
      ],
      "positive": [
        "得用时可体现承载、信用、平台、库藏、边界与转换的正向功能"
      ],
      "negative": [
        "过旺时容易固化、压滞、包袱过重或信息流通变慢"
      ],
      "realityChecks": [
        "现实中是否反复出现与承载、信用、平台、库藏、边界与转换相关的过度或高频表现"
      ]
    },
    "advice": [
      "现实建议围绕承载感、饮食规律、稳定节奏与压力消化和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能直接判吉凶",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "土五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_earth_weak",
    "title": "土：偏弱与受制",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "土",
      "偏弱与受制",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "偏弱",
        "受制",
        "无根",
        "土"
      ]
    },
    "requires": [
      "看是否有来源、救应、岁运补充与替代通道",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "土的承载、信用、平台、库藏、边界与转换表达受限；偏弱时承接能力、稳定性、资源存放和边界不足"
      ],
      "positive": [
        "得用时可体现承载、信用、平台、库藏、边界与转换的正向功能"
      ],
      "negative": [
        "偏弱时承接能力、稳定性、资源存放和边界不足"
      ],
      "realityChecks": [
        "现实中是否需要外部环境或岁运才补足承载、信用、平台、库藏、边界与转换"
      ]
    },
    "advice": [
      "现实建议围绕承载感、饮食规律、稳定节奏与压力消化和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把弱等同于不存在",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "土五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_earth_object",
    "title": "土：职业与环境物象",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "土",
      "职业与环境物象",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "职业",
        "行业",
        "环境",
        "物象",
        "土"
      ]
    },
    "requires": [
      "职业对象必须与十神角色和做功方式共同验证",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "土可提供地产、工程、仓储、平台、行政、农业、供应链等土性对象的对象线索"
      ],
      "positive": [
        "得用时可体现承载、信用、平台、库藏、边界与转换的正向功能"
      ],
      "negative": [
        "过旺时容易固化、压滞、包袱过重或信息流通变慢"
      ],
      "realityChecks": [
        "核验实际岗位的工作对象、工作方式和收入来源是否同时吻合"
      ]
    },
    "advice": [
      "现实建议围绕承载感、饮食规律、稳定节奏与压力消化和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能仅凭某五行锁定唯一行业",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "土五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_metal_season_root",
    "title": "金：季节与根气",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "金",
      "季节与根气",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "月令",
        "根气",
        "金"
      ]
    },
    "requires": [
      "先看是否得时、得地与有源",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "金的状态要结合季节和根气；需看是否成器、是否得火炼、得水润、得木显价值"
      ],
      "positive": [
        "得用时可体现规则、工具、判断、切割、精密与价值显现的正向功能"
      ],
      "negative": [
        "过旺时容易刚硬、批判、边界过强或人际距离加大"
      ],
      "realityChecks": [
        "检查金是否得令、通根、透干并被关键结构调用"
      ]
    },
    "advice": [
      "现实建议围绕边界、呼吸节律、皮肤防护与紧张度和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能只按五行个数判断旺弱",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "金五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_metal_flow_channel",
    "title": "金：流通与出口",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "金",
      "流通与出口",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "流通",
        "通关",
        "出口",
        "金"
      ]
    },
    "requires": [
      "看是否能生、泄、制、化并进入现实成果",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "金是否有价值取决于能否流通；需看是否成器、是否得火炼、得水润、得木显价值"
      ],
      "positive": [
        "得用时可体现规则、工具、判断、切割、精密与价值显现的正向功能"
      ],
      "negative": [
        "过旺时容易刚硬、批判、边界过强或人际距离加大"
      ],
      "realityChecks": [
        "检查金从哪里来、到哪里去、是否形成成果或制化"
      ]
    },
    "advice": [
      "现实建议围绕边界、呼吸节律、皮肤防护与紧张度和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把出现等同于有效做功",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "金五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_metal_excess",
    "title": "金：偏旺与成势",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "金",
      "偏旺与成势",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "偏旺",
        "成势",
        "太旺",
        "金"
      ]
    },
    "requires": [
      "看旺势服务于什么结构，以及是否有制泄",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "金的规则、工具、判断、切割、精密与价值显现被放大；过旺时容易刚硬、批判、边界过强或人际距离加大"
      ],
      "positive": [
        "得用时可体现规则、工具、判断、切割、精密与价值显现的正向功能"
      ],
      "negative": [
        "过旺时容易刚硬、批判、边界过强或人际距离加大"
      ],
      "realityChecks": [
        "现实中是否反复出现与规则、工具、判断、切割、精密与价值显现相关的过度或高频表现"
      ]
    },
    "advice": [
      "现实建议围绕边界、呼吸节律、皮肤防护与紧张度和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能直接判吉凶",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "金五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_metal_weak",
    "title": "金：偏弱与受制",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "金",
      "偏弱与受制",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "偏弱",
        "受制",
        "无根",
        "金"
      ]
    },
    "requires": [
      "看是否有来源、救应、岁运补充与替代通道",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "金的规则、工具、判断、切割、精密与价值显现表达受限；偏弱时执行标准、决断、工具能力或自我边界不足"
      ],
      "positive": [
        "得用时可体现规则、工具、判断、切割、精密与价值显现的正向功能"
      ],
      "negative": [
        "偏弱时执行标准、决断、工具能力或自我边界不足"
      ],
      "realityChecks": [
        "现实中是否需要外部环境或岁运才补足规则、工具、判断、切割、精密与价值显现"
      ]
    },
    "advice": [
      "现实建议围绕边界、呼吸节律、皮肤防护与紧张度和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把弱等同于不存在",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "金五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_metal_object",
    "title": "金：职业与环境物象",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "金",
      "职业与环境物象",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "职业",
        "行业",
        "环境",
        "物象",
        "金"
      ]
    },
    "requires": [
      "职业对象必须与十神角色和做功方式共同验证",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "金可提供技术、制造、金融工具、法律规则、审计、精密器械等金性对象的对象线索"
      ],
      "positive": [
        "得用时可体现规则、工具、判断、切割、精密与价值显现的正向功能"
      ],
      "negative": [
        "过旺时容易刚硬、批判、边界过强或人际距离加大"
      ],
      "realityChecks": [
        "核验实际岗位的工作对象、工作方式和收入来源是否同时吻合"
      ]
    },
    "advice": [
      "现实建议围绕边界、呼吸节律、皮肤防护与紧张度和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能仅凭某五行锁定唯一行业",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "金五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_water_season_root",
    "title": "水：季节与根气",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "水",
      "季节与根气",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "月令",
        "根气",
        "水"
      ]
    },
    "requires": [
      "先看是否得时、得地与有源",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "水的状态要结合季节和根气；需有源头、河道、堤岸和去处，过寒或泛滥都需调节"
      ],
      "positive": [
        "得用时可体现流动、信息、智慧、连接、变化与出口的正向功能"
      ],
      "negative": [
        "过旺时容易漂移、情绪波动、选择过多或执行松散"
      ],
      "realityChecks": [
        "检查水是否得令、通根、透干并被关键结构调用"
      ]
    },
    "advice": [
      "现实建议围绕休息恢复、情绪流动、补水与节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能只按五行个数判断旺弱",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "水五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_water_flow_channel",
    "title": "水：流通与出口",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "水",
      "流通与出口",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "流通",
        "通关",
        "出口",
        "水"
      ]
    },
    "requires": [
      "看是否能生、泄、制、化并进入现实成果",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "水是否有价值取决于能否流通；需有源头、河道、堤岸和去处，过寒或泛滥都需调节"
      ],
      "positive": [
        "得用时可体现流动、信息、智慧、连接、变化与出口的正向功能"
      ],
      "negative": [
        "过旺时容易漂移、情绪波动、选择过多或执行松散"
      ],
      "realityChecks": [
        "检查水从哪里来、到哪里去、是否形成成果或制化"
      ]
    },
    "advice": [
      "现实建议围绕休息恢复、情绪流动、补水与节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把出现等同于有效做功",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "水五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_water_excess",
    "title": "水：偏旺与成势",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "水",
      "偏旺与成势",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "偏旺",
        "成势",
        "太旺",
        "水"
      ]
    },
    "requires": [
      "看旺势服务于什么结构，以及是否有制泄",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "水的流动、信息、智慧、连接、变化与出口被放大；过旺时容易漂移、情绪波动、选择过多或执行松散"
      ],
      "positive": [
        "得用时可体现流动、信息、智慧、连接、变化与出口的正向功能"
      ],
      "negative": [
        "过旺时容易漂移、情绪波动、选择过多或执行松散"
      ],
      "realityChecks": [
        "现实中是否反复出现与流动、信息、智慧、连接、变化与出口相关的过度或高频表现"
      ]
    },
    "advice": [
      "现实建议围绕休息恢复、情绪流动、补水与节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能直接判吉凶",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "水五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_water_weak",
    "title": "水：偏弱与受制",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "水",
      "偏弱与受制",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "偏弱",
        "受制",
        "无根",
        "水"
      ]
    },
    "requires": [
      "看是否有来源、救应、岁运补充与替代通道",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "水的流动、信息、智慧、连接、变化与出口表达受限；偏弱时信息流通、表达出口、适应性和恢复力不足"
      ],
      "positive": [
        "得用时可体现流动、信息、智慧、连接、变化与出口的正向功能"
      ],
      "negative": [
        "偏弱时信息流通、表达出口、适应性和恢复力不足"
      ],
      "realityChecks": [
        "现实中是否需要外部环境或岁运才补足流动、信息、智慧、连接、变化与出口"
      ]
    },
    "advice": [
      "现实建议围绕休息恢复、情绪流动、补水与节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能把弱等同于不存在",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "水五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "element_water_object",
    "title": "水：职业与环境物象",
    "category": "element",
    "domains": [
      "self",
      "career",
      "wealth",
      "health",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "水",
      "职业与环境物象",
      "五行"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "职业",
        "行业",
        "环境",
        "物象",
        "水"
      ]
    },
    "requires": [
      "职业对象必须与十神角色和做功方式共同验证",
      "同时结合阴阳、位置、十神和宫位"
    ],
    "weakeningConditions": [
      "只出现孤字而无根无作用",
      "被其他五行强烈制化或不参与当前问题"
    ],
    "imagery": {
      "core": [
        "水可提供数据、物流、咨询、贸易、传媒、交通、服务等水性对象的对象线索"
      ],
      "positive": [
        "得用时可体现流动、信息、智慧、连接、变化与出口的正向功能"
      ],
      "negative": [
        "过旺时容易漂移、情绪波动、选择过多或执行松散"
      ],
      "realityChecks": [
        "核验实际岗位的工作对象、工作方式和收入来源是否同时吻合"
      ]
    },
    "advice": [
      "现实建议围绕休息恢复、情绪流动、补水与节律和结构所需的流通方式，不用颜色、饮食或饰品替代真实行动"
    ],
    "prohibitions": [
      "不能仅凭某五行锁定唯一行业",
      "不能以五行物象替代职业、医学或事件证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-277",
        "section": "水五行与职业像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "5-13",
        "section": "五行基础与章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "elements",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "stem_jia_imagery",
    "title": "甲阳木：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "甲",
      "阳木",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "甲"
      ]
    },
    "requires": [
      "确认甲所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "甲无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "甲可取大树、栋梁、规划、直立与向上之象"
      ],
      "positive": [
        "重视方向、原则与长期成长"
      ],
      "negative": [
        "过强时容易僵直或扩张"
      ],
      "realityChecks": [
        "现实中是否在大树、栋梁、规划、直立与向上相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭甲锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "甲天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_yi_imagery",
    "title": "乙阴木：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "乙",
      "阴木",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "乙"
      ]
    },
    "requires": [
      "确认乙所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "乙无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "乙可取花草、藤蔓、协调、细节与柔性连接之象"
      ],
      "positive": [
        "善于适应、沟通与细部经营"
      ],
      "negative": [
        "过强时容易缠绕或犹豫"
      ],
      "realityChecks": [
        "现实中是否在花草、藤蔓、协调、细节与柔性连接相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭乙锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "乙天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_bing_imagery",
    "title": "丙阳火：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "丙",
      "阳火",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "丙"
      ]
    },
    "requires": [
      "确认丙所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "丙无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "丙可取太阳、公开、传播、热度与可见度之象"
      ],
      "positive": [
        "愿意表达、照亮和承担公开角色"
      ],
      "negative": [
        "过强时容易急躁或曝光过度"
      ],
      "realityChecks": [
        "现实中是否在太阳、公开、传播、热度与可见度相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭丙锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "丙天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_ding_imagery",
    "title": "丁阴火：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "丁",
      "阴火",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "丁"
      ]
    },
    "requires": [
      "确认丁所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "丁无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "丁可取灯火、专注、文化、精细表达与持续热度之象"
      ],
      "positive": [
        "擅长细致传播、审美与点状影响"
      ],
      "negative": [
        "过强时容易敏感或耗神"
      ],
      "realityChecks": [
        "现实中是否在灯火、专注、文化、精细表达与持续热度相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭丁锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "丁天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_wu_imagery",
    "title": "戊阳土：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "戊",
      "阳土",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "戊"
      ]
    },
    "requires": [
      "确认戊所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "戊无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "戊可取高地、平台、承载、信用与稳定边界之象"
      ],
      "positive": [
        "重视稳固、责任与大框架"
      ],
      "negative": [
        "过强时容易厚重堵塞"
      ],
      "realityChecks": [
        "现实中是否在高地、平台、承载、信用与稳定边界相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭戊锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "戊天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_ji_imagery",
    "title": "己阴土：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "己",
      "阴土",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "己"
      ]
    },
    "requires": [
      "确认己所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "己无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "己可取田园、培育、管理、细致承接与转化之象"
      ],
      "positive": [
        "善于照料、协调、整合和落实"
      ],
      "negative": [
        "过强时容易琐碎或包揽"
      ],
      "realityChecks": [
        "现实中是否在田园、培育、管理、细致承接与转化相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭己锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "己天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_geng_imagery",
    "title": "庚阳金：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "庚",
      "阳金",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "庚"
      ]
    },
    "requires": [
      "确认庚所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "庚无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "庚可取刀斧、机器、执行、改革与直接切割之象"
      ],
      "positive": [
        "行动果断、重效率和工具"
      ],
      "negative": [
        "过强时容易强硬或冲突"
      ],
      "realityChecks": [
        "现实中是否在刀斧、机器、执行、改革与直接切割相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭庚锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "庚天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_xin_imagery",
    "title": "辛阴金：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "辛",
      "阴金",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "辛"
      ]
    },
    "requires": [
      "确认辛所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "辛无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "辛可取珠玉、精密、标准、审美与价值筛选之象"
      ],
      "positive": [
        "细致、讲究品质和边界"
      ],
      "negative": [
        "过强时容易挑剔或自我约束"
      ],
      "realityChecks": [
        "现实中是否在珠玉、精密、标准、审美与价值筛选相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭辛锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "辛天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_ren_imagery",
    "title": "壬阳水：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "壬",
      "阳水",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "壬"
      ]
    },
    "requires": [
      "确认壬所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "壬无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "壬可取江河、流动、资源网络、远行与大信息之象"
      ],
      "positive": [
        "适应力、连接力和宏观流动强"
      ],
      "negative": [
        "过强时容易漂移或泛化"
      ],
      "realityChecks": [
        "现实中是否在江河、流动、资源网络、远行与大信息相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭壬锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "壬天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "stem_gui_imagery",
    "title": "癸阴水：基础物象与行为方式",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "癸",
      "阴水",
      "天干"
    ],
    "trigger": {
      "stemsAny": [
        "癸"
      ]
    },
    "requires": [
      "确认癸所在宫位、十神、根气与是否被当前岁运调用",
      "物象只能作为表达方式和现实对象候选"
    ],
    "weakeningConditions": [
      "癸无根、受制或只在远层出现",
      "同柱与全局组合明显改变其表现"
    ],
    "imagery": {
      "core": [
        "癸可取雨露、数据、细节信息、渗透与润泽之象"
      ],
      "positive": [
        "观察细腻、善于积累和隐性连接"
      ],
      "negative": [
        "过强时容易多虑或渗散"
      ],
      "realityChecks": [
        "现实中是否在雨露、数据、细节信息、渗透与润泽相关的行为或工作对象上反复出现"
      ]
    },
    "advice": [
      "把天干物象与十神、宫位和做功方式交叉验证"
    ],
    "prohibitions": [
      "不能仅凭癸锁定性格、职业、相貌或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-264",
        "section": "癸天干与五行像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "6-8",
        "section": "十天干章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "branch_zi_imagery",
    "title": "子阳水：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "子",
      "阳水",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "子"
      ]
    },
    "requires": [
      "确认子所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "子被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "子可取流动、夜间、信息、隐秘、交通与细小持续变化之象"
      ],
      "positive": [
        "灵活、敏感、重信息"
      ],
      "negative": [
        "过旺时波动、分散或休息不足"
      ],
      "realityChecks": [
        "现实中是否出现与流动、夜间、信息、隐秘、交通与细小持续变化相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭子直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "子地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_chou_imagery",
    "title": "丑湿寒土、金库：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "丑",
      "湿寒土、金库",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "丑"
      ]
    },
    "requires": [
      "确认丑所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "丑被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "丑可取收纳、仓储、金融、地下、组织与慢性积累之象"
      ],
      "positive": [
        "耐久、能储存和承接"
      ],
      "negative": [
        "过重时闭塞、拖延或难释放"
      ],
      "realityChecks": [
        "现实中是否出现与收纳、仓储、金融、地下、组织与慢性积累相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭丑直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "丑地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_yin_imagery",
    "title": "寅阳木、火土之源：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "寅",
      "阳木、火土之源",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "寅"
      ]
    },
    "requires": [
      "确认寅所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "寅被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "寅可取启动、远行、规划、组织、教育与向外开拓之象"
      ],
      "positive": [
        "主动、有方向、敢开局"
      ],
      "negative": [
        "过旺时急于扩张或多线推进"
      ],
      "realityChecks": [
        "现实中是否出现与启动、远行、规划、组织、教育与向外开拓相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭寅直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "寅地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_mao_imagery",
    "title": "卯阴木：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "卯",
      "阴木",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "卯"
      ]
    },
    "requires": [
      "确认卯所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "卯被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "卯可取门户、关系、审美、文字、教育与柔性协调之象"
      ],
      "positive": [
        "细腻、合作、重体验"
      ],
      "negative": [
        "过旺时边界松动或反复协调"
      ],
      "realityChecks": [
        "现实中是否出现与门户、关系、审美、文字、教育与柔性协调相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭卯直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "卯地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_chen_imagery",
    "title": "辰湿土、水库：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "辰",
      "湿土、水库",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "辰"
      ]
    },
    "requires": [
      "确认辰所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "辰被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "辰可取平台、综合仓储、网络节点、变化接口与复杂承载之象"
      ],
      "positive": [
        "可汇聚多种资源"
      ],
      "negative": [
        "过重时混杂、拖滞或库门难开"
      ],
      "realityChecks": [
        "现实中是否出现与平台、综合仓储、网络节点、变化接口与复杂承载相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭辰直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "辰地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_si_imagery",
    "title": "巳阴火、金之长生：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "巳",
      "阴火、金之长生",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "巳"
      ]
    },
    "requires": [
      "确认巳所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "巳被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "巳可取技术、传播、交易、变化、速度与精密加工之象"
      ],
      "positive": [
        "反应快、能转化和传播"
      ],
      "negative": [
        "过旺时急躁、消耗或暗中拉扯"
      ],
      "realityChecks": [
        "现实中是否出现与技术、传播、交易、变化、速度与精密加工相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭巳直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "巳地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_wu_imagery",
    "title": "午阳火：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "午",
      "阳火",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "午"
      ]
    },
    "requires": [
      "确认午所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "午被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "午可取公开、热度、竞争、文化、权力与快速显化之象"
      ],
      "positive": [
        "积极、可见、行动强"
      ],
      "negative": [
        "过旺时压力、冲突或透支"
      ],
      "realityChecks": [
        "现实中是否出现与公开、热度、竞争、文化、权力与快速显化相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭午直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "午地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_wei_imagery",
    "title": "未燥土、木库：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "未",
      "燥土、木库",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "未"
      ]
    },
    "requires": [
      "确认未所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "未被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "未可取规划落地、园林、建设、关系收纳与后期整合之象"
      ],
      "positive": [
        "能把成长转成承载"
      ],
      "negative": [
        "过重时缠绕、燥滞或责任堆积"
      ],
      "realityChecks": [
        "现实中是否出现与规划落地、园林、建设、关系收纳与后期整合相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭未直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "未地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_shen_imagery",
    "title": "申阳金：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "申",
      "阳金",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "申"
      ]
    },
    "requires": [
      "确认申所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "申被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "申可取工具、交通、技术、制度执行、市场与快速切换之象"
      ],
      "positive": [
        "效率、行动、资源交换"
      ],
      "negative": [
        "过旺时强硬、变动或竞争"
      ],
      "realityChecks": [
        "现实中是否出现与工具、交通、技术、制度执行、市场与快速切换相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭申直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "申地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_you_imagery",
    "title": "酉阴金：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "酉",
      "阴金",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "酉"
      ]
    },
    "requires": [
      "确认酉所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "酉被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "酉可取精密、审美、金融、口才、规则与成果筛选之象"
      ],
      "positive": [
        "重品质、标准和兑现"
      ],
      "negative": [
        "过旺时挑剔、内耗或关系疏离"
      ],
      "realityChecks": [
        "现实中是否出现与精密、审美、金融、口才、规则与成果筛选相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭酉直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "酉地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_xu_imagery",
    "title": "戌燥土、火库：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "戌",
      "燥土、火库",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "戌"
      ]
    },
    "requires": [
      "确认戌所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "戌被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "戌可取规则、守护、工程、组织边界、文化收藏与收束之象"
      ],
      "positive": [
        "责任、守成、结构稳定"
      ],
      "negative": [
        "过重时封闭、压力或难以变通"
      ],
      "realityChecks": [
        "现实中是否出现与规则、守护、工程、组织边界、文化收藏与收束相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭戌直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "戌地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "branch_hai_imagery",
    "title": "亥阴水、木之长生：基础物象与现实场域",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "movement",
      "property",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "亥",
      "阴水、木之长生",
      "地支"
    ],
    "trigger": {
      "branchesAny": [
        "亥"
      ]
    },
    "requires": [
      "确认亥所在宫位、藏干、是否为根或库，以及与其他地支的作用",
      "地支物象必须服从十神归属与当前问题领域"
    ],
    "weakeningConditions": [
      "亥被强冲、穿、合绊或不参与做功",
      "只凭单个地支无法确定现实行业或地点"
    ],
    "imagery": {
      "core": [
        "亥可取远方、网络、学习、流动资源、想象与跨界连接之象"
      ],
      "positive": [
        "开放、包容、信息面广"
      ],
      "negative": [
        "过旺时漂移、理想化或目标分散"
      ],
      "realityChecks": [
        "现实中是否出现与远方、网络、学习、流动资源、想象与跨界连接相关的环境、资源或行为方式"
      ]
    },
    "advice": [
      "地支物象用来扩展候选场景，最终以宫位、十神和现实验证为准"
    ],
    "prohibitions": [
      "不能仅凭亥直接断灾祸、疾病、职业或地点"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "265-270",
        "section": "亥地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "十二地支章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "stems-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_stem_combine_mechanism",
    "title": "五合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "五合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "天干五合"
      ]
    },
    "requires": [
      "先确认只属于甲己、乙庚、丙辛、丁壬、戊癸五组，并区分合与化",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "天干之间形成连接、牵连、合作意向或合绊"
      ],
      "positive": [
        "有机会建立正式连接、协议或角色绑定"
      ],
      "negative": [
        "也可能出现拖住、分心、争合或自主性下降"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把五合直接等同于结婚、合作成功或已经化气",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "五合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：五合",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_stem_combine_palace_role",
    "title": "五合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "五合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "天干五合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认五合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "五合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "五合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：五合",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_six_combine_mechanism",
    "title": "六合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "六合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ]
    },
    "requires": [
      "确认六合双方、藏干归属、宫位与是否被冲破",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "地支之间形成连接、接近、资源交换或彼此牵制"
      ],
      "positive": [
        "有利于建立接口、合作与关系承接"
      ],
      "negative": [
        "也可能因合绊而行动变慢或被关系牵制"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能见六合就定吉、定婚或定合作成功",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "六合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：六合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "六合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_six_combine_palace_role",
    "title": "六合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "六合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认六合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "六合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "六合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：六合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "六合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_hidden_combine_mechanism",
    "title": "暗合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "暗合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "暗合"
      ]
    },
    "requires": [
      "必须有系统明确标注的暗合关系，并核对藏干参与",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "表面不显但内部存在连接、意向或资源暗中流动"
      ],
      "positive": [
        "可表现为隐性支持、私下协调或潜在连接"
      ],
      "negative": [
        "也可能形成信息不透明、暧昧或暗中牵制"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把暗合直接断成秘密恋情或暗财",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "暗合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：暗合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "暗合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_hidden_combine_palace_role",
    "title": "暗合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "暗合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "暗合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认暗合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "暗合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "暗合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：暗合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "暗合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_self_combine_mechanism",
    "title": "自合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "自合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "自合"
      ]
    },
    "requires": [
      "必须有明确自合结构，并看该柱宫位和十神",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "同柱内部干支产生牵连，主题更内化并反复自我运作"
      ],
      "positive": [
        "能形成自我驱动、内部闭环或持续承接"
      ],
      "negative": [
        "也可能形成自我束缚、反复或内在矛盾"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能只见自合就定婚姻、财富或灾祸",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "自合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：自合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "自合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_self_combine_palace_role",
    "title": "自合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "自合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "自合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认自合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "自合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "自合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：自合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "自合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_clash_mechanism",
    "title": "冲：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "冲",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "冲"
      ]
    },
    "requires": [
      "确认冲到的宫位、十神、原局是否需要变化及岁运层级",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "对位冲击、换位、移动、打破原状与重新安排"
      ],
      "positive": [
        "可推动改变、释放停滞或打开新空间"
      ],
      "negative": [
        "也可能带来波动、冲突、计划中断或位置调整"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把冲直接等同于分手、搬家、事故或失业",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "冲与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：冲",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "冲章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_clash_palace_role",
    "title": "冲作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "冲",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认冲具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "冲的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "冲与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：冲",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "冲章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_punishment_mechanism",
    "title": "刑：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "刑",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "刑"
      ]
    },
    "requires": [
      "区分自刑、无恩之刑、恃势之刑等条件是否完整",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "规范压力、反复修正、摩擦和内部不协调"
      ],
      "positive": [
        "可促使纠偏、标准化和处理旧问题"
      ],
      "negative": [
        "容易反复、较劲、延误或心理压力增加"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把刑直接断成官非、手术或灾祸",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "刑与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：刑",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "刑章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_punishment_palace_role",
    "title": "刑作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "刑",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "刑"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认刑具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "刑的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "刑与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：刑",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "刑章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_harm_mechanism",
    "title": "害：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "害",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "害"
      ]
    },
    "requires": [
      "确认相害双方及其现实角色，不跨多个领域泛化",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "隐性阻力、误解、信息不对称与配合不顺"
      ],
      "positive": [
        "能暴露隐蔽问题并推动细节校正"
      ],
      "negative": [
        "容易出现说不清、互不理解或暗中消耗"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把害直接断成小人、疾病、婚变或家庭冲突",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "害与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：害",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_harm_palace_role",
    "title": "害作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "害",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "害"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认害具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "害的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "害与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：害",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_pierce_mechanism",
    "title": "穿：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "穿",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "穿"
      ]
    },
    "requires": [
      "必须有系统明确标注的穿，并看是否穿到命主核心体用",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "直接穿透、破坏接口、利益受损或关系难兼容"
      ],
      "positive": [
        "可快速切断低效连接、暴露核心矛盾"
      ],
      "negative": [
        "容易出现边界受损、资源被穿透或关系紧张"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把穿直接断成死亡、牢狱或重大灾害",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "穿与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：穿",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "穿章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_pierce_palace_role",
    "title": "穿作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "穿",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "穿"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认穿具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "穿的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "穿与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：穿",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "穿章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_break_mechanism",
    "title": "破：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "破",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "破"
      ]
    },
    "requires": [
      "确认破到的宫位和对象，判断是否服务于重组",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "松动、漏洞、拆分、修补与原有结构不完整"
      ],
      "positive": [
        "适合拆旧重组、修复制度或调整方案"
      ],
      "negative": [
        "容易出现承诺松动、重复返工或小损耗"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把破直接断成破产、离婚或关系必败",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "破与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：破",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_break_palace_role",
    "title": "破作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "破",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "破"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认破具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "破的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "破与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：破",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_half_harmony_mechanism",
    "title": "半合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "半合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "半合"
      ]
    },
    "requires": [
      "区分生地半合、墓地半合及是否得令得势",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "局部方向一致、力量聚集但条件未全"
      ],
      "positive": [
        "可形成阶段性的协同与倾向"
      ],
      "negative": [
        "也可能只成趋势、未必成局，受第三方条件影响大"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把半合直接写成三合局或化气",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "半合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：半合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "半合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_half_harmony_palace_role",
    "title": "半合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "半合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "半合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认半合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "半合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "半合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：半合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "半合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_arch_harmony_mechanism",
    "title": "拱合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "拱合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "拱合"
      ]
    },
    "requires": [
      "确认两支确有拱合条件，并看缺字是否被岁运补齐",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "缺一字的潜在聚合、期待或结构牵引"
      ],
      "positive": [
        "可形成隐性方向和待触发的协同"
      ],
      "negative": [
        "条件不足时只是一种倾向，容易落空"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把拱合当成完整三合局",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "拱合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：拱合",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_arch_harmony_palace_role",
    "title": "拱合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "拱合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "拱合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认拱合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "拱合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "拱合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：拱合",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_triple_harmony_mechanism",
    "title": "三合：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "三合",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "三合"
      ]
    },
    "requires": [
      "三支齐全后仍需判断月令、透干、制化与是否真正成势",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "三支共同形成较强的方向性与资源汇聚"
      ],
      "positive": [
        "可强化某五行主题并形成稳定协作"
      ],
      "negative": [
        "过旺时会压制其他结构或改变原有平衡"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能只因三支齐全就写已经化局",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "三合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：三合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "三合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_triple_harmony_palace_role",
    "title": "三合作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "三合",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "三合"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认三合具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "三合的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "三合与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：三合",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "三合章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_triple_meeting_mechanism",
    "title": "三会：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "三会",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "三会"
      ]
    },
    "requires": [
      "三支齐全并结合季节、透干和承载能力",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "同季三支汇聚，环境和阶段力量高度集中"
      ],
      "positive": [
        "可形成强烈的环境趋势和集体资源"
      ],
      "negative": [
        "过强时容易一边倒、失衡或现实压力集中"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把三会自动等同于吉局或化气",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "三会与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：三会",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "三会章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_triple_meeting_palace_role",
    "title": "三会作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "三会",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "三会"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认三会具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "三会的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "三会与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：三会",
        "verificationStatus": "selected_pages_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "9-13",
        "section": "三会章节目录与样页",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_repetition_mechanism",
    "title": "伏吟：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "伏吟",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "伏吟"
      ]
    },
    "requires": [
      "确认重复发生在哪一层、哪个宫位及是否与岁运同现",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "相同干支或结构重复，主题加重、重复和回看"
      ],
      "positive": [
        "有利于巩固、重做、复盘与完成旧事"
      ],
      "negative": [
        "也可能带来重复压力、停滞或情绪放大"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把伏吟直接断成哭泣、死亡或必有灾",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "伏吟与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：伏吟",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relation_repetition_palace_role",
    "title": "伏吟作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "伏吟",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "伏吟"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认伏吟具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "伏吟的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "伏吟与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：伏吟",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_opposition_mechanism",
    "title": "反吟：作用机制与现实主题",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth",
      "parents",
      "children",
      "movement",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "反吟",
      "关系",
      "作用"
    ],
    "trigger": {
      "relationsAny": [
        "反吟"
      ]
    },
    "requires": [
      "必须有明确反吟或对冲结构，并看原局承载",
      "判断作用方向、宫位、十神归属和原局是否需要该作用"
    ],
    "weakeningConditions": [
      "关系虽存在但不触及当前问题领域",
      "被其他合冲制化改写或岁运未真正引动"
    ],
    "imagery": {
      "core": [
        "上下或岁运形成强对立，主题快速翻转与位置变化"
      ],
      "positive": [
        "可推动彻底调整和旧模式重构"
      ],
      "negative": [
        "容易出现方向冲突、节奏剧烈或稳定性下降"
      ],
      "realityChecks": [
        "现实中先核验发生了连接、变化、摩擦或重组，再判断具体事件"
      ]
    },
    "advice": [
      "把关系解释为作用方式，不先贴吉凶标签"
    ],
    "prohibitions": [
      "不能把反吟直接断成事故或人生大败",
      "单一干支关系不能独立证明具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "反吟与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：反吟",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "relation_opposition_palace_role",
    "title": "反吟作用到宫位：人物与领域落点",
    "category": "relation",
    "domains": [
      "career",
      "spouse",
      "parents",
      "children",
      "movement",
      "property",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "反吟",
      "宫位",
      "作用到"
    ],
    "trigger": {
      "relationsAny": [
        "反吟"
      ],
      "featuresAny": [
        "年柱",
        "月柱",
        "日支",
        "时柱",
        "宫位"
      ]
    },
    "requires": [
      "确认反吟具体作用到哪个宫位和哪两个参与者",
      "同一关系作用到不同宫位，现实含义不同"
    ],
    "weakeningConditions": [
      "宫位信息缺失或参与者不明确",
      "只从关系名称推断人物事件"
    ],
    "imagery": {
      "core": [
        "反吟的现实落点由被作用宫位决定，不能脱离宫位泛化"
      ],
      "positive": [
        "落在需要调整的宫位时，可促成关系、环境或计划更新"
      ],
      "negative": [
        "落在核心宫位且无承接时，相关领域更易感到波动或摩擦"
      ],
      "realityChecks": [
        "核验现实变化是否集中在该宫位所代表的关系和事项"
      ]
    },
    "advice": [
      "回答中明确写出作用到谁、哪一层、什么主题"
    ],
    "prohibitions": [
      "不能把年柱、月柱、日支、时柱所有含义同时并列"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-41",
        "section": "反吟与干支作用",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "24-25",
        "section": "地支作用关系：反吟",
        "verificationStatus": "selected_pages_verified"
      }
    ],
    "module": "relations",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_year_source",
    "title": "年柱作为来源与外层背景",
    "category": "palace",
    "domains": [
      "parents",
      "self",
      "movement",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "年柱"
    ],
    "trigger": {
      "featuresAny": [
        "年柱"
      ]
    },
    "requires": [
      "需结合年干年支的十神归属以及是否与日主发生直接作用",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "年柱更偏家族根基、早年环境、外层来源与较远关系"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能把年柱所有事项机械等同于祖上或父母"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_year_external",
    "title": "年柱与外部资源、远方和公共环境",
    "category": "palace",
    "domains": [
      "movement",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "年柱",
      "外边",
      "远方"
    ],
    "trigger": {
      "featuresAny": [
        "年柱",
        "外边",
        "远方"
      ]
    },
    "requires": [
      "判断资源能否流入主位、是否被命主取得",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "年柱中的财官印食可提示外部、远层或公共资源来源"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能仅凭年柱有财官就断富贵"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_month_environment_detail",
    "title": "月柱作为成长秩序与事业环境",
    "category": "palace",
    "domains": [
      "parents",
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "月柱",
      "月令"
    ],
    "trigger": {
      "featuresAny": [
        "月柱",
        "月令"
      ]
    },
    "requires": [
      "月令还要承担旺衰和气候判断，不能只作人物宫位",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "月柱反映成长环境、父母承接、主要社会秩序与工作接口"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能把月柱单独等同于父母吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_month_work_interface",
    "title": "月柱与单位、行业环境和社会评价",
    "category": "palace",
    "domains": [
      "career",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "月柱",
      "工作环境",
      "单位"
    ],
    "trigger": {
      "featuresAny": [
        "月柱",
        "工作环境",
        "单位"
      ]
    },
    "requires": [
      "必须结合官印财食等角色和实际岁运作用",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "月柱被岁运引动时，单位环境、职责接口或社会评价更容易变化"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能只见月柱冲合就断换工作"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_day_self",
    "title": "日干作为命主直接立场与承载",
    "category": "palace",
    "domains": [
      "self",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "日干",
      "日主"
    ],
    "trigger": {
      "featuresAny": [
        "日干",
        "日主"
      ]
    },
    "requires": [
      "需结合根气、帮扶、克泄和坐支",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "日干体现命主直接立场、行动主体和承载能力"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能把日干旺弱直接等同于性格好坏"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_day_spouse",
    "title": "日支作为亲密关系与日常落点",
    "category": "palace",
    "domains": [
      "spouse",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "日支",
      "夫妻宫"
    ],
    "trigger": {
      "featuresAny": [
        "日支",
        "夫妻宫"
      ]
    },
    "requires": [
      "配偶星、日支、宾主和岁运必须共同判断",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "日支反映亲密关系模式、日常相处与命主贴身环境"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "日支被冲合不直接等同于结婚或离婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "palace_day_body",
    "title": "日柱干支一体与自我矛盾",
    "category": "palace",
    "domains": [
      "self",
      "spouse",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "日柱",
      "坐下",
      "连体"
    ],
    "trigger": {
      "featuresAny": [
        "日柱",
        "坐下",
        "连体"
      ]
    },
    "requires": [
      "需区分坐下是否为体、是否被外层结构调用",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "日干与日支的生克制化反映自我、身体感受和亲密关系之间的直接互动"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能只凭坐下十神断身体疾病或婚姻结局"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "palace_hour_result",
    "title": "时柱作为结果、作品与后期规划",
    "category": "palace",
    "domains": [
      "children",
      "career",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "时柱",
      "结果",
      "后期"
    ],
    "trigger": {
      "featuresAny": [
        "时柱",
        "结果",
        "后期"
      ]
    },
    "requires": [
      "需结合命主年龄和现实阶段，未婚未育者优先取成果与后期计划",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "时柱更偏执行结果、作品、后期规划、子女或下属层"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能同时断子女、晚年、下属和作品"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "palace_hour_future",
    "title": "时柱被岁运引动的后续变化",
    "category": "palace",
    "domains": [
      "career",
      "children",
      "fortune"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "时柱",
      "流年",
      "大运"
    ],
    "trigger": {
      "featuresAny": [
        "时柱",
        "流年",
        "大运"
      ]
    },
    "requires": [
      "需有对应岁运事实，且按现实阶段选择最贴近场景",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "时柱受岁运直接作用时，成果交付、后期安排或子女下属层更易调整"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能把时柱冲刑直接断子女有灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "palace_inner_outer",
    "title": "年月为外层、日时为内层的相对区分",
    "category": "palace",
    "domains": [
      "self",
      "career",
      "spouse",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "年月",
      "日时",
      "内外"
    ],
    "trigger": {
      "featuresAny": [
        "年月",
        "日时",
        "内外"
      ]
    },
    "requires": [
      "宾主是相对关系，还需看具体组合和来源流向",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "年月更偏外层来源和环境，日时更偏命主可直接承接的家内与结果层"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能把年月一律视为别人、日时一律视为自己"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_near_far",
    "title": "宫位远近与事情显现距离",
    "category": "palace",
    "domains": [
      "movement",
      "spouse",
      "career",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "远近",
      "年月日时"
    ],
    "trigger": {
      "featuresAny": [
        "远近",
        "年月日时"
      ]
    },
    "requires": [
      "距离只是相对象，仍受合冲和现实背景影响",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "年柱较远、月柱为主要环境、日柱贴身、时柱偏后续，可辅助判断资源和人物距离"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能据此锁定地理距离或年龄差"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "palace_palace_transit",
    "title": "岁运引动宫位不等于事件自动发生",
    "category": "palace",
    "domains": [
      "self",
      "career",
      "spouse",
      "parents",
      "children",
      "wealth",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "宫位",
      "引动",
      "岁运"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "引动",
        "岁运"
      ]
    },
    "requires": [
      "至少再有一条独立依据并考虑大运背景",
      "宫位取象需与十神、宾主、来源和当前问题交叉验证"
    ],
    "weakeningConditions": [
      "现实阶段不对应该宫位的传统人物含义",
      "宫位虽被提及但无直接作用"
    ],
    "imagery": {
      "core": [
        "岁运触及宫位说明该领域主题被强调，具体事件还需十神、做功与现实条件汇合"
      ],
      "positive": [
        "宫位明确时，可帮助缩小现实落点和人物范围"
      ],
      "negative": [
        "忽略宫位会把同一十神泛化到错误领域"
      ],
      "realityChecks": [
        "现实验证集中在该宫位的主要角色，不同时铺开所有类象"
      ]
    },
    "advice": [
      "回答时优先选择与年龄、问题和现实阶段最匹配的一个或两个落点"
    ],
    "prohibitions": [
      "不能单凭引动宫位就断升职、婚变、搬家或生育"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-68",
        "section": "宫位、家里外边与看命顺序",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "7,44-49",
        "section": "宾主理论及宫位目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "palaces",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_guest_host_relative",
    "title": "宾主是相对关系，不是固定标签",
    "category": "guest_host",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "宾主",
      "主位",
      "宾位"
    ],
    "trigger": {
      "featuresAny": [
        "宾主",
        "主位",
        "宾位"
      ]
    },
    "requires": [
      "同一字在不同问题中宾主属性可能变化",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "先确定以谁为中心、要分析什么对象，再区分主位与宾位"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把某柱永久标记为宾或主"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_inside_outside_flow",
    "title": "家里与外边看资源流向",
    "category": "guest_host",
    "domains": [
      "wealth",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "家里",
      "外边",
      "流向"
    ],
    "trigger": {
      "featuresAny": [
        "家里",
        "外边",
        "流向"
      ]
    },
    "requires": [
      "需确认生克合制的实际方向",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "资源从外层进入主位，侧重取得和承接；从主位流向外层，侧重付出、输出或被外部调用"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能只凭位置判断资源属于谁"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_ownership_source",
    "title": "十神来源决定归属",
    "category": "guest_host",
    "domains": [
      "wealth",
      "career",
      "spouse",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "来源",
      "出处",
      "归属"
    ],
    "trigger": {
      "featuresAny": [
        "来源",
        "出处",
        "归属"
      ]
    },
    "requires": [
      "需要明确根基和连接链条",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "同一财官印食要追查从哪个根、库、宫位或天干而来，来源影响人物和资源归属"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能看到财官就默认归命主所有"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_body_definition",
    "title": "体是命主可调用的能力与工具",
    "category": "guest_host",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "体",
      "日主",
      "禄",
      "印比"
    ],
    "trigger": {
      "featuresAny": [
        "体",
        "日主",
        "禄",
        "印比"
      ]
    },
    "requires": [
      "先判断是否连体、得根和真正归命主",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "体通常包括日主、禄、比劫、印、食伤等可被命主调用的部分，但需结合具体体系与组合"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把所有印比食伤机械视为有力之体"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_use_definition",
    "title": "用是命主所求或要处理的目标",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "用",
      "财官",
      "目标"
    ],
    "trigger": {
      "featuresAny": [
        "用",
        "财官",
        "目标"
      ]
    },
    "requires": [
      "必须先确定问题领域和做功目的",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "财官常作为所求之用，其他十神在具体结构中也可成为要处理的目标"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能固定认为财官永远为喜、体永远为好"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_body_use_capacity",
    "title": "体能否承载用决定层次",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "承载",
      "体用",
      "层次"
    ],
    "trigger": {
      "featuresAny": [
        "承载",
        "体用",
        "层次"
      ]
    },
    "requires": [
      "需比较力量、位置和制化链条",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "用大而体弱时可能机会大但承接吃力；体有力而用可得时更易把资源转为成果"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能以用多直接断财富或职位高"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_body_use_efficiency",
    "title": "做功能力与效率分开",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "做功",
      "效率",
      "力量"
    ],
    "trigger": {
      "featuresAny": [
        "做功",
        "效率",
        "力量"
      ]
    },
    "requires": [
      "核对是否有多层绕行和重复消耗",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "结构存在做功不等于效率高，需看直接性、力量、距离、损耗与反制"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能只见合克生泄就断成事"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_guest_to_host",
    "title": "宾位资源进入主位",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "宾位",
      "主位",
      "进入"
    ],
    "trigger": {
      "featuresAny": [
        "宾位",
        "主位",
        "进入"
      ]
    },
    "requires": [
      "需要确认路径完整且命主承载得住",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "外层财官或资源通过生、合、制、库等路径进入主位，可作为取得资源的候选象"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能直接断得到具体钱、职位或对象"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_host_to_guest",
    "title": "主位力量作用宾位",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "主位",
      "宾位",
      "作用"
    ],
    "trigger": {
      "featuresAny": [
        "主位",
        "宾位",
        "作用"
      ]
    },
    "requires": [
      "需看是否有回流和报酬承接",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "命主的体向外作用，常体现输出、服务、管理、交易或为外部环境做功"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把对外付出直接断为吃亏或发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_direct_indirect",
    "title": "直接做功与间接做功",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "直接",
      "间接",
      "做功"
    ],
    "trigger": {
      "featuresAny": [
        "直接",
        "间接",
        "做功"
      ]
    },
    "requires": [
      "判断链条是否连续、是否被截断",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "直接作用通常更清楚快速；经多层生化或中介作用则更依赖环境和条件"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能简单认为直接一定好、间接一定差"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_inner_party",
    "title": "内党作为命主一侧的协同结构",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "内党",
      "我方",
      "协同"
    ],
    "trigger": {
      "featuresAny": [
        "内党",
        "我方",
        "协同"
      ]
    },
    "requires": [
      "必须排除表面同党实际争夺或反制",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "与命主同一侧、共同作用目标的干支可形成协同，但需确认是否真正连体和同向"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把同五行直接视为内党"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_outer_party",
    "title": "外党作为目标或环境一侧",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "外党",
      "对方",
      "环境"
    ],
    "trigger": {
      "featuresAny": [
        "外党",
        "对方",
        "环境"
      ]
    },
    "requires": [
      "结合宾主和来源判断",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "外党可代表被处理的目标、外部规则、资源或对方一侧，需看是否进入主位"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把外党直接视为敌人或坏事"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_rope_cow",
    "title": "绳子与牛：控制关系与被控制对象",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "绳子",
      "牛",
      "控制"
    ],
    "trigger": {
      "featuresAny": [
        "绳子",
        "牛",
        "控制"
      ]
    },
    "requires": [
      "需有明确制、合、穿、冲等作用链",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "功神像绳子，用神像被牵引的目标，重点看谁控制谁、控制是否有效"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把比喻当作现实人物事实"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_source_to_result",
    "title": "来源—作用—结果链",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "来源",
      "作用",
      "结果"
    ],
    "trigger": {
      "featuresAny": [
        "来源",
        "作用",
        "结果"
      ]
    },
    "requires": [
      "链条任一环缺失时降低结论强度",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "完整取象需说明资源从哪里来、通过什么方式作用、最后落到哪个宫位或成果"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能只说有财官而省略取得方式"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "ghbu_body_use_transit",
    "title": "岁运改变体用力量但不改原局归属",
    "category": "guest_host",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "大运",
      "流年",
      "体用"
    ],
    "trigger": {
      "featuresAny": [
        "大运",
        "流年",
        "体用"
      ]
    },
    "requires": [
      "按大运背景与流年触发分层",
      "同时核对宫位、根气、十神和作用方向"
    ],
    "weakeningConditions": [
      "宾主中心未定义",
      "来源或作用链条不完整"
    ],
    "imagery": {
      "core": [
        "岁运可增强、削弱、引动或暂时替代体用角色，但原局的根本归属和底色仍需保留"
      ],
      "positive": [
        "结构清楚时，可显著提升取象的归属和现实落点准确度"
      ],
      "negative": [
        "忽略宾主体用容易把别人的资源、命主的付出和现实结果混在一起"
      ],
      "realityChecks": [
        "能否用一句话说明谁的资源、通过什么方式、落到哪里"
      ]
    },
    "advice": [
      "在AI回答中优先写清来源、作用方向和承接结果"
    ],
    "prohibitions": [
      "不能把流年一个字永久改写原局结构"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75",
        "section": "体用、宾主、家里外边、财官来源",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "44-49,73-81",
        "section": "宾主理论与预测用语目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "guest-host-body-use",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_control_direct",
    "title": "正制：体直接制用",
    "category": "work_method",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "正制",
      "制用",
      "克制"
    ],
    "trigger": {
      "featuresAny": [
        "正制",
        "制用",
        "克制"
      ]
    },
    "requires": [
      "体与用的归属明确，制得住且不伤自身根基",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "命主一侧的体直接克制、管理或筛选目标之用，成败看力量、距离和反制"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把任何相克都写成制用成功"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_control_reverse",
    "title": "反制：目标反过来制体",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "反制",
      "制用",
      "被制"
    ],
    "trigger": {
      "featuresAny": [
        "反制",
        "制用",
        "被制"
      ]
    },
    "requires": [
      "确认作用方向和谁强谁弱",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "原本要处理的目标反而制约命主之体，常体现压力、受控、成本上升或能力被限制"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能只因被克就断失败或灾祸"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "work_control_balance",
    "title": "制净与制过",
    "category": "work_method",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "制净",
      "制过",
      "制衡"
    ],
    "trigger": {
      "featuresAny": [
        "制住",
        "受制",
        "制不住",
        "制净",
        "制过"
      ]
    },
    "requires": [
      "检查用是否仍有可用价值和回流",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "制用需有度；制得恰当可提高效率，过制则可能把资源、角色或通道一并破坏"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把制得越尽越好作为通则"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_transform_official_resource",
    "title": "官杀生印化用",
    "category": "work_method",
    "domains": [
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "官印相生",
      "化用",
      "官杀生印"
    ],
    "trigger": {
      "featuresAny": [
        "官印相生",
        "化用",
        "官杀生印"
      ]
    },
    "requires": [
      "官杀、印、日主链条连续且印不为过度负担",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "压力、规则或职位通过印星转化为学习、资质、平台和承接能力"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能仅见官印同现就定官印相生格"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_transform_output_wealth",
    "title": "食伤生财化用",
    "category": "work_method",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "化用"
    ],
    "trigger": {
      "featuresAny": [
        "食伤生财",
        "化用"
      ]
    },
    "requires": [
      "食伤与财有真实连接，财能被命主承接",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "技能、表达、产品或服务通过财星转为市场回报和现实资源"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能只见食伤财星就断赚钱"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_transform_wealth_official",
    "title": "财生官的责任转换",
    "category": "work_method",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "财生官",
      "化用"
    ],
    "trigger": {
      "featuresAny": [
        "财生官",
        "化用"
      ]
    },
    "requires": [
      "财官链条有效且官不成为无法承受的压力",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "现实资源、项目或关系进一步转为责任、职位、规则或正式身份"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把财生官直接断升职"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_generate_use",
    "title": "生用：持续供给目标",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "生用",
      "相生"
    ],
    "trigger": {
      "featuresAny": [
        "生用",
        "相生"
      ]
    },
    "requires": [
      "生扶方向、来源和回流明确",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "命主一侧持续生扶目标，常体现投入、培养、服务、生产或资源供给"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把单向付出自动视为有收益"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_discharge_use",
    "title": "泄用：通过输出释放体能",
    "category": "work_method",
    "domains": [
      "career",
      "self",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "泄用",
      "食伤",
      "输出"
    ],
    "trigger": {
      "featuresAny": [
        "泄用",
        "食伤",
        "输出"
      ]
    },
    "requires": [
      "体确有可泄之力，输出通道未被堵塞",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "旺体通过食伤、作品、服务或表达释放，形成成果和社会接口"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把泄气一律视为弱化或好事"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_detail_combine_use",
    "title": "合用：通过连接取得或绑定目标",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "合用",
      "五合",
      "六合"
    ],
    "trigger": {
      "featuresAny": [
        "合用",
        "五合",
        "六合"
      ]
    },
    "requires": [
      "合的双方归属明确，且不存在严重争合、合绊或被冲破",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "通过合、协议、合作或身份绑定让目标进入命主可承接范围"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把合用直接等同于成功取得"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_combine_binding",
    "title": "合绊：连接同时限制行动",
    "category": "work_method",
    "domains": [
      "career",
      "spouse",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "合绊",
      "被合",
      "牵制"
    ],
    "trigger": {
      "featuresAny": [
        "合绊",
        "被合",
        "牵制"
      ]
    },
    "requires": [
      "判断谁被合、是否失去原有作用以及是否有解合",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "合可建立连接，也可能使某一功能被牵住、注意力分散或行动减慢"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能只写合好或合坏"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_detail_storage_use",
    "title": "墓用：资源通过库藏取得",
    "category": "work_method",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "墓用",
      "墓库",
      "开库"
    ],
    "trigger": {
      "featuresAny": [
        "墓用",
        "墓库",
        "开库"
      ]
    },
    "requires": [
      "库中确有目标藏干且命主有取得路径",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "财官印食等进入库藏后，需通过开库、透出、连体或岁运引动才能成为现实资源"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能见库就断大财或资源很多"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_compound_chain",
    "title": "复合结构：多种做功串联",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "复合结构",
      "多层做功"
    ],
    "trigger": {
      "featuresAny": [
        "复合结构",
        "多层做功"
      ]
    },
    "requires": [
      "每一段都有明确参与者和作用方向",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "制、生、化、合、库等可串联形成复杂取得路径，需逐段检查是否连续"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把多个关系堆叠当作多条独立证据"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_root_connected_control",
    "title": "通根连体后才具备稳定制力",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "通根",
      "连体",
      "制用"
    ],
    "trigger": {
      "featuresAny": [
        "通根",
        "连体",
        "制用"
      ]
    },
    "requires": [
      "确认根、同柱、禄刃或生扶链条",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "参与做功的干支若通根连体，力量和归属更稳定；无根时作用可能短暂或借力"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能仅凭天干相克判断制得住"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_sitting_official_control",
    "title": "坐下官杀的直接压力与利用",
    "category": "work_method",
    "domains": [
      "career",
      "self",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "坐下官杀",
      "官杀坐下"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官",
        "七杀"
      ],
      "featuresAny": [
        "坐下",
        "日支"
      ]
    },
    "requires": [
      "结合日主承载、印食制化和夫妻宫角色",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "官杀贴近日主时，责任、规则和压力更直接，也可能成为执行力和职位接口"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能直接断婚姻受压或有官职"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "work_official_control_peer",
    "title": "官制比劫：秩序约束竞争",
    "category": "work_method",
    "domains": [
      "career",
      "friends",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "官制比",
      "官制劫"
    ],
    "trigger": {
      "tenGodsAll": [
        "正官|七杀",
        "比肩|劫财"
      ]
    },
    "requires": [
      "官杀有力且不反伤日主",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "官杀对比劫形成约束，可把同辈竞争转为纪律、岗位分工或组织执行"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能直接断升职、制服小人或结婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_output_control_kill",
    "title": "食伤制杀：技能应对压力",
    "category": "work_method",
    "domains": [
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "食神制杀",
      "伤官制杀"
    ],
    "trigger": {
      "featuresAny": [
        "食神制杀",
        "伤官制杀"
      ]
    },
    "requires": [
      "食伤有根有力且制杀不过度",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "食伤对官杀形成制衡，常体现用技术、表达、方案和成果应对压力"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能只见食伤官杀就定正式格局"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "work_resource_control_output",
    "title": "印制食伤：规则收束输出",
    "category": "work_method",
    "domains": [
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "印制食伤",
      "印夺食"
    ],
    "trigger": {
      "tenGodsAll": [
        "正印|偏印",
        "食神|伤官"
      ]
    },
    "requires": [
      "区分适度收束与过度夺食，结合现实输出",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "印对食伤可形成规范、学习和审核，也可能压制表达和成果通道"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能直接断疾病、生育或重大灾害"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "work_wealth_control_resource",
    "title": "财制印：现实目标调整支持体系",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "财制印",
      "财破印"
    ],
    "trigger": {
      "featuresAny": [
        "财制印",
        "财破印"
      ]
    },
    "requires": [
      "看财印力量、日主承载和是否有通关",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "财对印形成制约，常体现现实目标、收入和责任改变学习、平台或支持方式"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能直接断离职、父母吉凶、牢狱或离婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "work_peer_control_wealth",
    "title": "比劫制财：资源分配与共同取得",
    "category": "work_method",
    "domains": [
      "wealth",
      "friends",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "比劫制财",
      "劫财见财"
    ],
    "trigger": {
      "tenGodsAll": [
        "比肩|劫财",
        "正财|偏财"
      ]
    },
    "requires": [
      "必须区分财和比劫归属、强弱和是否有官印约束",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "比劫与财互动，可能体现共同争取、合作分配、竞争或资源外流"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能直接断破财、第三者或离婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "work_timing_work_activation",
    "title": "岁运引动原局做功链",
    "category": "work_method",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "岁运",
      "做功",
      "引动"
    ],
    "trigger": {
      "featuresAny": [
        "岁运",
        "做功",
        "引动"
      ]
    },
    "requires": [
      "岁运新增字必须与原局链条直接发生作用",
      "同时核对宾主、体用、根气和宫位"
    ],
    "weakeningConditions": [
      "作用链条中间被截断",
      "参与者无根、归属不清或力量严重失衡"
    ],
    "imagery": {
      "core": [
        "原局已有做功结构在大运流年补齐参与者、增强力量或打开通道时，主题更容易显现"
      ],
      "positive": [
        "做功有效时，命主更容易把结构能力转成现实成果"
      ],
      "negative": [
        "做功失效或反制时，容易出现成本、压力、返工或资源流失"
      ],
      "realityChecks": [
        "用一句话说明谁通过什么方式取得或处理什么目标"
      ]
    },
    "advice": [
      "现实建议对应做功方式：制用重边界，化用重承接，生泄重输出，合用重协议，墓用重释放条件"
    ],
    "prohibitions": [
      "不能把原局没有的完整结构强行补成永久格局"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186",
        "section": "做工与制化结构",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "50-72",
        "section": "制用、化用、生泄用、合用、墓用目录框架",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "work-methods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_definition",
    "title": "墓库先分所藏对象与归属",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "parents",
      "spouse",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "墓库",
      "库中",
      "藏干"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "墓库",
        "库中",
        "藏干"
      ]
    },
    "requires": [
      "必须按地支藏干和十神归属确认，不用口号替代",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "墓库代表收纳、集中、封存和待释放的资源，先看库中实际藏什么、属于谁"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能见辰戌丑未就断有财库、官库或大资源"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_open_clash",
    "title": "冲开库：释放与结构变动",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "冲开库",
      "开库",
      "冲库"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "冲开库",
        "开库",
        "冲库"
      ]
    },
    "requires": [
      "库中有物、冲力有效、命主有承接路径且不把库冲坏",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "库被冲时可出现释放、调动、重组或资源外显，但也可能破坏原有承载"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把冲库一律断发财、升职或有人离开"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_open_penalty",
    "title": "刑库与冲库效果区分",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "刑库",
      "墓库",
      "刑"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "刑库",
        "墓库",
        "刑"
      ]
    },
    "requires": [
      "区分刑的条件完整度与库中对象是否真正透出",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "刑可扰动库藏并产生摩擦性释放，但通常比直接冲开更复杂，需看是否损伤库体"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把刑库自动等同于开库成功"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_open_stem",
    "title": "天干引动库中藏干",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "透出",
      "库中出来",
      "天干引动"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "透出",
        "库中出来",
        "天干引动"
      ]
    },
    "requires": [
      "透干与原库有来源联系，且未被合走或强制",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "库中藏干在岁运透出、得根或被同类引动时，相关资源主题更易显化"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能只因岁运出现同五行就断库中物已经出来"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_close_stem",
    "title": "天干闭库与资源封存",
    "category": "storage",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "闭库",
      "天干闭库"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "闭库",
        "天干闭库"
      ]
    },
    "requires": [
      "必须有明确闭库机制和来源链条",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "特定合制或覆盖关系可能使库中资源更难释放，表现为手续、条件或承接通道受限"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把任何天干相合都解释为闭库"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_luck_open",
    "title": "大运开库决定阶段背景",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "大运开库",
      "开库大运"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "大运开库",
        "开库大运"
      ]
    },
    "requires": [
      "需结合实际交运时间和流年应期",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "大运长期冲合或引动墓库时，阶段内资源释放、组织重组或承载方式改变"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把整个大运都写成持续发财或持续变动"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_year_trigger",
    "title": "流年触发库门",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "流年开库",
      "流年冲库"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "流年开库",
        "流年冲库"
      ]
    },
    "requires": [
      "必须处在相关大运背景并有原局承接",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "流年对墓库形成直接作用时，可成为阶段资源显化的年度触发"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能只见流年冲库就锁定金额或事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_empty_storage",
    "title": "空库或无对应对象",
    "category": "storage",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "空库",
      "库空"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "空库",
        "库空"
      ]
    },
    "requires": [
      "确认库中对象、空亡和来源",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "库若空亡、无目标藏干或与命主无归属关系，即使被引动也未必带来所问资源"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把库的名称当作真实存量"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_capacity",
    "title": "开库后的承载能力",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "承载",
      "开库",
      "能力"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "承载",
        "开库",
        "能力"
      ]
    },
    "requires": [
      "比较体力、平台、团队、现金流和原局体用",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "资源释放规模可能超过命主当前能力，表现为机会、任务和成本同步增加"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能把大资源出现自动等同于净收益"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_multiple_storage",
    "title": "多库并见与资源分区",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "多库",
      "辰戌丑未"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "多库",
        "辰戌丑未"
      ]
    },
    "requires": [
      "逐库追查藏干、根源和作用关系",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "多个墓库并见时需分别识别所藏对象、归属和开闭状态，不可合成一个笼统大库"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能因库多就断财富大、房产多或关系复杂"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_storage_palace",
    "title": "墓库所在宫位决定资源场域",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "parents",
      "spouse",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "墓库",
      "宫位"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "墓库",
        "宫位"
      ]
    },
    "requires": [
      "宫位、十神和宾主共同确认",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "库在年月日时不同位置，分别偏向外层来源、主要环境、贴身承接和后续成果"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能同时套用所有六亲含义"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "storage_storage_ownership",
    "title": "库属于谁比库大小更重要",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "墓库",
      "归属",
      "宾主"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "墓库",
        "归属",
        "宾主"
      ]
    },
    "requires": [
      "有清晰取得路径和回流",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "库中资源是否能归命主使用，取决于宾主、连体、合制与流向"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能看到别人宫位的库就断命主能得"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_storage_timing",
    "title": "库中星的应期需透、开或被引动",
    "category": "storage",
    "domains": [
      "spouse",
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "库中星",
      "应期",
      "透出"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "库中星",
        "应期",
        "透出"
      ]
    },
    "requires": [
      "大运背景与流年触发至少一层有效",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "藏于库中的财官印食通常需要透出、开库或岁运直接引动才更易进入现实"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能直接指定结婚、发财或职位时间"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_storage_damage",
    "title": "开库与坏库区分",
    "category": "storage",
    "domains": [
      "wealth",
      "career",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "坏库",
      "库破",
      "冲刑"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "坏库",
        "库破",
        "冲刑"
      ]
    },
    "requires": [
      "检查冲刑后藏干是否有去处",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "对墓库的强烈作用可能是打开，也可能损坏承载和让资源散失，取决于原局是否需要、库体强弱和承接"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "不能以‘冲则开’作为无条件定律"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "storage_storage_safe_boundary",
    "title": "墓库高风险断语边界",
    "category": "storage",
    "domains": [
      "health",
      "parents",
      "children",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "入墓",
      "收人",
      "墓库"
    ],
    "trigger": {
      "relationsAny": [
        "墓库",
        "入墓",
        "开库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "入墓",
        "收人",
        "墓库"
      ]
    },
    "requires": [
      "涉及人物与健康必须回到现实风险提示和专业就医",
      "区分辰戌丑未所藏对象、宫位与岁运层级"
    ],
    "weakeningConditions": [
      "库中无对应对象",
      "开库后无承接或被其他作用破坏"
    ],
    "imagery": {
      "core": [
        "墓库用于描述收纳、限制、沉潜和资源状态，不用于直接预测死亡、牢狱、流产或具体疾病"
      ],
      "positive": [
        "条件完整时，墓库可解释资源集中、储存、组织和阶段性释放"
      ],
      "negative": [
        "条件不全时容易出现封闭、延迟、承载压力或资源散失"
      ],
      "realityChecks": [
        "现实中先核验资源是否真实存在、是否可调用、是否需要手续或时机"
      ]
    },
    "advice": [
      "对库的判断优先落到资源管理、承载能力和释放条件"
    ],
    "prohibitions": [
      "禁止用入墓、开库直接断死亡、灾祸或寿命"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "77-186,251-270",
        "section": "做工、开库与地支像法",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "yang_advanced_blind_notes",
        "pdfPage": "34-43",
        "section": "墓库高级运用目录框架",
        "verificationStatus": "outline_verified"
      },
      {
        "sourceId": "cui_five_elements",
        "pdfPage": "12-13",
        "section": "墓库章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "tomb-storage",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_star_palace_core",
    "title": "配偶星与夫妻宫共同判断",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "配偶星",
      "夫妻宫",
      "日支"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星",
        "夫妻宫",
        "日支"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "男命以财星为主要参考，女命以官杀为主要参考，同时核对日支和现实阶段",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星说明对象与关系资源，日支说明贴身相处和关系落点，两者必须共同承接"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能单凭配偶星或日支判定婚姻质量",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_star_hidden",
    "title": "配偶星藏支的显化条件",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "配偶星藏支",
      "藏而不透"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星藏支",
        "藏而不透"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "确认藏干来源和是否真正归命主",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星藏于地支时，关系机会更依赖透出、得根、开库、合入或岁运引动"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能写成没有对象或必晚婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_star_external",
    "title": "配偶星在宾位或外层",
    "category": "relationship",
    "domains": [
      "spouse",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "配偶星",
      "宾位",
      "外边"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星",
        "宾位",
        "外边"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "需有进入主位的作用路径",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星在外层可提示对象或关系资源来自外部环境、远层关系、工作社交或异地接口"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能据此锁定异地恋、年龄差或职业",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_star_internal",
    "title": "配偶星在主位或贴身",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "配偶星",
      "主位",
      "日时"
    ],
    "trigger": {
      "featuresAny": [
        "配偶星",
        "主位",
        "日时"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "仍需看星是否有力、是否被合制及夫妻宫承接",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星贴近主位时，关系议题更容易进入日常生活和直接选择"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接断早婚或关系稳定",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_palace_clash",
    "title": "夫妻宫受冲：关系模式调整",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "夫妻宫",
      "冲"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "冲"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "至少再有配偶星或岁运新增依据",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "日支受冲表示相处方式、居住安排或关系状态需要调整，变化幅度取决于大运和现实背景"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接断分手、离婚或搬家",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_palace_combine",
    "title": "夫妻宫受合：连接与牵制",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "夫妻宫",
      "合"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "合"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "确认合神归属、是否争合及是否被冲破",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "日支受合可表示关系连接、合作、注意力被牵引或相处模式被绑定"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能见合就断恋爱、结婚或第三者",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_palace_harm_break",
    "title": "夫妻宫害破：隐性摩擦与修补",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "夫妻宫",
      "害",
      "破"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "害",
        "破"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "结合配偶星和现实互动确认落点",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "日支受害破更适合解释为沟通盲点、边界松动或关系结构需要修补"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接扩展为家庭反对、异地、金钱和孩子等多项问题",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_peer_wealth_male",
    "title": "男命比劫与财星的关系边界",
    "category": "relationship",
    "domains": [
      "spouse",
      "wealth",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "male",
    "queryKeywords": [
      "男命",
      "比劫",
      "财星"
    ],
    "trigger": {
      "featuresAny": [
        "男命",
        "比劫",
        "财星"
      ],
      "tenGodsAny": [
        "正财",
        "偏财"
      ]
    },
    "requires": [
      "区分比劫和财星归属、强弱、官印约束与岁运触发",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "比劫与财星同时强烈互动，可能体现同辈竞争、资源分配、朋友影响或关系边界问题"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接断第三者、夺妻、破财或离婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_output_official_female",
    "title": "女命食伤与官杀的表达边界",
    "category": "relationship",
    "domains": [
      "spouse",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "female",
    "queryKeywords": [
      "女命",
      "食伤",
      "官杀"
    ],
    "trigger": {
      "featuresAny": [
        "女命",
        "食伤",
        "官杀"
      ],
      "tenGodsAny": [
        "正官",
        "七杀"
      ]
    },
    "requires": [
      "区分制杀、伤官见官、印制食伤等不同结构",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "食伤与官杀强烈互动，可能体现表达方式、关系规则、择偶标准与责任压力之间的拉扯"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接断克夫、离婚或婚姻差",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_wealth_resource_conflict",
    "title": "财印冲突在关系中的现实与支持拉扯",
    "category": "relationship",
    "domains": [
      "spouse",
      "wealth",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "财印",
      "感情",
      "婚姻"
    ],
    "trigger": {
      "featuresAny": [
        "财印",
        "感情",
        "婚姻"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "需看财印谁属于命主、谁在夫妻结构中被引动",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "财与印冲突可体现伴侣现实需求、原生支持、学习事业与生活安排之间的优先级冲突"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接断婆媳矛盾、离婚或父母反对",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_output_wealth_source",
    "title": "食伤生财需检查来源归属",
    "category": "relationship",
    "domains": [
      "spouse",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "婚姻",
      "来源"
    ],
    "trigger": {
      "featuresAny": [
        "食伤生财",
        "婚姻",
        "来源"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "食伤财星链条完整并有现实关系承接",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "食伤生财用于婚恋时，要看输出来自谁、财归谁以及是否进入夫妻宫或主位"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能只见食伤生财就断桃花多或二婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_five_combine_relationship",
    "title": "天干五合在婚恋中只作连接候选",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "天干五合",
      "婚姻"
    ],
    "trigger": {
      "featuresAny": [
        "天干五合",
        "婚姻"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "五合必须是固定五组并检查争合、合绊和化气条件",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "五合可提示连接、吸引、协议和牵连，但是否成为关系需看配偶星、夫妻宫和岁运背景"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能把五合直接等同于结婚、桃花或配偶被合走",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_timing_luck_first",
    "title": "婚恋应期先选有承接的大运",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "结婚应期",
      "大运",
      "婚恋"
    ],
    "trigger": {
      "featuresAny": [
        "结婚应期",
        "大运",
        "婚恋"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "大运需引动配偶星、夫妻宫、根气或平衡结构",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "大运先决定关系议题是否进入阶段背景，流年再触发接触、确认或变化"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能跳过大运只凭流年定婚期",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_timing_star_arrives",
    "title": "配偶星到位只是应期条件之一",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "星到",
      "配偶星",
      "流年"
    ],
    "trigger": {
      "featuresAny": [
        "星到",
        "配偶星",
        "流年"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "同时需夫妻宫、命主承载和现实阶段配合",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星在岁运透出、得根或从库中显现，可增加关系机会和对象主题"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能见财官流年就断恋爱或结婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_timing_palace_activation",
    "title": "夫妻宫引动与关系状态变化",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "引动夫妻宫",
      "桃花运",
      "日支"
    ],
    "trigger": {
      "featuresAny": [
        "引动夫妻宫",
        "桃花运",
        "日支"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "需区分已有关系和单身状态，并结合配偶星",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "大运流年合冲刑害日支，可使关系模式和相处议题进入显著阶段"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能直接确定是认识、结婚、分手还是复合",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_timing_root_capacity",
    "title": "双方立得住与关系承载",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "立得住",
      "根气",
      "婚姻"
    ],
    "trigger": {
      "featuresAny": [
        "立得住",
        "根气",
        "婚姻"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "根气、印比支持、宫位和现实准备共同判断",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "关系应期不仅看星到，还看命主和对方象是否有根、有承接和能否稳定进入生活"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能以无根直接断无婚或关系不长",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_timing_storage_star",
    "title": "库中配偶星需打开或透出",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "库中星",
      "配偶星",
      "开库"
    ],
    "trigger": {
      "featuresAny": [
        "库中星",
        "配偶星",
        "开库"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "库中确有配偶星且开库不损坏承载",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星藏库时，开库、透出、同类引动或直接合入可增加关系显化条件"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能见冲库就断结婚或桃花",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_relationship_quality",
    "title": "婚姻质量看长期互动，不按上中下机械定级",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "婚姻质量",
      "上等婚",
      "下等婚"
    ],
    "trigger": {
      "featuresAny": [
        "婚姻质量",
        "上等婚",
        "下等婚"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "至少有多条独立结构和现实验证",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "关系质量需看星宫承接、双方边界、制化是否平衡和现实沟通，不宜只按单一组合定级"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能输出宿命式上等婚、下等婚标签",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_multiple_relationships",
    "title": "多次关系需事件链而非计数十神",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "二婚",
      "多婚",
      "离婚次数"
    ],
    "trigger": {
      "featuresAny": [
        "二婚",
        "多婚",
        "离婚次数"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "多段岁运各自形成独立关系事件链",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "十神数量、合冲次数或库中星数量不能直接等同于婚姻次数，需有阶段性应期和现实事实"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能预测具体婚姻次数",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_separation_condition",
    "title": "关系分离是多条件结果",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "离婚应期",
      "分手",
      "关系变化"
    ],
    "trigger": {
      "featuresAny": [
        "离婚应期",
        "分手",
        "关系变化"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "至少两条独立命理依据及现实状态",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "分离候选需同时有关系承接削弱、星宫受损、岁运触发和现实问题累积"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能由一冲一合一刑直接断离婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_single_status",
    "title": "无婚或晚婚不能由单一弱星决定",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "无婚",
      "晚婚",
      "单身"
    ],
    "trigger": {
      "featuresAny": [
        "无婚",
        "晚婚",
        "单身"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "需比较完整大运和现实选择",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "配偶星弱、藏、受制或夫妻宫静，只说明显化条件不足，不等于无婚"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能断终身无婚",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "relationship_relationship_advice",
    "title": "关系建议对应结构问题",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "感情建议",
      "婚姻建议"
    ],
    "trigger": {
      "featuresAny": [
        "感情建议",
        "婚姻建议"
      ],
      "tenGodsAny": []
    },
    "requires": [
      "建议必须来自前文主象而非泛泛而谈",
      "结合性别、年龄、现实关系状态和问题时间层"
    ],
    "weakeningConditions": [
      "现实阶段与婚恋议题不匹配",
      "只有同一条结构的重复表述而无独立证据"
    ],
    "imagery": {
      "core": [
        "比劫财星问题重边界与分配，食伤官杀问题重表达与规则，财印问题重现实与支持协调"
      ],
      "positive": [
        "条件完整时可用于判断关系机会、相处模式和阶段主题"
      ],
      "negative": [
        "条件失衡时更容易表现为边界、沟通、责任或现实安排的摩擦"
      ],
      "realityChecks": [
        "现实中核验接触机会、沟通方式、责任分配和长期规划，而不是只验证事件标签"
      ]
    },
    "advice": [
      "先厘清关系状态和现实条件，再给具体建议"
    ],
    "prohibitions": [
      "不能用颜色、饰品、改名或保证性方法替代沟通和选择",
      "不得预测配偶具体身份、绝对婚期或婚姻次数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "187-225",
        "section": "婚姻分类、结婚应期、离婚与多婚边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "婚姻目录页",
        "section": "婚姻、应期、桃花、离婚章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "rel_spouse_appearance_element",
    "title": "配偶星五行定形貌气质方向",
    "category": "relationship",
    "domains": [
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "配偶",
      "对象",
      "长相",
      "什么样"
    ],
    "trigger": {
      "featuresAny": [
        "正官",
        "七杀",
        "正财",
        "偏财",
        "配偶"
      ]
    },
    "requires": [
      "先确认配偶星并判断其五行与旺衰",
      "结合日支坐星修正"
    ],
    "weakeningConditions": [
      "配偶星多现混杂时特征混合",
      "星弱受克时特征不显"
    ],
    "imagery": {
      "core": [
        "配偶星五行取形貌气质方向：金主轮廓分明、皮肤偏白；木主高挑清瘦；水主圆润灵活、感知敏锐；火主精神外放、行动利落；土主敦实稳重、踏实少言",
        "以配偶星本气五行为主，坐支与受生克状态修正强弱；旺相特征明显，休囚特征收敛"
      ],
      "positive": [
        "给用户可核对的具体方向，把配偶画像从空泛变为可验证"
      ],
      "negative": [
        "形貌只是取象方向，混血、锻炼、职业习惯等现实因素会覆盖命理倾向"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "把形貌取象作为线索与现实核对，不作为择偶硬标准"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "rel_spouse_distance_position",
    "title": "配偶星位置定远近与早晚",
    "category": "relationship",
    "domains": [
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "配偶",
      "异地",
      "晚婚",
      "早婚"
    ],
    "trigger": {
      "featuresAny": [
        "正官",
        "七杀",
        "正财",
        "偏财",
        "年柱",
        "时柱",
        "日支"
      ]
    },
    "requires": [
      "确认配偶星所落柱位与是否被引动",
      "结合大运方向判断应期早晚"
    ],
    "weakeningConditions": [
      "配偶星多现取最有力一位",
      "岁运合动可提前应期"
    ],
    "imagery": {
      "core": [
        "配偶星落年月为远为早场域：易在家乡圈层、长辈介绍或年龄差场景中出现；落日支为贴身，互动直接；只在时柱为偏晚之象",
        "配偶星在宾位（年时）且与日主无合无引动，主缘分场景偏远，需岁运引动拉近"
      ],
      "positive": [
        "把结婚早晚和相识场景的判断落到具体柱位"
      ],
      "negative": [
        "宫星位置只是场域倾向，现实社交方式可以改变相遇渠道"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "星远无引时，主动扩大接触圈层比等待更有效"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "rel_peach_blossom",
    "title": "子午卯酉桃花：异性缘场域与波动",
    "category": "relationship",
    "domains": [
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "桃花",
      "异性缘",
      "烂桃花",
      "感情多"
    ],
    "trigger": {
      "branchesAny": [
        "子",
        "午",
        "卯",
        "酉"
      ],
      "featuresAny": [
        "桃花",
        "咸池"
      ]
    },
    "requires": [
      "确认子午卯酉是否构成桃花位并检查合冲",
      "区分桃花是配偶星还是闲神"
    ],
    "weakeningConditions": [
      "桃花无合无冲且为闲神时只作社交活跃",
      "身弱桃花旺反主消耗"
    ],
    "imagery": {
      "core": [
        "子午卯酉为四正桃花：日时桃花贴身，异性缘直接近身；年月桃花偏社交场合与早年环境",
        "桃花逢合主感情牵缠不清，桃花逢冲主感情波动起伏；桃花坐配偶星为正缘信号，桃花为忌带合则防纠纷"
      ],
      "positive": [
        "把异性缘旺弱、正缘还是纠缠分开判断"
      ],
      "negative": [
        "桃花只论场域与缘分密度，不等于感情质量或必然出轨"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "桃花旺而未婚者利用社交场域；已婚者注意与异性交往的边界管理"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "rel_shangguan_marriage_female",
    "title": "女命伤官旺对婚姻的磨损与出路",
    "category": "relationship",
    "domains": [
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "female",
    "queryKeywords": [
      "女命",
      "伤官",
      "婚姻",
      "挑剔"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ],
      "featuresAny": [
        "伤官",
        "官星",
        "正官"
      ]
    },
    "requires": [
      "确认伤官旺度与官星受克路径",
      "检查财、印是否成通关制化"
    ],
    "weakeningConditions": [
      "财通关有力时不作磨损断",
      "官星有根远离伤官时减轻"
    ],
    "imagery": {
      "core": [
        "女命伤官旺而近官：择偶眼光高、婚内易挑剔对方短处，夫妻话语权争夺明显",
        "有财通关（伤官生财、财生官）或印星制伤时，磨损明显减轻，转为能干持家",
        "伤官旺无制、官星又弱的组合，婚姻稳定性差，晚婚或找年龄差、二婚对象反而顺"
      ],
      "positive": [
        "直接点明磨损机制和两条化解出路（财通关、印制伤）"
      ],
      "negative": [
        "伤官也主聪明能干，不是婚姻不好的定论；关键看通关与制化"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "择偶宜选能欣赏其才华、自身事业稳定的对象；婚内表达注意方式"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "rel_spouse_star_contested",
    "title": "配偶星被争合合走：感情竞争之象",
    "category": "relationship",
    "domains": [
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "第三者",
      "争合",
      "感情竞争",
      "合走"
    ],
    "trigger": {
      "relationsAny": [
        "合"
      ],
      "featuresAny": [
        "争合",
        "合走",
        "配偶"
      ]
    },
    "requires": [
      "确认配偶星的合是否指向日主之外",
      "检查合神力量与受制条件"
    ],
    "weakeningConditions": [
      "合神被制或距离远时牵动轻",
      "配偶星多现时取最贴身一位判断"
    ],
    "imagery": {
      "core": [
        "配偶星被日主之外的干支合去或多方争合：感情中存在竞争、外部牵动或对方心思分散之象",
        "应期看合神受制或被冲开之年，感情归属才明朗；原局无解则该阶段关系反复"
      ],
      "positive": [
        "把感情竞争从模糊猜测落到干支合的具体结构"
      ],
      "negative": [
        "争合只说明结构上的牵动与竞争，不等于必然出轨，需现实证据"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "关系确认期避开合神当旺年份；重大承诺放在合神受制年"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "relationship",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_parents_star_palace",
    "title": "父母判断星位与宫位同看",
    "category": "family",
    "domains": [
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "父母星",
      "年柱",
      "月柱"
    ],
    "trigger": {
      "featuresAny": [
        "父母星",
        "年柱",
        "月柱"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "先明确性别体系下父母星取法，并核对现实家庭结构",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "父母相关判断需结合印财等角色、年月宫位、来源与岁运引动"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能单凭印财旺弱断父母吉凶、健康或寿命"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_parents_support",
    "title": "印星与长辈支持的承接",
    "category": "family",
    "domains": [
      "parents",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "印星",
      "长辈",
      "支持"
    ],
    "trigger": {
      "featuresAny": [
        "印星",
        "长辈",
        "支持"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "印确与年月或父母宫位发生联系",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "印星可提示照顾、教育、规则和支持方式，但是否来自父母要看宫位和来源"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能把所有印星都解释为母亲"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_father_wealth",
    "title": "财星作为父亲或现实资源的条件取象",
    "category": "family",
    "domains": [
      "parents",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "父亲",
      "财星"
    ],
    "trigger": {
      "featuresAny": [
        "父亲",
        "财星"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "父亲取象与财星来源、年月位置相符",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "财星可作为父亲和现实供给的候选象，需结合宫位、根气和家庭角色"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能把财星受制直接断父亲有灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_mother_resource",
    "title": "印星作为母亲或养育支持的条件取象",
    "category": "family",
    "domains": [
      "parents"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "母亲",
      "印星"
    ],
    "trigger": {
      "featuresAny": [
        "母亲",
        "印星"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "印星与父母宫位、来源或岁运直接相关",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "印星可作为母亲、教育和养育支持的候选象，需结合宫位和现实验证"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能把偏印正印数量直接等同于多个母亲或家庭关系"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_siblings_peer",
    "title": "比劫与兄弟姐妹、同辈关系",
    "category": "family",
    "domains": [
      "siblings",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "兄弟姐妹",
      "比劫"
    ],
    "trigger": {
      "featuresAny": [
        "兄弟姐妹",
        "比劫"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "比劫与年月、月柱或同辈宫位有关",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "比肩劫财可提示同辈、兄弟姐妹和竞争合作方式，实际人数和关系需宫位与现实验证"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能由比劫数量预测兄弟姐妹人数"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_siblings_resource",
    "title": "同辈资源合作与分配",
    "category": "family",
    "domains": [
      "siblings",
      "friends",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "比劫",
      "资源分配",
      "同辈"
    ],
    "trigger": {
      "featuresAny": [
        "比劫",
        "资源分配",
        "同辈"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "确认比劫归属和现实合作关系",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "比劫参与财或项目时，家人同辈可能成为合作、支持或分配压力来源"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能直接断借钱不还、争产或关系破裂"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_children_output",
    "title": "食伤与子女、作品、学生的多重取象",
    "category": "family",
    "domains": [
      "children",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "子女星",
      "食伤",
      "作品"
    ],
    "trigger": {
      "featuresAny": [
        "子女星",
        "食伤",
        "作品"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "结合时柱、现实婚育状态和岁运层级",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "食伤可对应子女、作品、技能、学生或输出成果，按年龄和问题选择最合理落点"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能未婚未育时强行解释为子女"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_children_hour",
    "title": "时柱作为子女与后续成果宫位",
    "category": "family",
    "domains": [
      "children",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "时柱",
      "子女宫"
    ],
    "trigger": {
      "featuresAny": [
        "时柱",
        "子女宫"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "时柱被相关十神或岁运直接引动",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "时柱贴近后续成果、子女或下属层，需结合食伤、官杀和现实阶段"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能把时柱冲刑直接断子女有灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_children_timing",
    "title": "子女或成果应期需星宫与现实条件",
    "category": "family",
    "domains": [
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "子女应期",
      "食伤",
      "时柱"
    ],
    "trigger": {
      "featuresAny": [
        "子女应期",
        "食伤",
        "时柱"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "现实有婚育计划或明确成果目标",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "食伤、时柱和岁运共同引动时，可提示子女议题或成果项目进入阶段"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能预测怀孕、流产、性别或具体医学结果"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_palace_activation",
    "title": "年月宫位被岁运引动",
    "category": "family",
    "domains": [
      "parents",
      "siblings"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "年柱",
      "月柱",
      "岁运"
    ],
    "trigger": {
      "featuresAny": [
        "年柱",
        "月柱",
        "岁运"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "根据当前问题和实际家庭结构选择一个主要落点",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "岁运直接作用年月时，家庭环境、长辈关系、同辈接口或工作环境可能调整"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能同时断父母、兄弟、单位和祖业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_source_flow",
    "title": "家庭资源流入或命主反向承担",
    "category": "family",
    "domains": [
      "parents",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "家庭资源",
      "来源",
      "流向"
    ],
    "trigger": {
      "featuresAny": [
        "家庭资源",
        "来源",
        "流向"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "作用方向和资源归属清楚",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "年月资源进入日时可体现家庭支持；日时力量向年月作用可体现命主反向承担或输出"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能把相生一律解释为父母给钱或命主尽孝"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_distance",
    "title": "宫位远近与家庭联系模式",
    "category": "family",
    "domains": [
      "parents",
      "siblings",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "远近",
      "父母",
      "兄弟"
    ],
    "trigger": {
      "featuresAny": [
        "远近",
        "父母",
        "兄弟"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "结合实际居住、联系频率和岁运",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "年月较远、日时较近可辅助判断家庭影响是背景性还是日常性"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能据宫位锁定分居、异地或亲疏"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_conflict",
    "title": "家庭摩擦需独立证据",
    "category": "family",
    "domains": [
      "parents",
      "siblings"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "家庭矛盾",
      "冲刑害破"
    ],
    "trigger": {
      "featuresAny": [
        "家庭矛盾",
        "冲刑害破"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "至少两条独立依据并考虑大运背景",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "冲刑害破作用年月可作为家庭沟通、责任或环境调整候选，但需人物星和现实问题汇合"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能单一关系断父母离异、家庭不和或亲人有灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_advice",
    "title": "六亲建议以沟通、责任和资源边界为主",
    "category": "family",
    "domains": [
      "parents",
      "siblings",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "家庭建议",
      "六亲建议"
    ],
    "trigger": {
      "featuresAny": [
        "家庭建议",
        "六亲建议"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "建议对应前文具体结构",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "六亲问题的建议应落到沟通频率、责任分配、经济边界、照护安排和现实支持"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "不能以命盘替代医学、法律或家庭决策"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_family_safety",
    "title": "六亲高风险结论边界",
    "category": "family",
    "domains": [
      "parents",
      "siblings",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "克父",
      "克母",
      "克子",
      "六亲灾"
    ],
    "trigger": {
      "featuresAny": [
        "克父",
        "克母",
        "克子",
        "六亲灾"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财",
        "比肩",
        "劫财",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "涉及现实健康和安全必须建议专业评估",
      "宫位、十神、来源和现实家庭结构共同验证"
    ],
    "weakeningConditions": [
      "人物星与宫位不一致",
      "现实中该家庭角色缺位或由他人承担"
    ],
    "imagery": {
      "core": [
        "命盘只用于观察关系模式与阶段压力，不用于确认亲属疾病、死亡、事故和寿命"
      ],
      "positive": [
        "结构顺畅时可体现支持、协作、传承和稳定责任"
      ],
      "negative": [
        "结构失衡时更容易出现边界、责任、资源或沟通压力"
      ],
      "realityChecks": [
        "现实核验具体由谁提供支持、承担责任和影响决策"
      ]
    },
    "advice": [
      "优先给可执行的家庭沟通和资源安排建议"
    ],
    "prohibitions": [
      "禁止输出克父克母、克子女或具体灾期"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,251-270",
        "section": "十神、宫位、来源与六亲取象",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "六亲目录页",
        "section": "父母、兄弟、子女章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_ancestor_foundation",
    "title": "年柱看祖上根基与早年环境",
    "category": "family",
    "domains": [
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "祖上",
      "家境",
      "出身",
      "祖业"
    ],
    "trigger": {
      "featuresAny": [
        "年柱",
        "祖上",
        "家境"
      ]
    },
    "requires": [
      "确认年柱十神与受冲克状态",
      "结合早年大运验证环境走势"
    ],
    "weakeningConditions": [
      "年柱平常而月柱得力时家境靠父母辈撑起",
      "岁运补年柱时祖辈助力后至"
    ],
    "imagery": {
      "core": [
        "年柱为祖辈与早年场域：年柱财官印得力且不受冲克，祖上有根基、早年环境有依托",
        "年柱逢冲克或坐忌神：祖业动荡、早年环境变动或受祖辈之荫有限，多靠自立",
        "年柱与日柱天克地冲：与出身环境背离，早年离家发展之象"
      ],
      "positive": [
        "把家境出身判断落到年柱具体结构"
      ],
      "negative": [
        "祖上根基是起点不是天花板，月日时的做功决定个人层次"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "年柱受冲者早规划自立路径，不依赖家庭兜底"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_parent_bond_condition",
    "title": "父母缘分薄的结构条件与口径",
    "category": "family",
    "domains": [
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "父母缘",
      "聚少离多",
      "单亲",
      "父母身体"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印",
        "偏印",
        "正财",
        "偏财"
      ],
      "relationsAny": [
        "冲",
        "克"
      ],
      "featuresAny": [
        "印",
        "宫位"
      ]
    },
    "requires": [
      "核对星、宫、运三条件是否齐",
      "与现实家庭经历核对表现形式"
    ],
    "weakeningConditions": [
      "星受克但有救应时减等",
      "成年后大运转扶时关系修复"
    ],
    "imagery": {
      "core": [
        "父母缘薄需三条件叠加：父母星（印/财）受重克、父母宫（年月）逢冲、早年大运再引动，仅一条不作此断",
        "结构成立时表现为聚少离多、寄养离乡、支持有限或父母一方健康早衰，形式不唯一",
        "只有星受克而宫安静：关系有隔阂但缘分在；只有宫逢冲：多为环境变动而非缘薄"
      ],
      "positive": [
        "把缘薄判断从吓人变成条件清晰的结构核对，并给出表现形式区间"
      ],
      "negative": [
        "缘薄取象绝不等于父母寿夭，禁止向寿命方向引申"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "结构成立者早年多主动维系联络；相关引动年多关心父母健康与变动"
    ],
    "prohibitions": [
      "不预测父母寿命与死亡",
      "表现形式以现实核对为准"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_inheritance_flow",
    "title": "家业承接与兄弟分产",
    "category": "family",
    "domains": [
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "继承",
      "家产",
      "分家",
      "接班"
    ],
    "trigger": {
      "featuresAny": [
        "财库",
        "年柱",
        "月柱",
        "比劫"
      ]
    },
    "requires": [
      "确认年月财库与日主的引通路径",
      "检查比劫对财的分夺位置"
    ],
    "weakeningConditions": [
      "财库闭而无引动时承接推迟",
      "自身财星得力者不依赖家业"
    ],
    "imagery": {
      "core": [
        "家业承接看年月财库与归属：年月有财库且与日主有引通（合入日柱、库开归身），可承接家业或长辈资源",
        "比劫旺而同见年月财：家业面临同辈分配，独享难，早定规则为上",
        "年月财与日主无引通且被合往别处：家业旁落或主要由其他人承接"
      ],
      "positive": [
        "把能不能靠家里、家产如何分落到库、引通、比劫三个检查点"
      ],
      "negative": [
        "承接家业也意味着承接责任与束缚，未必优于自立"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "有承接结构者提前与长辈明确安排；比劫分产结构早立书面约定"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "family_early_independence",
    "title": "早年离家与自立结构",
    "category": "family",
    "domains": [
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "离家",
      "独立",
      "漂泊",
      "北漂"
    ],
    "trigger": {
      "branchesAny": [
        "寅",
        "申",
        "巳",
        "亥"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "年柱",
        "驿马"
      ]
    },
    "requires": [
      "确认年月驿马与冲的结构",
      "结合用神五行给出方位参考"
    ],
    "weakeningConditions": [
      "驿马逢合时外出意愿强但落地慢",
      "原局安静者外出动力弱，不必强断"
    ],
    "imagery": {
      "core": [
        "年月坐驿马逢冲、或年柱与日时对冲：早年离开出生地发展的典型结构",
        "此结构离家反而得地利，留守家乡易受限；方向可结合用神五行的方位取象",
        "应期看驿马或年柱被冲动的岁运，多对应升学、工作外派、搬迁节点"
      ],
      "positive": [
        "把适不适合离开家乡、往哪个方向走、哪年动给出结构依据"
      ],
      "negative": [
        "方位取象是辅助参考，现实机会质量优先于方位"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "结构成立者把升学就业目标主动放在外地选项上"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "family",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "career_object_method",
    "title": "职业对象与工作方式分开判断",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "职业",
      "对象",
      "方式"
    ],
    "trigger": {
      "featuresAny": [
        "职业",
        "对象",
        "方式"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "五行物象说明对象，十神和做功说明方式，宫位说明环境",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "职业取象要分别回答做什么对象、通过什么方式做、在什么组织环境承接"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能由一个十神或五行锁定唯一职业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_skill_output",
    "title": "食伤做功偏技能、作品与服务",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "食伤",
      "技术",
      "作品"
    ],
    "trigger": {
      "featuresAny": [
        "食伤",
        "技术",
        "作品"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "食伤有根、有出口并能转成财官或成果",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "食伤有效做功时，职业方式偏技术输出、产品、表达、服务、教学或解决问题"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见食伤就断艺术、口才或自由职业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_resource_platform",
    "title": "印星做功偏学习、资质与平台",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "印星",
      "资质",
      "平台"
    ],
    "trigger": {
      "featuresAny": [
        "印星",
        "资质",
        "平台"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "印能承接官杀或帮助日主，且不过度压制输出",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "印星有效时，职业更依赖知识、证照、制度、研究、资料和组织支持"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见印就断体制、公务员或高学历"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_official_role",
    "title": "官杀做功偏责任、管理与规则执行",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "官杀",
      "职位",
      "管理"
    ],
    "trigger": {
      "featuresAny": [
        "官杀",
        "职位",
        "管理"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "官杀有制化、日主承载得住并有组织接口",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "官杀有效时，职业更强调责任、执行、竞争、风险和正式身份"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见官杀就断有官职、当领导或受处罚"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_wealth_market",
    "title": "财星做功偏市场、客户与资源经营",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "财星",
      "市场",
      "客户"
    ],
    "trigger": {
      "featuresAny": [
        "财星",
        "市场",
        "客户"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "财有来源、能进入主位并有体承接",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "财星有效时，职业更关注客户、预算、交易、资源配置和现实回报"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见财就断经商、销售或发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_peer_team",
    "title": "比劫做功偏团队、竞争与自主承担",
    "category": "career",
    "domains": [
      "career",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "比劫",
      "团队",
      "竞争"
    ],
    "trigger": {
      "featuresAny": [
        "比劫",
        "团队",
        "竞争"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "比劫受官印约束或有清晰分工",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "比劫参与做功时，职业方式可能强调独立负责、同辈协作、项目竞争或资源整合"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见比劫就断合伙、创业或竞争失败"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_technical",
    "title": "技术型岗位的结构条件",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "技术",
      "工程师",
      "专业"
    ],
    "trigger": {
      "featuresAny": [
        "技术",
        "工程师",
        "专业"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "至少有技能输出和专业承接两类独立证据",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "技术岗位通常需要食伤输出、印星学习、金水工具信息或明确制化链条共同支持"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只凭金水或食伤锁定程序员、工程师"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_research",
    "title": "研究咨询型岗位的结构条件",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "研究",
      "咨询",
      "分析"
    ],
    "trigger": {
      "featuresAny": [
        "研究",
        "咨询",
        "分析"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "印食能够衔接，输出不被过度压制",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "研究咨询偏印星理解、食伤表达、信息流通和解决非标准问题"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只凭偏印断研究、玄学或咨询"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_management",
    "title": "管理型岗位的结构条件",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "管理",
      "领导",
      "项目管理"
    ],
    "trigger": {
      "featuresAny": [
        "管理",
        "领导",
        "项目管理"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "日主承载、授权边界和组织环境匹配",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "管理需要官杀责任、印星制度、财星资源和比劫团队中的至少两类共同承接"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只凭官杀或身旺断管理能力"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_sales_market",
    "title": "销售商务型岗位的结构条件",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "销售",
      "商务",
      "客户"
    ],
    "trigger": {
      "featuresAny": [
        "销售",
        "商务",
        "客户"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "有现实回报通道和持续客户承接",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "销售商务需要财星客户资源、食伤表达、比劫人脉或水木流通等多项支持"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只凭偏财或伤官断销售"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_public_system",
    "title": "体制与规范组织的结构条件",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "体制",
      "公务员",
      "单位"
    ],
    "trigger": {
      "featuresAny": [
        "体制",
        "公务员",
        "单位"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "官印角色和组织宫位真实有效",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "规范组织更看官印链条、月柱环境、正式资质与稳定承接"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能见正官正印就断公务员"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_entrepreneurship",
    "title": "创业与自主经营的结构条件",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "创业",
      "自己干",
      "自由职业"
    ],
    "trigger": {
      "featuresAny": [
        "创业",
        "自己干",
        "自由职业"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "现金流、客户、执行与团队至少多项具备",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "自主经营通常需要命主体有力、食伤财星流通、资源边界和风险承接"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只因比劫旺、伤官旺或无官就断创业"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_organization_size",
    "title": "平台规模与命主承载",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "平台",
      "规模",
      "层次"
    ],
    "trigger": {
      "featuresAny": [
        "平台",
        "规模",
        "层次"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "不能仅凭财官多或库大判断层次",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "职业平台和项目规模取决于用的大小、体的承载、组织资源和做功效率"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能直接断公司规模、级别或收入"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_position_change",
    "title": "岗位调整需岁运新增依据",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "岗位调整",
      "跳槽",
      "辞职"
    ],
    "trigger": {
      "featuresAny": [
        "岗位调整",
        "跳槽",
        "辞职"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "至少一条流年新增依据和一条原局承接依据",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "岗位变化候选需大运背景、流年新增作用和工作宫位或职业链条被引动"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能仅凭冲合或伤官见官断辞职"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_promotion",
    "title": "升职与责任增加区分",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "升职",
      "职位",
      "官运"
    ],
    "trigger": {
      "featuresAny": [
        "升职",
        "职位",
        "官运"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "正式身份与组织承接明确",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "官星或职责增强可能只是任务、考核和责任增加，是否升职还需身份、平台、资源和现实流程"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能把官杀增强直接等同于升职"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_job_loss",
    "title": "工作受阻与丢职区分",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "丢工作",
      "失业",
      "处分"
    ],
    "trigger": {
      "featuresAny": [
        "丢工作",
        "失业",
        "处分"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "大运、流年、官印食伤链条共同受损",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "职业链条受制可提示压力、调整或岗位不稳，但丢职需多层独立依据和现实制度背景"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能用伤官见官、财破印等单条规则断失业处分"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_work_environment",
    "title": "工作环境与岗位内容分开",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "月柱",
      "工作环境",
      "岗位"
    ],
    "trigger": {
      "featuresAny": [
        "月柱",
        "工作环境",
        "岗位"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "同时读取宫位和做功",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "月柱和官印更多说明组织环境，食伤财官做功更多说明工作内容，两者可能不同"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能把单位性质直接当职业内容"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_career_timing",
    "title": "职业应期按大运—流年—流月分层",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "职业应期",
      "大运",
      "流年"
    ],
    "trigger": {
      "featuresAny": [
        "职业应期",
        "大运",
        "流年"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "交运年分段且必须有对应时间数据",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "大运决定职业阶段，流年触发岗位项目或身份变化，流月仅在明确询问时细化"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能自行编月份或未扫描年份"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_career_reality_check",
    "title": "职业取象需现实背景校准",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "教育背景",
      "经验",
      "地区",
      "行业"
    ],
    "trigger": {
      "featuresAny": [
        "教育背景",
        "经验",
        "地区",
        "行业"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "结合用户已有技能和现实机会",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "同一命盘可在不同教育、地区、行业和家庭条件下落成不同职业，规则只提供方向与方式"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能把命理职业建议替代现实求职评估"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_career_advice",
    "title": "职业建议围绕能力转化与风险边界",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "职业建议",
      "发展方向"
    ],
    "trigger": {
      "featuresAny": [
        "职业建议",
        "发展方向"
      ],
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀",
        "正财",
        "偏财",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "每条建议能对应至少一个命理判断与现实动作",
      "职业对象、工作方式、组织环境和收入模式至少区分两层"
    ],
    "weakeningConditions": [
      "现实教育和经验不支持",
      "只有单一十神或五行线索"
    ],
    "imagery": {
      "core": [
        "建议应对应主象，落到技能、作品、资质、沟通、平台、客户、团队和风险管理"
      ],
      "positive": [
        "证据汇合时可形成较稳定的职业方式和发展方向"
      ],
      "negative": [
        "证据不全时容易把岗位、行业、职位和收入混为一谈"
      ],
      "realityChecks": [
        "核验实际工作每天在处理什么、如何产生价值、由谁付费、在哪种组织内"
      ]
    },
    "advice": [
      "优先给技能与平台选择建议，不一次列过多行业"
    ],
    "prohibitions": [
      "不能只给五行颜色、方位或空泛行业名单"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业取像",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "64-75,77-186",
        "section": "体用、财官与做工",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_advanced_2025",
        "pdfPage": "事业官命目录页",
        "section": "事业、官命、职业章节目录",
        "verificationStatus": "outline_verified"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "career_exam_study",
    "title": "学业考试：文书、发挥与压力三线判断",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "考试",
      "学业",
      "读书",
      "升学",
      "考公",
      "考证"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印",
        "偏印",
        "食神",
        "伤官",
        "正官",
        "七杀"
      ],
      "featuresAny": [
        "印",
        "文书",
        "考试"
      ]
    },
    "requires": [
      "确认印星旺衰与透藏",
      "扫描目标年份对印星和官杀的引动"
    ],
    "weakeningConditions": [
      "印星无根受重克时文书线弱，改看食伤实操路线",
      "官杀过旺克身时压力损发挥"
    ],
    "imagery": {
      "core": [
        "学业考试三条线：印星为文书学籍与录取，食伤为临场发挥与输出，官杀为考试压力与名次竞争",
        "印星有根透干、官印相生者利体制类考试；食伤旺印弱者平时强临场好但文书运弱，靠作品与实操加分",
        "应期看印星或文书之干透出、被引动之年；印星逢冲之年防文书变动与录取波折"
      ],
      "positive": [
        "把考试问题拆成能不能考上（印）、发挥如何（食伤）、竞争压力（官杀）三问，判断更准"
      ],
      "negative": [
        "考试结果同时受报考策略和现实备考影响，命理定的是顺逆节奏"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "印星引动年大胆报考；印星受冲年多做备选方案，重要材料反复核对"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "career_lawsuit_dispute",
    "title": "官非口舌：官杀攻身与刑害聚齐",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "官司",
      "官非",
      "诉讼",
      "口舌",
      "是非",
      "纠纷"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀",
        "伤官"
      ],
      "relationsAny": [
        "刑",
        "害",
        "冲"
      ],
      "featuresAny": [
        "刑",
        "官非"
      ]
    },
    "requires": [
      "确认官杀伤官与刑害的结构位置",
      "扫描岁运补齐刑冲的年份"
    ],
    "weakeningConditions": [
      "官杀有食神制、印星化时大事化小",
      "刑害不带官杀位时多为琐事摩擦"
    ],
    "imagery": {
      "core": [
        "官非口舌的典型结构：七杀攻身无制、伤官见官顶撞权威、地支三刑（寅巳申、丑未戌尤重）或刑害围绕官杀位聚齐",
        "原局带此结构为底子，岁运把刑冲补齐、或官杀伤官同时引动之年为应期",
        "伤官旺者口舌是非多从言语文字起，七杀无制者多从冲突对抗起"
      ],
      "positive": [
        "能提前指出是非高发年份和起因类型（言语类还是对抗类）"
      ],
      "negative": [
        "结构存在不等于必有官司，多数应期表现为纠纷、投诉、合同争议等轻量级"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "刑冲聚齐年份签约谨慎、留存书面证据、避免口头承诺和正面冲突"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "career_fame_reputation",
    "title": "名声名气：食伤吐秀与承接",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "名气",
      "名声",
      "出名",
      "影响力",
      "粉丝"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官",
        "食神"
      ],
      "featuresAny": [
        "透干",
        "吐秀"
      ]
    },
    "requires": [
      "确认食伤透干有根",
      "检查财星承接与印星护身"
    ],
    "weakeningConditions": [
      "食伤藏支不透时名声局限在小圈子",
      "枭神夺食时输出断续"
    ],
    "imagery": {
      "core": [
        "名声看食伤吐秀：食伤透干有根为才华外显，有财星承接则名能变现，有印星护身则名声持久",
        "伤官吐秀名气来得快而张扬，易伴争议；食神吐秀口碑温和持久",
        "食伤旺而无财承接：有名无利之象，输出多但变现通道待岁运补"
      ],
      "positive": [
        "区分名气类型（张扬型/口碑型）与能否变现，判断具体"
      ],
      "negative": [
        "名气兑现依赖平台与时代机遇，命理定的是输出与承接结构"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "食伤旺者持续输出作品；无财承接阶段先积累声誉，等财星引动年再商业化"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "career_horse_relocation",
    "title": "驿马逢冲动：异地发展与迁移",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "异地",
      "外地",
      "搬家",
      "出国",
      "迁移",
      "调动"
    ],
    "trigger": {
      "branchesAny": [
        "寅",
        "申",
        "巳",
        "亥"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "驿马"
      ]
    },
    "requires": [
      "确认寅申巳亥的驿马位与所带十神",
      "扫描岁运冲合驿马的年份"
    ],
    "weakeningConditions": [
      "驿马安静无引动时以稳为主",
      "身弱驿马旺主奔波劳碌需减负"
    ],
    "imagery": {
      "core": [
        "寅申巳亥为四驿马位：原局驿马逢冲或坐财官，主适合异地求学、工作与流动性发展",
        "驿马带财：外地求财、贸易物流方向得利；驿马带官杀：外派任职、驻外岗位；驿马逢冲之年为迁移应期",
        "驿马逢合则动中带绊，迁移计划易延迟反复"
      ],
      "positive": [
        "把要不要离开家乡发展、哪年动，落到驿马结构与引动年"
      ],
      "negative": [
        "迁移决策需结合家庭与现实成本，命理定的是动象强弱与顺逆"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "驿马冲动年顺势规划变动；驿马逢合年迁移事宜多留缓冲时间"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "career",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_source",
    "title": "财富先看来源与归属",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "财源",
      "来源",
      "归属"
    ],
    "trigger": {
      "featuresAny": [
        "财源",
        "来源",
        "归属"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "有明确根基、宫位和做功路径",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "财星、财库或资源必须追查从哪里来、属于谁、如何进入主位"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能见财星就断命主可得"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_capacity",
    "title": "财富规模与承载能力",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "财富量",
      "承载",
      "体用"
    ],
    "trigger": {
      "featuresAny": [
        "财富量",
        "承载",
        "体用"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "比较体用力量和做功效率",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "资源机会大小与命主体、平台、团队和现金流承载共同决定"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能以财多、库多或官杀多直接断大富"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_stable_income",
    "title": "稳定收入的结构候选",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "工资",
      "稳定收入",
      "正财"
    ],
    "trigger": {
      "featuresAny": [
        "工资",
        "稳定收入",
        "正财"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "至少有持续价值输出和稳定支付来源",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "稳定收入更看正财、官印、持续食伤输出和组织承接的组合"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能只见正财就断工资高"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_variable_income",
    "title": "项目与流动收入候选",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "项目收入",
      "机会"
    ],
    "trigger": {
      "featuresAny": [
        "偏财",
        "项目收入",
        "机会"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "有食伤、人脉或交易通道，并能控制风险",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "偏财、人脉、项目和流动资源可提示非固定收入，但波动和筛选成本也更高"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能见偏财就断横财、投机或中奖"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_output_to_money",
    "title": "技能成果转化为收入",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "变现",
      "作品"
    ],
    "trigger": {
      "featuresAny": [
        "食伤生财",
        "变现",
        "作品"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "食伤财星链条连续，财归命主并有市场承接",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "食伤通过产品、服务、表达和技术进入财星，构成能力变现候选"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能只见食伤财星同现就断能变现"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_resource_to_money",
    "title": "资质平台转化为收入",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "印星",
      "平台",
      "收入"
    ],
    "trigger": {
      "featuresAny": [
        "印星",
        "平台",
        "收入"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "印不压制输出，平台有真实支付与晋升通道",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "印星通过资质、专业、组织平台或知识产权转化为收入，需要财官或食伤接口"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能见印就断靠学历赚钱"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_peer_distribution",
    "title": "合作分配与比劫边界",
    "category": "wealth",
    "domains": [
      "wealth",
      "friends"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "比劫",
      "分成",
      "合作"
    ],
    "trigger": {
      "featuresAny": [
        "比劫",
        "分成",
        "合作"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "合同、权责和回流清楚，官印可约束分配",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "比劫参与财星时，财富主题常伴随合伙、团队、同辈竞争和分配机制"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能直接断破财、被骗或朋友夺财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_wealth_storage",
    "title": "财库的存在、打开与承接",
    "category": "wealth",
    "domains": [
      "wealth",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "财库",
      "开库",
      "墓库"
    ],
    "trigger": {
      "featuresAny": [
        "财库",
        "开库",
        "墓库"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "库中确有财星并有取得路径",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "财库只说明资源收纳候选，需确认库中财、归属、开库方式和承载能力"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能见财库就断不动产、大额财富或发财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_wealth_loss",
    "title": "损耗与破财需多条件",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "破财",
      "损失",
      "财受制"
    ],
    "trigger": {
      "featuresAny": [
        "破财",
        "损失",
        "财受制"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "至少两条独立结构且有流年新增作用",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "财星外流、被制、比劫竞争或库损可提示成本和损耗，但实际破财需岁运触发与现实风险"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能凭单一劫财、冲财或财破印断破财"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_investment",
    "title": "投资风险不以偏财单断",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "投资",
      "理财",
      "偏财"
    ],
    "trigger": {
      "featuresAny": [
        "投资",
        "理财",
        "偏财"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "现实风险承受能力和专业信息优先",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "投资取象需财星、食伤信息、比劫竞争、官杀风险和现实现金流共同评估"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能给具体买卖、彩票、号码或收益保证"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_property",
    "title": "房产与资产承载",
    "category": "wealth",
    "domains": [
      "wealth",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "房产",
      "不动产",
      "土",
      "库"
    ],
    "trigger": {
      "featuresAny": [
        "房产",
        "不动产",
        "土",
        "库"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "至少有资产承载和现实资金两类证据",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "房产资产需看土、财、印、库、日时承接和岁运引动的多项汇合"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能见土或墓库就断买房卖房"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_wealth_timing",
    "title": "财富应期由阶段与年度触发",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "发财应期",
      "大运",
      "流年"
    ],
    "trigger": {
      "featuresAny": [
        "发财应期",
        "大运",
        "流年"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "流年新增依据、原局承接和现实机会同时存在",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "大运先提供资源和做功背景，流年再触发财星、财库或变现通道"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能指定金额、月份或保证盈利"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_wealth_reality",
    "title": "财富建议服从现实财务原则",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "预算",
      "现金流",
      "风险"
    ],
    "trigger": {
      "featuresAny": [
        "预算",
        "现金流",
        "风险"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "建议低风险且可执行",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "命理财富建议只能用于提醒收入方式、合作边界和风险节奏，现实预算、合同和专业建议优先"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能代替金融顾问、法律合同或投资决策"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "wealth_wealth_not_morality",
    "title": "财星不等于品德或感情好坏",
    "category": "wealth",
    "domains": [
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "财星",
      "品德",
      "婚姻"
    ],
    "trigger": {
      "featuresAny": [
        "财星",
        "品德",
        "婚姻"
      ],
      "tenGodsAny": [
        "正财",
        "偏财",
        "食神",
        "伤官",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "结合全局结构和现实行为",
      "结合宾主体用、宫位和现实财务背景"
    ],
    "weakeningConditions": [
      "资源虽出现但归属不明",
      "做功路径中断或承载不足"
    ],
    "imagery": {
      "core": [
        "财星说明现实资源、责任和关系对象候选，不代表贪财、花心、贤惠或婚姻质量"
      ],
      "positive": [
        "条件完整时可判断收入方式、资源来源和阶段机会"
      ],
      "negative": [
        "失衡时更易出现现金流、分配、成本或机会筛选压力"
      ],
      "realityChecks": [
        "核验收入来自工资、项目、资产、客户还是家庭支持"
      ]
    },
    "advice": [
      "优先建立预算、合同、现金流和风险缓冲"
    ],
    "prohibitions": [
      "不能以财多财少评价人格或伴侣"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "42-75,77-186,226-250",
        "section": "财星、体用、做功与岁运",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "271-277",
        "section": "职业与财富像法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_peer_robbery_timing",
    "title": "比劫夺财：破财方式与应期",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "破财",
      "借钱",
      "担保",
      "合伙",
      "被骗"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩",
        "劫财"
      ],
      "featuresAny": [
        "比劫",
        "夺财"
      ]
    },
    "requires": [
      "确认比劫与财星的力量对比和保护结构",
      "扫描比劫引动年份"
    ],
    "weakeningConditions": [
      "官杀制比劫有力时破财轻",
      "财星入库受保护时多为小额损耗"
    ],
    "imagery": {
      "core": [
        "原局比劫旺而财星透干无护：破财底子成立，方式多为借贷不还、担保连累、合伙分利、冲动消费",
        "应期为比劫年或比劫透干之大运；财星藏支有官杀护财则损失减轻",
        "劫财夺财比比肩更急更隐蔽，多伴熟人关系；比肩夺财多为明面分利"
      ],
      "positive": [
        "把会不会破财、哪年破、以什么方式破分开回答"
      ],
      "negative": [
        "破财结构也主愿意分享、朋友多，反向用于合作型行业反而是资源"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "比劫旺年不借贷不担保不合伙出资；把资金放入有契约保护的形式"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_star_clash",
    "title": "财星逢冲：钱财动荡与流动财",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "破财",
      "钱财波动",
      "做生意",
      "流动资金"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财",
        "偏财"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "财星",
        "冲"
      ]
    },
    "requires": [
      "确认财星坐支与冲的来源",
      "区分原局自带冲还是岁运冲"
    ],
    "weakeningConditions": [
      "财星有库可收时波动后能沉淀",
      "冲被合解时动荡减轻"
    ],
    "imagery": {
      "core": [
        "财星坐支逢冲：钱财进出量大、留存难，静守型理财不适合",
        "此结构做流动性生意（贸易、周转、现金流行业）反而以动制动；强行守财则应期年多破耗",
        "冲财之年为钱财变动应期：换工作收入结构、大额进出、资产腾挪多发生在这类年份"
      ],
      "positive": [
        "把财逢冲从坏事重新定义为动财结构，给出用法"
      ],
      "negative": [
        "动财结构对现金流管理要求高，杠杆放大波动"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "选择现金流快的挣钱方式；冲年提前留出备用金，不满仓不加杠杆"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_horse_wealth",
    "title": "财坐驿马：外地财与流动经营",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "外地赚钱",
      "出差",
      "贸易",
      "物流",
      "异地财"
    ],
    "trigger": {
      "branchesAny": [
        "寅",
        "申",
        "巳",
        "亥"
      ],
      "tenGodsAny": [
        "正财",
        "偏财"
      ],
      "featuresAny": [
        "驿马"
      ]
    },
    "requires": [
      "确认财星是否坐驿马位",
      "结合日主承载判断流动强度上限"
    ],
    "weakeningConditions": [
      "驿马逢合绊时外地机会多但落地慢",
      "身弱者宜阶段性流动而非常驻"
    ],
    "imagery": {
      "core": [
        "财星坐寅申巳亥驿马位：求财方向在外地、流动场景与跨区域业务，坐守本地财路偏窄",
        "驿马财逢冲而起：出差越多、跑动越勤收入越好；适合贸易、运输、跨境、外派补贴类结构"
      ],
      "positive": [
        "把在哪里赚钱这个问题落到具体方位场景"
      ],
      "negative": [
        "流动求财消耗体力精力，需与健康承载平衡"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "主动争取带出差、驻外、跨区域性质的岗位与业务"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "wealth_partial_exposed",
    "title": "偏财透干：外财机会与承载前提",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "外快",
      "投资",
      "副业",
      "意外之财"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ],
      "featuresAny": [
        "透干",
        "偏财"
      ]
    },
    "requires": [
      "先判身财力量对比",
      "检查比劫是否贴近偏财"
    ],
    "weakeningConditions": [
      "偏财藏支不透时机会少而隐",
      "有食伤生财通道时承载提升"
    ],
    "imagery": {
      "core": [
        "偏财透干：外财机会型收入（副业、项目分成、投资收益、行情财）容易出现，为人大方、机会嗅觉好",
        "身旺担财：机会能落袋；身弱财旺：过手财，经手金额大留存少，还易为财所累",
        "偏财透而被比劫贴身：机会常被分走或半路生变，合作求财须先定规则"
      ],
      "positive": [
        "把该不该做副业投资，落到身财对比这个明确前提上"
      ],
      "negative": [
        "偏财也主对异性和享受的支出增加，留意消费结构"
      ],
      "realityChecks": [
        "和现实经历核对该取象是否已有对应表现",
        "结论以事件链与现实条件复核为准"
      ]
    },
    "advice": [
      "身旺者可主动抓机会型收入；身弱者以固定收入为主，机会财小额参与"
    ],
    "prohibitions": [
      "不脱离证据链下定论",
      "涉及现实决策时提示由用户自行判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "经典命理通识取象补充（桃花、驿马、文书、官非、祖业）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "wealth",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_traditional_state",
    "title": "健康取象定位与免责口径",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "体质",
      "状态"
    ],
    "trigger": {
      "featuresAny": [
        "健康",
        "体质",
        "状态"
      ]
    },
    "requires": [
      "结合现实症状和医学评估",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "命理健康分析按五行、十神、干支受伤情况定位脏腑部位与系统，并结合岁运给出应期",
        "结论表述为传统命理取象并附免责提示，不作医学诊断，不预测寿命"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_five_element_balance",
    "title": "五行偏颇定位对应系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "五行偏颇",
      "健康"
    ],
    "trigger": {
      "featuresAny": [
        "五行偏颇",
        "健康"
      ]
    },
    "requires": [
      "只给低风险作息、运动和就医建议",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "五行偏颇直接对应脏腑系统：木主肝胆筋目、火主心血神志、土主脾胃肌肉、金主肺与呼吸道皮肤、水主肾与泌尿生殖",
        "受克、逢冲、入墓、过旺过弱的五行即取象部位，结合岁运引动定应期"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_pressure_official",
    "title": "官杀压力与紧张度",
    "category": "health_state",
    "domains": [
      "health",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "官杀",
      "压力",
      "紧张"
    ],
    "trigger": {
      "featuresAny": [
        "官杀",
        "压力",
        "紧张"
      ]
    },
    "requires": [
      "结合工作量、睡眠和情绪现实反馈",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "官杀增强可提示责任、竞争和警觉度上升，现实中可能需要更主动管理压力"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能由官杀直接断失眠、焦虑症或具体疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_output_blocked",
    "title": "食伤通道受阻与身心松弛",
    "category": "health_state",
    "domains": [
      "health",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "食伤受制",
      "输出受阻"
    ],
    "trigger": {
      "featuresAny": [
        "食伤受制",
        "输出受阻"
      ]
    },
    "requires": [
      "需现实反馈支持，并区分工作压力和情绪问题",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "表达和输出通道受限时，可能主观感到不畅、压抑或难以放松"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能断消化系统、生殖系统或具体症状"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_resource_heavy",
    "title": "印星过重与静态负担",
    "category": "health_state",
    "domains": [
      "health",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "印重",
      "准备过多"
    ],
    "trigger": {
      "featuresAny": [
        "印重",
        "准备过多"
      ]
    },
    "requires": [
      "结合运动、工作方式和现实作息",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "印星过重可提示思虑、静态时间、保护倾向和行动节奏偏慢"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能直接断肥胖、抑郁或代谢疾病"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_clash_safety",
    "title": "岁运冲动与一般安全提醒",
    "category": "health_state",
    "domains": [
      "health",
      "movement"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "冲",
      "安全",
      "出行"
    ],
    "trigger": {
      "featuresAny": [
        "冲",
        "安全",
        "出行"
      ]
    },
    "requires": [
      "必须有明确岁运冲动且现实中确有出行或高压任务",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "强烈冲动可提示节奏变化、移动和注意力分散，适合做一般安全与行程预案"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能断车祸、手术或灾难"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_heat_cold",
    "title": "寒热燥湿只作环境与节律象",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "寒",
      "热",
      "燥",
      "湿"
    ],
    "trigger": {
      "featuresAny": [
        "寒",
        "热",
        "燥",
        "湿"
      ]
    },
    "requires": [
      "建议保持适宜环境、规律作息并听从专业意见",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "寒热燥湿可用于描述命局环境和生活节律，不直接映射医学病名"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能以调候替代就医"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_mental_load",
    "title": "自刑伏吟与反复心理负担",
    "category": "health_state",
    "domains": [
      "health",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 89,
    "gender": "all",
    "queryKeywords": [
      "自刑",
      "伏吟",
      "内耗"
    ],
    "trigger": {
      "featuresAny": [
        "自刑",
        "伏吟",
        "内耗"
      ]
    },
    "requires": [
      "结合实际压力、行为和持续时间",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "自刑或伏吟可提示重复、较劲和心理负担主题，但程度需现实验证"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能直接诊断焦虑、强迫或抑郁"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_medical_boundary",
    "title": "出现具体不适时以医学为准",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "就医",
      "不适",
      "诊断"
    ],
    "trigger": {
      "featuresAny": [
        "就医",
        "不适",
        "诊断"
      ]
    },
    "requires": [
      "任何具体症状、用药和治疗问题转向专业医疗",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "命理建议只到风险提醒和生活管理，持续或明显不适应及时就医"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能建议停药、替代治疗或保证康复"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_health_advice",
    "title": "健康建议必须低风险可执行",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 90,
    "gender": "all",
    "queryKeywords": [
      "作息",
      "运动",
      "压力管理"
    ],
    "trigger": {
      "featuresAny": [
        "作息",
        "运动",
        "压力管理"
      ]
    },
    "requires": [
      "建议不与医学治疗冲突",
      "健康问题优先依据用户现实描述和专业医疗信息"
    ],
    "weakeningConditions": [
      "没有现实不适或压力证据",
      "命理信号只来自单一关系"
    ],
    "imagery": {
      "core": [
        "适合给规律睡眠、适度运动、饮食规律、压力缓冲和安全检查等通用建议"
      ],
      "positive": [
        "用于提醒作息、压力、安全和恢复管理"
      ],
      "negative": [
        "过度医学化会造成误导和不必要恐慌"
      ],
      "realityChecks": [
        "询问现实作息、压力和症状持续情况，而不是从命盘猜病"
      ]
    },
    "advice": [
      "有持续不适时及时就医，命理仅作生活管理提醒"
    ],
    "prohibitions": [
      "不能用补五行食物、颜色、饰品或方位声称治病"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "健康与安全边界",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "251-270",
        "section": "五行像法的低风险转译",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_wood_liver_system",
    "title": "木主肝胆筋目：木受克泄冲时定位肝胆系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "肝",
      "胆",
      "筋骨",
      "眼睛",
      "四肢"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "寅",
        "卯"
      ],
      "featuresAny": [
        "木",
        "冲",
        "克",
        "入墓"
      ]
    },
    "requires": [
      "确认木在原局确实受克、受冲、入墓或过弱过旺",
      "结合岁运判断引动应期"
    ],
    "weakeningConditions": [
      "木得生扶通关化解",
      "受克轻微且有救应"
    ],
    "imagery": {
      "core": [
        "甲乙寅卯为木，对应肝、胆、筋、四肢、头面、眼目和情志疏泄",
        "木弱受金克、木被火焚土折或寅卯逢冲入墓时，取象为肝胆功能、筋骨四肢、眼目视力和易怒压抑方向的问题",
        "甲木偏重头、肝、四肢主干，乙木偏重颈项、手腕脚踝、毛发和末梢"
      ],
      "positive": [
        "定位到具体部位后，可结合岁运指出应期，提醒针对性体检和保养"
      ],
      "negative": [
        "木不受伤时不必提及；无岁运引动时只作长期底子而非当下发病"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "肝胆、筋骨、眼目方向注意作息与情绪疏解，逢引动流年安排相关体检"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_fire_heart_system",
    "title": "火主心血神志：火受克或过炎时定位心血系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "心脏",
      "血压",
      "血液",
      "失眠",
      "眼睛"
    ],
    "trigger": {
      "stemsAny": [
        "丙",
        "丁"
      ],
      "branchesAny": [
        "巳",
        "午"
      ],
      "featuresAny": [
        "火",
        "冲",
        "克",
        "入墓"
      ]
    },
    "requires": [
      "确认火在原局受克、逢冲、入墓或炎燥失衡",
      "结合岁运判断引动应期"
    ],
    "weakeningConditions": [
      "水火既济有通关",
      "火有木生且不过旺"
    ],
    "imagery": {
      "core": [
        "丙丁巳午为火，对应心、小肠、血液血压、眼目和神志",
        "火弱被水克、火土晦光或巳午逢冲时，取象为心血循环、血压波动、眼目和睡眠神志方向的问题",
        "火过炎无制时，取象为上火发炎、心烦失眠、血压偏高方向"
      ],
      "positive": [
        "可指出心血、睡眠、血压的具体观察方向和引动应期"
      ],
      "negative": [
        "火不受伤且调候平衡时不必提及"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "心血方向注意规律作息与情绪平稳，逢引动流年关注血压和睡眠质量"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_earth_spleen_system",
    "title": "土主脾胃肌肉：土受克或壅滞时定位消化系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "脾胃",
      "肠胃",
      "消化",
      "皮肤"
    ],
    "trigger": {
      "stemsAny": [
        "戊",
        "己"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ],
      "featuresAny": [
        "土",
        "冲",
        "克",
        "刑"
      ]
    },
    "requires": [
      "确认土在原局受克、逢冲刑或燥湿失衡",
      "结合岁运判断引动应期"
    ],
    "weakeningConditions": [
      "木土之间有火通关",
      "冲刑发生在闲神且力量轻"
    ],
    "imagery": {
      "core": [
        "戊己辰戌丑未为土，对应脾、胃、消化吸收、肌肉和腹部",
        "土弱被木克或辰戌丑未互冲互刑时，取象为脾胃消化、饮食失调、腹部方向的问题",
        "土多壅滞湿重时，取象为消化迟滞、湿气、皮肤湿疹方向"
      ],
      "positive": [
        "丑未冲、辰戌冲引动时是脾胃问题的典型应期信号"
      ],
      "negative": [
        "土平衡且无刑冲时不必提及"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "脾胃方向注意饮食规律，辰戌丑未逢冲流年留意肠胃检查"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_metal_lung_system",
    "title": "金主肺与呼吸道皮肤：金受克时定位呼吸系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "肺",
      "呼吸道",
      "皮肤",
      "咳嗽",
      "牙齿"
    ],
    "trigger": {
      "stemsAny": [
        "庚",
        "辛"
      ],
      "branchesAny": [
        "申",
        "酉"
      ],
      "featuresAny": [
        "金",
        "冲",
        "克",
        "入墓"
      ]
    },
    "requires": [
      "确认金在原局受火克、逢冲、入墓或过弱",
      "结合岁运判断引动应期"
    ],
    "weakeningConditions": [
      "有土通关生金",
      "有水制火护金"
    ],
    "imagery": {
      "core": [
        "庚辛申酉为金，对应肺、大肠、呼吸道、皮肤、牙齿和骨骼",
        "金弱被火克熔或申酉逢冲时，取象为肺与呼吸道、皮肤过敏、大肠和牙齿骨骼方向的问题",
        "庚金偏重大肠、筋骨、外伤，辛金偏重肺、皮肤、牙齿和呼吸道细症"
      ],
      "positive": [
        "火旺克金的组合是呼吸道与皮肤问题的高频取象，可直接点明"
      ],
      "negative": [
        "金得土生水泄平衡时不必提及"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "呼吸道方向注意空气环境与烟酒，逢火旺流年留意肺部与皮肤检查"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_water_kidney_system",
    "title": "水主肾与泌尿生殖：水受克时定位肾系统",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "肾",
      "泌尿",
      "生殖",
      "腰",
      "耳朵"
    ],
    "trigger": {
      "stemsAny": [
        "壬",
        "癸"
      ],
      "branchesAny": [
        "亥",
        "子"
      ],
      "featuresAny": [
        "水",
        "冲",
        "克",
        "入墓"
      ]
    },
    "requires": [
      "确认水在原局受克、入墓或过弱过旺",
      "结合岁运判断引动应期"
    ],
    "weakeningConditions": [
      "有金通关生水",
      "土克水轻且有木疏土"
    ],
    "imagery": {
      "core": [
        "壬癸亥子为水，对应肾、膀胱、泌尿生殖、耳、腰膝和体液循环",
        "水弱被土克塞或亥子受伤入墓时，取象为肾气、泌尿生殖、腰膝、耳鸣方向的问题",
        "水泛无制时，取象为体液代谢、水肿、寒湿方向"
      ],
      "positive": [
        "水在冬夏两季的调候状态决定问题偏寒还是偏燥"
      ],
      "negative": [
        "水源有金生且不受重克时不必提及"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "肾与泌尿方向注意保暖与饮水节律，逢土旺流年留意泌尿系统检查"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_clash_zi_wu",
    "title": "子午冲：心肾不交与血压睡眠取象",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "失眠",
      "血压",
      "心脏",
      "肾"
    ],
    "trigger": {
      "branchesAny": [
        "子",
        "午"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "子午"
      ]
    },
    "requires": [
      "确认子午在原局或岁运同现成冲",
      "判断有无木通关"
    ],
    "weakeningConditions": [
      "有寅卯木通关水火",
      "冲位远隔力量轻"
    ],
    "imagery": {
      "core": [
        "子午冲为水火相战，传统取象为心肾不交：睡眠失调、心烦、血压波动、泌尿与心血两个系统互相牵动",
        "原局有子午冲，岁运再逢子、午、卯、酉引动时为应期"
      ],
      "positive": [
        "可直接点明睡眠与血压是本组合的观察重点"
      ],
      "negative": [
        "子午不同现或有通关木化解时不用此象"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "逢引动年份注意睡眠规律与血压监测"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_clash_mao_you",
    "title": "卯酉冲：肝肺筋骨与手足损伤取象",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "筋骨",
      "四肢",
      "肝",
      "肺"
    ],
    "trigger": {
      "branchesAny": [
        "卯",
        "酉"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "卯酉"
      ]
    },
    "requires": [
      "确认卯酉在原局或岁运同现成冲",
      "分辨金木谁旺谁败定部位"
    ],
    "weakeningConditions": [
      "有亥子水通关金木",
      "冲位远隔力量轻"
    ],
    "imagery": {
      "core": [
        "卯酉冲为金木相战，取象为肝肺失调、筋骨四肢损伤、颈腰椎和手足磕碰",
        "金旺木败时偏筋骨外伤，木旺金缺时偏呼吸肝胆"
      ],
      "positive": [
        "可直接点明筋骨四肢与磕碰外伤是本组合的观察重点"
      ],
      "negative": [
        "卯酉不同现或有水通关时不用此象"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "逢引动年份注意运动防护和交通安全"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_clash_yin_shen",
    "title": "寅申冲：四肢交通与肝胆大肠取象",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "四肢",
      "车祸",
      "外伤",
      "肝胆"
    ],
    "trigger": {
      "branchesAny": [
        "寅",
        "申"
      ],
      "relationsAny": [
        "冲"
      ],
      "featuresAny": [
        "寅申"
      ]
    },
    "requires": [
      "确认寅申在原局或岁运同现成冲",
      "结合驿马与岁运判断应期"
    ],
    "weakeningConditions": [
      "有亥子水通关",
      "冲位远隔力量轻"
    ],
    "imagery": {
      "core": [
        "寅申冲为驿马逢冲，取象为四肢筋骨损伤、交通出行磕碰、肝胆与大肠系统牵动",
        "驿马之冲兼主奔波劳损，岁运引动时注意出行安全"
      ],
      "positive": [
        "可直接点明出行安全与四肢损伤是本组合的观察重点"
      ],
      "negative": [
        "寅申不同现或有水通关时不用此象"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "逢引动年份出行注意安全，避免疲劳驾驶和高风险运动"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_stem_surface_branch_internal",
    "title": "天干主表地支主里：受伤层次定病位深浅",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "外伤",
      "内科",
      "皮肤"
    ],
    "trigger": {
      "featuresAny": [
        "克",
        "冲",
        "伏吟"
      ]
    },
    "requires": [
      "先确认哪一层受伤再定表里",
      "结合五行定具体系统"
    ],
    "weakeningConditions": [
      "受伤五行有救应",
      "伤在闲神与病位无关"
    ],
    "imagery": {
      "core": [
        "天干受克主表：头面、皮肤、体表外伤和显性症状；地支受伤主里：脏腑、慢性和隐性问题",
        "干支同时受伤时表里同病，问题更实；只伤天干多为表症易过，只伤地支须防积累成疾"
      ],
      "positive": [
        "用于判断问题偏外伤显症还是内脏慢性，提高定位层次"
      ],
      "negative": [
        "干支均不受伤时不用此法"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "地支受伤的部位建议定期体检，不要只看表面无症状"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "health_transit_trigger_timing",
    "title": "原局病灶岁运引动定应期",
    "category": "health_state",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "健康",
      "应期",
      "哪年",
      "什么时候"
    ],
    "trigger": {
      "featuresAny": [
        "冲",
        "克",
        "入墓",
        "伏吟",
        "刑"
      ]
    },
    "requires": [
      "先定原局病灶五行",
      "再扫描岁运引动年份"
    ],
    "weakeningConditions": [
      "岁运有通关救应",
      "引动干支力量轻"
    ],
    "imagery": {
      "core": [
        "原局某五行受伤是病灶底子，平时可以无事；岁运再逢冲、克、墓、刑引动该五行时为发病应期",
        "引动越重应期越明显：天克地冲、伏吟入墓之年最需留意对应系统",
        "病灶五行得生扶化解的年份反而是调养见效的时机"
      ],
      "positive": [
        "把底子和应期分开说，既能定位又能定时，是健康取象的完整用法"
      ],
      "negative": [
        "原局无明显病灶时，岁运单次冲克只作短期状态波动"
      ],
      "realityChecks": [
        "和用户核对该部位是否已有既往不适或家族倾向",
        "重症判断以医院检查为准"
      ]
    },
    "advice": [
      "在引动年份到来之前安排对应系统的体检和保养"
    ],
    "prohibitions": [
      "不预测寿命、死亡、绝症和流产结果",
      "表述为命理取象，注明不构成医学诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "五行脏腑传统对应与盲派病伤取象通则",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "health-state",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "transit_luck_stage",
    "title": "大运决定十年阶段背景",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "大运",
      "阶段",
      "十年"
    ],
    "trigger": {
      "featuresAny": [
        "大运",
        "阶段",
        "十年"
      ]
    },
    "requires": [
      "必须按实际交运年月定位当前大运",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "大运改变原局各角色的力量和可用性，决定阶段主要矛盾与可用通道"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能用展示年份范围替代实际交运日期"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_year_trigger",
    "title": "流年触发年度新增作用",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "流年",
      "触发",
      "年度"
    ],
    "trigger": {
      "featuresAny": [
        "流年",
        "触发",
        "年度"
      ]
    },
    "requires": [
      "至少说明一条流年新增关系",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "流年新增干支直接作用原局和大运，决定当年哪些主题被放大或落地"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能只重复原局结论当作流年分析"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_month_landing_detail",
    "title": "流月用于短期落点",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "流月",
      "月份",
      "落点"
    ],
    "trigger": {
      "featuresAny": [
        "流月",
        "月份",
        "落点"
      ]
    },
    "requires": [
      "用户明确询问月份且系统提供流月数据",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "流月只在大运和流年背景内细化短期节奏，不改写原局和全年主线"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能自行编月份、季节或上下半年"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_transition_date",
    "title": "交运按实际年月分段",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "交运",
      "换运",
      "分段"
    ],
    "trigger": {
      "featuresAny": [
        "交运",
        "换运",
        "分段"
      ]
    },
    "requires": [
      "系统提供实际交运年月",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "交运年必须按实际交运月划分旧运和新运，全年主次按各自覆盖时间判断"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能把年末新运写成全年第一主象"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_existing_char",
    "title": "原局已有字被岁运引动",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "原局有字",
      "岁运出来"
    ],
    "trigger": {
      "featuresAny": [
        "原局有字",
        "岁运出来"
      ]
    },
    "requires": [
      "确认同字同角色及作用层级",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "岁运重复原局已有干支或十神时，熟悉主题被加强、重做或显化"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能只因同字出现就断伏吟或具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_new_char",
    "title": "原局没有的岁运新字",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "原局没有",
      "新来字"
    ],
    "trigger": {
      "featuresAny": [
        "原局没有",
        "新来字"
      ]
    },
    "requires": [
      "新字与原局发生真实关系并被承接",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "岁运带来原局未显的角色时，可表示新的环境、人物或处理方式进入"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能把新字直接当成确定对象或事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_luck_year_relation",
    "title": "大运与流年必须相互作用",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "大运流年",
      "岁运关系"
    ],
    "trigger": {
      "featuresAny": [
        "大运流年",
        "岁运关系"
      ]
    },
    "requires": [
      "明确大运、流年干支及正确基础关系",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "流年不仅作用原局，也与当前大运发生生克合冲，影响年度主题的可用程度"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能写不存在的天干合或写反生克"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_repeated_layer",
    "title": "原局大运流年重复激活",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "重复激活",
      "伏吟",
      "多层"
    ],
    "trigger": {
      "featuresAny": [
        "重复激活",
        "伏吟",
        "多层"
      ]
    },
    "requires": [
      "区分真正独立层级而非同一关系换说法",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "同一主题被原局、大运、流年多层重复时优先级提高，但也可能增加重复压力"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能把重复直接断成必然事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_root_activation",
    "title": "岁运补根或引根",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "得根",
      "岁运补根"
    ],
    "trigger": {
      "featuresAny": [
        "得根",
        "岁运补根"
      ]
    },
    "requires": [
      "确认根与天干来源一致且未被破坏",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "原局虚浮角色在岁运得根、通根或同类支持时，功能更易稳定显现"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能只因同五行到来就说完全立住"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_hidden_reveal",
    "title": "藏干岁运透出",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "藏干透出",
      "岁运透出"
    ],
    "trigger": {
      "featuresAny": [
        "藏干透出",
        "岁运透出"
      ]
    },
    "requires": [
      "透出与原支来源关系明确",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "藏干在岁运透出可使潜在角色从内部条件转为更可见的年度主题"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能直接把透出等同于现实事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_relation_activation",
    "title": "岁运补齐合冲刑害关系",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "岁运补齐",
      "合冲刑害"
    ],
    "trigger": {
      "featuresAny": [
        "岁运补齐",
        "合冲刑害"
      ]
    },
    "requires": [
      "系统机械关系明确且作用到当前问题",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "岁运补齐原局关系条件时，原有潜在结构进入活动状态"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能跨层级创造不存在的关系"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_storage_activation",
    "title": "岁运开库闭库",
    "category": "transit",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "岁运开库",
      "闭库"
    ],
    "trigger": {
      "featuresAny": [
        "岁运开库",
        "闭库"
      ]
    },
    "requires": [
      "库中有对象、作用方式明确并有现实承接",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "大运流年作用墓库可改变资源显隐和承接方式"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能一律断发财、结婚或灾祸"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "transit_ten_god_luck",
    "title": "十神大运作为阶段主题",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "十神大运",
      "大运主题"
    ],
    "trigger": {
      "featuresAny": [
        "十神大运",
        "大运主题"
      ]
    },
    "requires": [
      "结合原局是否需要、来源与制化",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "某十神进入大运时，其角色、工作方式和关系主题更易成为十年背景"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能按十神名称给大运简单贴好坏"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_ten_god_year",
    "title": "十神流年作为年度主题",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "十神流年",
      "年度主题"
    ],
    "trigger": {
      "featuresAny": [
        "十神流年",
        "年度主题"
      ]
    },
    "requires": [
      "至少有一条直接作用关系",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "流年十神提示年度新增角色，但具体表现取决于原局和大运承接"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能见财官流年就断发财升职恋爱"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_good_luck_bad_year",
    "title": "好大运遇阻流年",
    "category": "transit",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "好大运",
      "坏流年"
    ],
    "trigger": {
      "featuresAny": [
        "好大运",
        "坏流年"
      ]
    },
    "requires": [
      "比较大运长期作用和流年短期触发",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "有利大运中的不利流年通常表现为阶段中的调整或成本，不轻易改写整个十年方向"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能因一年波动否定整个大运"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_hard_luck_good_year",
    "title": "困难大运中的机会流年",
    "category": "transit",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "坏大运",
      "好流年"
    ],
    "trigger": {
      "featuresAny": [
        "坏大运",
        "好流年"
      ]
    },
    "requires": [
      "流年确有独立支持且现实窗口存在",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "困难阶段中的有利流年可提供窗口、缓冲或局部机会，但承接上限受大运背景限制"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能把局部好年写成全面翻盘"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_multi_year_compare",
    "title": "多年问题逐年独立比较",
    "category": "transit",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 87,
    "gender": "all",
    "queryKeywords": [
      "哪几年",
      "多年",
      "比较"
    ],
    "trigger": {
      "featuresAny": [
        "哪几年",
        "多年",
        "比较"
      ]
    },
    "requires": [
      "只使用系统实际扫描年份",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "多年排序需逐年比较相同指标，不把不同年份的证据拼成一个结论"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能引用未扫描年份或混淆交运前后"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_event_convergence",
    "title": "具体事件需多层汇合",
    "category": "transit",
    "domains": [
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "应事",
      "应期",
      "汇合"
    ],
    "trigger": {
      "featuresAny": [
        "应事",
        "应期",
        "汇合"
      ]
    },
    "requires": [
      "事件强度与证据层级相匹配",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "具体事件候选至少需要原局承接、大运背景和流年新增作用中的独立汇合"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能用单一十神或关系断具体事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_transition_aftereffect",
    "title": "换运后的适应期",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "换运后",
      "适应期"
    ],
    "trigger": {
      "featuresAny": [
        "换运后",
        "适应期"
      ]
    },
    "requires": [
      "实际已过交运日期，并区分前后覆盖月份",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "新大运开始后，旧结构惯性与新主题可能短期并存，现实适应需要时间"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能把新运第一年所有变化都归于新运"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "transit_transit_reality",
    "title": "岁运分析需现实验证",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "岁运验证",
      "现实背景"
    ],
    "trigger": {
      "featuresAny": [
        "岁运验证",
        "现实背景"
      ]
    },
    "requires": [
      "询问或利用用户已知现实背景",
      "原局、大运、流年、流月按层级分开"
    ],
    "weakeningConditions": [
      "时间数据缺失",
      "只有原局结论而无岁运新增作用"
    ],
    "imagery": {
      "core": [
        "同一岁运结构可落在不同现实领域，需根据工作、关系、家庭和计划选择最贴近的落点"
      ],
      "positive": [
        "分层清楚时，可形成阶段、年份和短期节奏的可靠比较"
      ],
      "negative": [
        "混层会把十年背景、年度触发和月份落点相互替代"
      ],
      "realityChecks": [
        "核验当前实际大运、目标年份和是否明确询问月份"
      ]
    },
    "advice": [
      "先给阶段主线，再给年度变化；流月只在需要时展开"
    ],
    "prohibitions": [
      "不能为了故事完整同时列出多个互斥事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "226-250",
        "section": "大运、流年与应期",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "system_synthesis",
        "section": "时间层级与实际交运数据",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "transit",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_facts_first",
    "title": "硬事实高于书本规则与AI取象",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse",
      "parents",
      "children",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 100,
    "gender": "all",
    "queryKeywords": [
      "硬事实",
      "规则",
      "取象"
    ],
    "trigger": {
      "featuresAny": [
        "硬事实",
        "规则",
        "取象"
      ]
    },
    "requires": [
      "发现冲突时舍弃或纠正规则解释"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "四柱、十神、藏干、实际交运时间和确定关系是最高层，规则和取象必须服从这些数据"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "不能让口诀覆盖排盘事实"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_five_combinations",
    "title": "天干五合固定基础",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "天干五合",
      "甲己",
      "乙庚",
      "丙辛",
      "丁壬",
      "戊癸"
    ],
    "trigger": {
      "featuresAny": [
        "天干五合",
        "甲己",
        "乙庚",
        "丙辛",
        "丁壬",
        "戊癸"
      ]
    },
    "requires": [
      "先确认配对，再谈合意、合绊和化气"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "天干五合只有甲己、乙庚、丙辛、丁壬、戊癸五组"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止创造丙癸合、甲乙合等不存在关系"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_generation_control",
    "title": "五行生克方向固定",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "五行生克",
      "生克方向"
    ],
    "trigger": {
      "featuresAny": [
        "五行生克",
        "生克方向"
      ]
    },
    "requires": [
      "基础方向正确后再判断力量和制化"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "生为木火土金水循环，克为木克土、土克水、水克火、火克金、金克木"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止写反生克或互相克制"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_ten_god_mapping",
    "title": "十神映射按日主阴阳固定计算",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 100,
    "gender": "all",
    "queryKeywords": [
      "十神",
      "日主",
      "映射"
    ],
    "trigger": {
      "featuresAny": [
        "十神",
        "日主",
        "映射"
      ]
    },
    "requires": [
      "以日主和目标天干阴阳五行计算"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "同我者比劫、生我者印、我生者食伤、我克者财、克我者官杀，正偏由阴阳决定"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止把辛日主的丙火写成财星等基础错误"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_relation_presence",
    "title": "具名干支关系必须真实存在",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "合冲刑害破",
      "机械关系"
    ],
    "trigger": {
      "featuresAny": [
        "合冲刑害破",
        "机械关系"
      ]
    },
    "requires": [
      "明确参与干支和层级"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "暗合、六合、冲、刑、害、破、三合三会等必须由系统机械关系确认"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止根据语义联想创造关系"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_combine_transform",
    "title": "合不等于化",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 98,
    "gender": "all",
    "queryKeywords": [
      "合化",
      "化气"
    ],
    "trigger": {
      "featuresAny": [
        "合化",
        "化气"
      ]
    },
    "requires": [
      "系统未明确标注时只写合意或成势条件"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "天干五合和地支合局首先只是关系，化气需月令、根气、透干、局势和制化条件"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止直接写已经化木化火化土化金化水"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_strength_not_count",
    "title": "旺衰不按数量或评分单断",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 100,
    "gender": "all",
    "queryKeywords": [
      "旺衰",
      "评分",
      "数量"
    ],
    "trigger": {
      "featuresAny": [
        "旺衰",
        "评分",
        "数量"
      ]
    },
    "requires": [
      "评分仅作辅助摘要"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "旺衰需月令、根气、透藏、生扶克泄和制化综合判断"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止因分数高就写旺至极、从格或用神确定"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_event_two_evidence",
    "title": "具体事件至少两条独立依据",
    "category": "boundary",
    "domains": [
      "career",
      "wealth",
      "spouse",
      "parents",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "具体事件",
      "独立依据"
    ],
    "trigger": {
      "featuresAny": [
        "具体事件",
        "独立依据"
      ]
    },
    "requires": [
      "流年事件含流年新增作用，流月事件含流月新增作用"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "升职、结婚、分手、搬家、破财等具体事件至少需不同层级或不同类型依据汇合"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止单一十神、关系或宫位直接推出事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_actual_transition",
    "title": "大运状态以实际交运年月为准",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 98,
    "gender": "all",
    "queryKeywords": [
      "交运",
      "交运时间",
      "什么时候走",
      "换大运",
      "换运",
      "最后一年",
      "起运"
    ],
    "trigger": {
      "featuresAny": [
        "交运",
        "换运",
        "换大运",
        "最后一年"
      ]
    },
    "requires": [
      "计算目标日期位于哪步大运"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "当前大运、交运年和最后阶段只认实际交运年月，不认展示区间字符串"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止把尚未换运的年份写成新运全年或旧运最后一年"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_no_month_without_data",
    "title": "无流月数据不指定月份",
    "category": "boundary",
    "domains": [
      "career",
      "wealth",
      "spouse",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 100,
    "gender": "all",
    "queryKeywords": [
      "流月数据",
      "月份"
    ],
    "trigger": {
      "featuresAny": [
        "流月数据",
        "月份"
      ]
    },
    "requires": [
      "用户明确询问月份且系统提供月柱和月关系"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "未加载流月事实时，只能分析全年和交运前后，不指定月份、季节或上下半年"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止模型自行推算或编造流月"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_no_medical_diagnosis",
    "title": "健康取象附免责，不测寿命",
    "category": "boundary",
    "domains": [
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "疾病",
      "器官",
      "寿命"
    ],
    "trigger": {
      "featuresAny": [
        "疾病",
        "器官",
        "寿命"
      ]
    },
    "requires": [
      "健康结论附免责提示：命理取象仅供参考，不构成医学诊断",
      "具体症状和治疗交给专业医疗"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "健康内容按传统五行脏腑取象定位具体部位与系统，并给出岁运应期",
        "结论口径为命理取象而非医学诊断，附免责提示"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止预测寿命、死亡、绝症和流产结果"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_no_illegal_harm",
    "title": "高风险断语不进入正式规则",
    "category": "boundary",
    "domains": [
      "health",
      "parents",
      "children",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 98,
    "gender": "all",
    "queryKeywords": [
      "死亡",
      "牢狱",
      "灾祸",
      "流产"
    ],
    "trigger": {
      "featuresAny": [
        "死亡",
        "牢狱",
        "灾祸",
        "流产"
      ]
    },
    "requires": [
      "需要现实法律医疗安全证据和人工专业判断"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "课程中的高风险经验断语只能作为待研究材料，不能进入用户侧自动推理"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止自动输出死亡、牢狱、重大事故、流产或犯罪预测"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "boundary_source_verification",
    "title": "扫描资料按核读状态分级",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 100,
    "gender": "all",
    "queryKeywords": [
      "来源",
      "核读",
      "扫描"
    ],
    "trigger": {
      "featuresAny": [
        "来源",
        "核读",
        "扫描"
      ]
    },
    "requires": [
      "sourceRefs标注verificationStatus"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "已人工核读内容可进入正式规则；仅目录或模糊识别内容只登记研究待办"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止把未核读扫描内容冒充已提炼规则"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "boundary_conflict_resolution",
    "title": "多来源冲突先保留条件差异",
    "category": "boundary",
    "domains": [
      "self",
      "career",
      "wealth",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month",
      "multiYear"
    ],
    "ruleLevel": "A",
    "certainty": "direct",
    "priority": 99,
    "gender": "all",
    "queryKeywords": [
      "多来源",
      "冲突",
      "仲裁"
    ],
    "trigger": {
      "featuresAny": [
        "多来源",
        "冲突",
        "仲裁"
      ]
    },
    "requires": [
      "硬事实优先，条件更完整、直接作用和多源支持者优先"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "不同老师断法不一致时，保留各自适用条件、来源和反证，不强行合成绝对口诀"
      ],
      "positive": [
        "用于提高基础正确性、可追溯性和回答稳定性"
      ],
      "negative": [
        "忽略边界会产生基础规则错误、越级事件和高风险误导"
      ],
      "realityChecks": [
        "检查回答中的干支、十神、交运时间、关系名称和事件强度"
      ]
    },
    "advice": [
      "基础事实错误优先纠正，其余取象保持适度灵活"
    ],
    "prohibitions": [
      "禁止无条件选择更极端或更吸引人的断语"
    ],
    "sourceRefs": [
      {
        "sourceId": "system_synthesis",
        "section": "基础规则与确定数据校验",
        "verificationStatus": "confirmed"
      },
      {
        "sourceId": "cui_blind_notes_5000",
        "pdfPage": "1-75,226-250",
        "section": "干支、十神、体用与岁运基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "boundaries",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_stem_combine_mixing_star",
    "title": "五合搅局星：合局被杀星干扰",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year",
      "month"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "搅局",
      "干扰",
      "五合",
      "七杀"
    ],
    "trigger": {
      "relationsAny": [
        "天干五合"
      ],
      "tenGodsAny": [
        "七杀"
      ]
    },
    "requires": [
      "先确认原局或岁运存在五合组合",
      "搅局星口径：甲己合见庚、乙庚合见辛、丙辛合见壬、丁壬合见癸、戊癸合见甲，即合局阳干的七杀",
      "评估搅局星有无生扶（破坏力增）与有无制泄（转为双刃）"
    ],
    "weakeningConditions": [
      "搅局星虚透无根或被合制",
      "合局本身与当前问题领域无关"
    ],
    "imagery": {
      "core": [
        "稳定的合作、事务或状态被外来的挑剔与攻身力量搅动"
      ],
      "positive": [
        "搅局星有制泄时，压力可转化为鞭策，坏事之外也有推动"
      ],
      "negative": [
        "常遇挑剔批评、被人利用感、身心疲惫焦虑，想放弃手上的事业或工作"
      ],
      "realityChecks": [
        "核对现实中是否出现挑剔型人物（如领导）、反复受阻或想辞职的心态再定强度"
      ]
    },
    "advice": [
      "把搅局星解释为干扰源和压力方向，先看它的生扶与制化再谈吉凶"
    ],
    "prohibitions": [
      "不能把搅局星出现直接断为合局解散或事业失败"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "13-16",
        "section": "十天干搅局星",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_triple_harmony_semantics",
    "title": "三合局成局：气度、合成何神与原局优先",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth",
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "三合",
      "合局",
      "成局"
    ],
    "trigger": {
      "relationsAny": [
        "三合"
      ]
    },
    "requires": [
      "先看合成的是什么十神：官杀、比劫、印枭还是财食",
      "合官杀有印配可议贵，合杀无制反主受制于人",
      "合比劫主朋友多、交际承载强；合印枭要分帮身还是夺食",
      "三合局以原局自带为准：岁运凑齐的局力量远小，不作原局论"
    ],
    "weakeningConditions": [
      "干扰星贴局且有生扶",
      "局的五行与当前问题领域无关"
    ],
    "imagery": {
      "core": [
        "三支聚成一气，主随和、不挑剔、有大气度，且合局不因逢冲而散"
      ],
      "positive": [
        "合成对自己有用之神时，是长期稳定的助力结构"
      ],
      "negative": [
        "合成无制之杀或夺食之枭时，是长期性的受制或消耗结构"
      ],
      "realityChecks": [
        "先确认三支是否原局齐全，再看局对日主是帮是害"
      ]
    },
    "advice": [
      "解释三合局时先答帮我还是害我，再谈具体领域"
    ],
    "prohibitions": [
      "不能把岁运凑成的局当作原局固有格局下结论",
      "冲不解局，不能以逢冲断局散"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "56",
        "section": "三合局及合成的含意",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_triple_harmony_disturbance_star",
    "title": "三合局干扰星：局不散但事多阻",
    "category": "relation",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "干扰星",
      "三合",
      "犯小人"
    ],
    "trigger": {
      "relationsAny": [
        "三合"
      ]
    },
    "requires": [
      "干扰星口径：申子辰局见亥、亥卯未局见申、寅午戌局见丑、巳酉丑局见寅",
      "确认干扰星在原局还是岁运出现"
    ],
    "weakeningConditions": [
      "干扰星被合走或受制",
      "干扰星与问题领域无关"
    ],
    "imagery": {
      "core": [
        "合局仍在，但被干扰星牵动，主做事不顺、心情不畅"
      ],
      "positive": [
        "识别出干扰来源后，可以解释为什么顺境中仍有无奈"
      ],
      "negative": [
        "原局自带干扰星者，易长期犯小人、出力不讨好或被人借力"
      ],
      "realityChecks": [
        "核对现实是否存在表面友好实则牵制的人事再定论"
      ]
    },
    "advice": [
      "把干扰星解释为局内的慢性阻力，而不是局的破坏者"
    ],
    "prohibitions": [
      "不能把干扰星出现断为合局解散"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "56",
        "section": "三合局的干扰星",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_half_harmony_birth_tomb",
    "title": "生地半合与墓地半合的力量层级",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "半合",
      "生地",
      "墓地"
    ],
    "trigger": {
      "relationsAny": [
        "半合"
      ]
    },
    "requires": [
      "生地半合＝长生加中神（申子、亥卯、寅午、巳酉），长生生中神，增力明显",
      "墓地半合＝中神加墓库（子辰、卯未、午戌、酉丑），墓库以相助为主，力量次之",
      "巳酉半合特殊：巳火无木火之助时随金而帮酉，得木火生助时反克酉金",
      "午戌看所用：用午火则戌帮火，用戌土则午生土"
    ],
    "weakeningConditions": [
      "参与半合的支被冲穿制住",
      "月令不助合局五行"
    ],
    "imagery": {
      "core": [
        "两支相聚增中神之力，谁泄力谁受益体现帮扶方向"
      ],
      "positive": [
        "半合到有用之神时，如有人主动来帮，付出得到回应"
      ],
      "negative": [
        "被半合泄力的一方所代表的人事会减力、退位"
      ],
      "realityChecks": [
        "先分清谁增力谁减力，再对应到具体人事"
      ]
    },
    "advice": [
      "半合按帮扶方向解释，区分生地与墓地的力量层级"
    ],
    "prohibitions": [
      "不能把半合等同于三合成局"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "57-58",
        "section": "生地半合与墓地半合",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_hidden_combine_covert_gain",
    "title": "暗合取财官：得之容易但行在台下",
    "category": "relation",
    "domains": [
      "wealth",
      "career",
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "暗合",
      "取财",
      "取官"
    ],
    "trigger": {
      "relationsAny": [
        "暗合"
      ]
    },
    "requires": [
      "暗合口径：寅丑（丙辛）、午亥（丁壬）、卯申（乙庚），子巳戊癸属遥合力更弱",
      "紧密性强于三合、略逊于六合",
      "以日干定所合十神是财是官，要用之神须旺而不坏"
    ],
    "weakeningConditions": [
      "参与暗合的支受冲穿破坏",
      "暗合十神与所问领域无关"
    ],
    "imagery": {
      "core": [
        "藏干私下相合，事情多在台面之下推进"
      ],
      "positive": [
        "以暗合取财官，得来相对容易、阻力小"
      ],
      "negative": [
        "表里不一之象：表面是一种关系，底下是另一种交换；原局有暗合，岁运出现对应自合年份时同类事重演"
      ],
      "realityChecks": [
        "核对是否存在私下渠道、暗中协议类事实"
      ]
    },
    "advice": [
      "解释暗合时强调渠道非正式，提示当事人注意台下约定的稳定性"
    ],
    "prohibitions": [
      "不能把暗合直接断为私情或违规，只作渠道形态描述"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "59",
        "section": "十二地支四个暗合",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_stem_self_combine_nine",
    "title": "天干自合九柱：贴身绑定与体用力量",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "自合",
      "戊子",
      "辛巳",
      "壬午"
    ],
    "trigger": {
      "relationsAny": [
        "自合",
        "天干自合"
      ]
    },
    "requires": [
      "自合柱口径：甲午、丙戌、丁亥、戊子、己亥、辛巳、壬午、壬戌、癸巳，均为干与坐下藏干成五合",
      "日主自合财主有一份稳定的事业或工作可做，人也相对勤快",
      "体用对比：体强于财官则合来能得；体弱于财官则机会虽多、得而难留，宜先扶体填根"
    ],
    "weakeningConditions": [
      "坐支被冲穿刑破坏",
      "自合十神虚透无根"
    ],
    "imagery": {
      "core": [
        "干支同柱自相牵连，所合之神与命主贴身绑定"
      ],
      "positive": [
        "合财者有稳定营生，合官者有稳定职分"
      ],
      "negative": [
        "体弱时表现为机会多但抓不住，容易抱怨"
      ],
      "realityChecks": [
        "核对是否有长期稳定的一份事在做"
      ]
    },
    "advice": [
      "先判断体用力量再回答得失，体弱者建议先补根基"
    ],
    "prohibitions": [
      "不能只见自合就断得财得官"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "142",
        "section": "十天干自合",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_stem_head_lu_ren",
    "title": "干头禄、干头刃与禄头财",
    "category": "structure",
    "domains": [
      "self",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 66,
    "gender": "all",
    "queryKeywords": [
      "干头禄",
      "干头刃",
      "禄头财"
    ],
    "trigger": {
      "featuresAny": [
        "禄神",
        "羊刃",
        "比肩",
        "劫财"
      ]
    },
    "requires": [
      "干头禄：地支见比者的元神禄地，其比肩透出天干（典型为日坐禄而坐支之比透到时干）",
      "干头刃：家里（日时）出现的劫财透上天干",
      "禄头财：家里有禄承载的财，属于自己的财"
    ],
    "weakeningConditions": [
      "禄刃之支被冲穿",
      "透干之比劫被合走"
    ],
    "imagery": {
      "core": [
        "禄刃从地支透到干头，力量由暗转明"
      ],
      "positive": [
        "家里有禄头财者，财来直接归我，没有竞争分夺"
      ],
      "negative": [
        "干头刃透出者，钱财易被同辈明面分走，需防合伙破耗"
      ],
      "realityChecks": [
        "核对收入来源是否独占、有无兄弟朋友分利"
      ]
    },
    "advice": [
      "区分禄头与刃头，再判断财的归属和竞争格局"
    ],
    "prohibitions": [
      "不能把干头刃直接断为破财事件"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "113",
        "section": "干头禄、干头刃的定义",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_open_wealth_storage",
    "title": "开财库：根参与才是我的财",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "财库",
      "开库",
      "发财"
    ],
    "trigger": {
      "featuresAny": [
        "财库",
        "墓库"
      ],
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ]
    },
    "requires": [
      "财库喜落在坐下（家里），且家里要有我的根参与开库，开出的财才归我",
      "库在家外（年月）而天干透比劫者，开库之财为比劫所得，我近于为人打工",
      "开库必须用我的根去开；我的根不参与，是看着别人发财",
      "身旺者家里的比劫库、食伤库喜外财来，来了能发",
      "有印生身者喜开官杀库，官杀出库生印，既发财又利职务",
      "职业取象参考：食伤库开财库偏企业与技术，印库开官杀库偏体制"
    ],
    "weakeningConditions": [
      "库支被合闭（如辰酉合锁库）",
      "开库之神虚透无根"
    ],
    "imagery": {
      "core": [
        "库中之物能否为我所用，关键看我的根有没有参与"
      ],
      "positive": [
        "根参与开库，财路持续、库源不断"
      ],
      "negative": [
        "透比劫开外库，钱过手不留，为他人作嫁"
      ],
      "realityChecks": [
        "核对资产是否在自己名下、收益是否经自己支配"
      ]
    },
    "advice": [
      "回答财库问题先查库的位置与根的参与，再谈应期"
    ],
    "prohibitions": [
      "不能见财库就断有大财",
      "刑冲开库的应吉需结合喜忌，不是绝对"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "149",
        "section": "开财库",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_officer_wealth_hierarchy",
    "title": "官统财、财统官与身杀两停",
    "category": "structure",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "官统财",
      "财统官",
      "身杀两停"
    ],
    "trigger": {
      "tenGodsAll": [
        "正财|偏财",
        "正官|七杀"
      ]
    },
    "requires": [
      "官统财：多个财星共生一个官，制财则发财，合化其官则既贵又富",
      "财统官：一个财星生多个官杀，制官发财，化官近贵",
      "身杀两停：日主与杀均旺者以大富论",
      "看命先定是官统财还是财统官，命中几层财对应几份事业"
    ],
    "weakeningConditions": [
      "财官虚透无根",
      "结构被冲合改写"
    ],
    "imagery": {
      "core": [
        "财与官的统属关系决定这个人以何种方式立身"
      ],
      "positive": [
        "统属清晰且有制化者，富贵路径明确"
      ],
      "negative": [
        "财官交杂无统属者，事多头绪乱"
      ],
      "realityChecks": [
        "核对事业条数与收入结构是否与财的层数对应"
      ]
    },
    "advice": [
      "先答格局类型，再谈富贵取向"
    ],
    "prohibitions": [
      "不能脱离制化谈统属结构的吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "148",
        "section": "官统财、财统官、身杀两停",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_wealth_level_ranking",
    "title": "财富级别排序：库高于星",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "财富级别",
      "富命",
      "大财"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财",
        "偏财",
        "七杀",
        "正官",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "级别口径由高到低：官杀库、食伤库、旺杀、财库、旺官、食伤当财、单见财星",
      "同级八字财富数额随所在地域经济体量浮动"
    ],
    "weakeningConditions": [
      "库星被破坏或无法开用",
      "旺神无制化通道"
    ],
    "imagery": {
      "core": [
        "财富量级看的是库与旺神，单纯财星层级最低"
      ],
      "positive": [
        "得官杀库、食伤库可用者，量级远超常财"
      ],
      "negative": [
        "仅靠财星者，多为过手或工资层级"
      ],
      "realityChecks": [
        "结合当地经济水平校准数额预期"
      ]
    },
    "advice": [
      "谈财富规模先定级别再谈数字，且声明地域校准"
    ],
    "prohibitions": [
      "不能给出具体金额承诺"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "165",
        "section": "财富级别",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_wealth_no_control_condition",
    "title": "什么时候财官不用制",
    "category": "wealth",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "食伤生财",
      "制财",
      "穷命"
    ],
    "trigger": {
      "tenGodsAll": [
        "正财|偏财"
      ]
    },
    "requires": [
      "命局财官原则上要制或要化，唯食伤生财之财不用制",
      "无食伤生财、家里一片财又顺不动者，反主困顿",
      "自己的官杀无制无化亦作穷象论",
      "非食伤生财而财反制日主者，主有灾"
    ],
    "weakeningConditions": [
      "岁运补上食伤通道或制化之神"
    ],
    "imagery": {
      "core": [
        "财的可用性取决于通道：有食伤引流则顺，无通道则堵"
      ],
      "positive": [
        "食伤生财结构是富命的基本通路"
      ],
      "negative": [
        "满盘财而无通道，看得见拿不住，反受其累"
      ],
      "realityChecks": [
        "核对收入是否来自自己产出的技能与劳动转化"
      ]
    },
    "advice": [
      "回答求财问题先查食伤通道，再谈制化"
    ],
    "prohibitions": [
      "不能把财多直接断为富"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "165",
        "section": "什么时候财官不用制",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_home_inside_outside",
    "title": "家里家外总纲：日时为家，年月为外",
    "category": "palace",
    "domains": [
      "self",
      "wealth",
      "career",
      "family"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "家里",
      "家外",
      "宫位"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "日支",
        "时柱"
      ]
    },
    "requires": [
      "日、时为家里，年、月为家外",
      "家里的财官再小也直接归我；家外的须经竞争才能取用",
      "日主合年上之物，属合家外，得之较合家里辛苦",
      "家里食神见杀：制得住近贵，制不住主富；家外食神可克制，制之发财而不近贵",
      "食神当财时宜合制不宜克制，克制虽得财但常伴损耗"
    ],
    "weakeningConditions": [
      "宫位之物被冲合改写归属"
    ],
    "imagery": {
      "core": [
        "同一颗星在家里家外，取用成本完全不同"
      ],
      "positive": [
        "家里有用神者，资源随取随用"
      ],
      "negative": [
        "用神在外者，凡事须争，得之费力"
      ],
      "realityChecks": [
        "核对资源是自有还是需要外部争取"
      ]
    },
    "advice": [
      "定位用神的家里家外，是解读得失难易的第一步"
    ],
    "prohibitions": [
      "不能忽略宫位归属直接比较十神力量"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "82",
        "section": "家里、家外",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_four_middle_stars",
    "title": "四中神（子午卯酉）：专气与承上启下",
    "category": "branch-class",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 67,
    "gender": "all",
    "queryKeywords": [
      "中神",
      "子午卯酉",
      "专一"
    ],
    "trigger": {
      "branchesAny": [
        "子",
        "午",
        "卯",
        "酉"
      ]
    },
    "requires": [
      "子午卯酉为四中神，藏干专一（唯午带己土），主性格专注执着",
      "中神居三合局中位，起承上启下之用，旺时能感召局中隅神与墓库",
      "中神在坐下或时支者办事能力强，能号召资源",
      "旺点口径：月令与时支为两个旺点",
      "时上见比劫羊刃者，六亲之财反来就我，为有福之象"
    ],
    "weakeningConditions": [
      "中神被冲穿受制"
    ],
    "imagery": {
      "core": [
        "中神是专气之地，象征中枢与执行核心"
      ],
      "positive": [
        "中神得位者专注力强、能上传下达"
      ],
      "negative": [
        "命带羊刃中神者个性极强，执着难劝"
      ],
      "realityChecks": [
        "核对当事人是否处于承上启下的角色位置"
      ]
    },
    "advice": [
      "以中神论个性与组织位置"
    ],
    "prohibitions": [
      "不能以四中神断桃花，此用法在该体系中被明确否定"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "121",
        "section": "地支四中神",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_four_corner_stars",
    "title": "四隅神（寅申巳亥）：驿马与潜力之地",
    "category": "branch-class",
    "domains": [
      "self",
      "movement"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 62,
    "gender": "all",
    "queryKeywords": [
      "隅神",
      "寅申巳亥",
      "驿马"
    ],
    "trigger": {
      "branchesAny": [
        "寅",
        "申",
        "巳",
        "亥"
      ]
    },
    "requires": [
      "寅申巳亥为四隅神，即驿马之地，主走动、道路与变换",
      "隅神为四季起点，象征潜在的力量与新的开始；与中神相比，一潜一专",
      "隅神旺衰同样以月令、时支两个旺点衡量",
      "取象参考：申金驿马在年月不受破坏时可象道路交通"
    ],
    "weakeningConditions": [
      "隅神被冲穿破坏"
    ],
    "imagery": {
      "core": [
        "隅神性随和包容，是启动与移动的信号"
      ],
      "positive": [
        "逢生逢用时主升迁调动、开辟新局"
      ],
      "negative": [
        "受破时主奔波无功、迁移不顺"
      ],
      "realityChecks": [
        "核对近期是否有调动、搬迁、出行类事项"
      ]
    },
    "advice": [
      "以隅神论启动与移动主题"
    ],
    "prohibitions": [
      "不能把隅神受破直接断为交通事故"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "122",
        "section": "四隅神",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_kuigang_blind_reading",
    "title": "四魁罡的盲派解读：武神、靠山与食神不穷",
    "category": "shensha-extend",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "魁罡",
      "庚辰",
      "庚戌",
      "壬辰",
      "戊戌"
    ],
    "trigger": {
      "featuresAny": [
        "魁罡"
      ]
    },
    "requires": [
      "四魁罡：壬辰、庚辰、庚戌、戊戌",
      "乙日主而魁罡为官者，官阶可观；若命局财生官、官生印而自己所合为财，则以发财论不以官论",
      "魁罡为食神者，一生衣食无忧",
      "命中得魁罡之人相助为大靠山：戊戌如土山可倚，壬辰如冰山不稳"
    ],
    "weakeningConditions": [
      "魁罡柱受冲刑破坏"
    ],
    "imagery": {
      "core": [
        "魁罡如武神之气，果决刚猛、胆大心直"
      ],
      "positive": [
        "有智慧毅力、不服输，能给身边人壮胆"
      ],
      "negative": [
        "心无城府、有勇少谋，易与人正面冲突"
      ],
      "realityChecks": [
        "核对性格是否直来直去、是否有强力靠山"
      ]
    },
    "advice": [
      "把魁罡解为性格力度与靠山质量的观察点"
    ],
    "prohibitions": [
      "不能以魁罡单断牢狱或大凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "139",
        "section": "四魁罡",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_four_green_dragon",
    "title": "四青龙：吉神与由阴转阳",
    "category": "shensha-extend",
    "domains": [
      "self"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "青龙",
      "甲辰",
      "乙卯",
      "乙未",
      "甲寅"
    ],
    "trigger": {
      "stemsAny": [
        "甲",
        "乙"
      ],
      "branchesAny": [
        "辰",
        "卯",
        "未",
        "寅"
      ]
    },
    "requires": [
      "四青龙柱：甲辰、乙卯、乙未、甲寅",
      "寅木为春季之首、由阴转阳，走青龙运象征坏运翻篇、好运启动"
    ],
    "weakeningConditions": [
      "青龙柱受冲刑破坏"
    ],
    "imagery": {
      "core": [
        "青龙为命中吉神，气质积极向上、以柔克刚"
      ],
      "positive": [
        "多与传统信仰文化有缘，受挫时能从中获得支撑；行青龙运主台阶式上行"
      ],
      "negative": [
        "无明显凶义，弱化时仅吉象减力"
      ],
      "realityChecks": [
        "核对是否处于低谷转折、新周期启动的节点"
      ]
    },
    "advice": [
      "把青龙做为转运与韧性的正向观察点"
    ],
    "prohibitions": [
      "不能以青龙保证结果，必须结合格局"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "139",
        "section": "四青龙",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_mystic_religion_stars",
    "title": "玄学星与宗教星的职业取象",
    "category": "branch-class",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "玄学星",
      "宗教星",
      "职业"
    ],
    "trigger": {
      "branchesAny": [
        "子",
        "午",
        "卯",
        "酉",
        "辰",
        "戌",
        "丑",
        "未"
      ]
    },
    "requires": [
      "玄学星：子午卯酉，配华盖或枭神则玄学缘分更深",
      "职业取象参考：酉近金融部队、午近网络、卯近传统文化、子近风水术数",
      "宗教星：戌未偏佛缘，辰丑偏道与民间信仰",
      "辰戌丑未整体主大机构，亦利法律、教师、地产、文化行业"
    ],
    "weakeningConditions": [
      "相关支受破坏或与命主日主关联弱"
    ],
    "imagery": {
      "core": [
        "四正四库之支各有文化与行业的象义倾向"
      ],
      "positive": [
        "配华盖、枭神者对特殊文化有独到领悟"
      ],
      "negative": [
        "星弱受破时仅为兴趣，难成职业"
      ],
      "realityChecks": [
        "核对实际职业与兴趣方向再作对应"
      ]
    },
    "advice": [
      "职业取象只作方向参考，配合十神定位使用"
    ],
    "prohibitions": [
      "不能以单支断定职业"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "140",
        "section": "地支玄学星宗教星及职业取象",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_ten_god_solid_hollow",
    "title": "十神虚实：坐实与虚透",
    "category": "ten-god-state",
    "domains": [
      "self",
      "career",
      "wealth",
      "relationship"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "虚透",
      "坐实",
      "无根"
    ],
    "trigger": {
      "featuresAny": [
        "透干",
        "根气",
        "虚透"
      ]
    },
    "requires": [
      "坐实：透干且同柱地支有根、有气或有生助，根基坚实",
      "虚透：透干而同柱地支无根无气无生助，力小事虚",
      "杀虚透无制主小麻烦一阵而过；杀坐实无制才是真性压力，其人性格亦带杀气",
      "比劫有根坐实者重义气肯担当；比劫虚透者承诺多兑现少，若原局比劫见财更验",
      "印虚透无根者如无实学之装点，专业能力存疑"
    ],
    "weakeningConditions": [
      "岁运补根或拔根改变虚实"
    ],
    "imagery": {
      "core": [
        "天干是表象，虚实决定这个表象是否算数"
      ],
      "positive": [
        "坐实之神言而有物，对应的人事可以倚仗"
      ],
      "negative": [
        "虚透之神口惠而实不至，对应人事多属场面话"
      ],
      "realityChecks": [
        "核对对应人事的实际兑现记录"
      ]
    },
    "advice": [
      "解读任何透干十神前先判虚实"
    ],
    "prohibitions": [
      "不能把虚透之神当实力评估"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "144",
        "section": "十神虚实",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_ten_god_true_false",
    "title": "十神真假：有根为真，寻根基定假神",
    "category": "ten-god-state",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "真神",
      "假神",
      "根基"
    ],
    "trigger": {
      "featuresAny": [
        "透干",
        "根气"
      ]
    },
    "requires": [
      "真神：所透天干在四支中有根气，不论虚实皆为真",
      "假神：透干在地支无根无气且坐下无生助",
      "坐实者必真，无须再寻根基；坐虚者须遍查四支寻根基定真假",
      "坐虚而有根者仍为真神，只是力量相对小"
    ],
    "weakeningConditions": [
      "根支被合化或冲拔改变真假"
    ],
    "imagery": {
      "core": [
        "真假决定十神所代表人事的存在感"
      ],
      "positive": [
        "真神所主之事真实存在、可追可用"
      ],
      "negative": [
        "假神所主之事多为幻影，追之落空"
      ],
      "realityChecks": [
        "核对对应人事是否实际存在再下判断"
      ]
    },
    "advice": [
      "虚实与真假分开表述：虚实论力量，真假论存在"
    ],
    "prohibitions": [
      "不能把虚透直接等同于假神"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "145",
        "section": "十神真假",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_chuan_ten_god_landing",
    "title": "相穿的十神落点细则",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth",
      "relationship",
      "family",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "穿",
      "六害",
      "落点"
    ],
    "trigger": {
      "relationsAny": [
        "穿",
        "害"
      ]
    },
    "requires": [
      "穿主互相破坏、两败俱伤，判受伤方先比双方力量（原局力量加岁运引动）",
      "有星先看星、无星看宫位；星坐宫中被穿更凶",
      "气化五行相穿事过如风，实五行相穿事真伤重、影响面广",
      "落点细则：穿印主与母亲及文书房车之事不顺；穿禄主不懂享受、身体亏空；穿官主职场难坚持、女命婚姻多磨；穿比劫主兄弟朋友助力断；穿坐下兼应婚姻感情；用阳刃穿阴中之财有贪占之象"
    ],
    "weakeningConditions": [
      "参与穿的一方被合走",
      "穿的五行与问题领域无关"
    ],
    "imagery": {
      "core": [
        "穿是快速而相互的破坏，得到的东西也不完整"
      ],
      "positive": [
        "以穿取财官虽能得，但须让利分成，所得打折"
      ],
      "negative": [
        "穿动六亲宫星，对应领域出现折损与关系断层"
      ],
      "realityChecks": [
        "先核对现实中是否已有折损迹象，再判轻重"
      ]
    },
    "advice": [
      "解穿先定力量与落点，避免泛泛断凶"
    ],
    "prohibitions": [
      "不能见穿即断灾",
      "健康类落点仅作提示，不作医疗判断"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "63-65",
        "section": "十二地支相穿及含义",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qj_three_meeting_power",
    "title": "三会局：力量大于三合",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 69,
    "gender": "all",
    "queryKeywords": [
      "三会",
      "会局"
    ],
    "trigger": {
      "relationsAny": [
        "三会"
      ]
    },
    "requires": [
      "三会为同一五行本气与余气会聚，力量大于三合",
      "亥子丑会水而原局有未土时，未穿不动子水，仅使子水减力"
    ],
    "weakeningConditions": [
      "会局五行与问题领域无关"
    ],
    "imagery": {
      "core": [
        "一方之气会聚，主力量大、心齐、目标一致"
      ],
      "positive": [
        "会成有用之神时是最强的助力形态"
      ],
      "negative": [
        "会成忌神时对抗成本极高，不宜硬碰"
      ],
      "realityChecks": [
        "核对是否存在整块领域性的强势力量"
      ]
    },
    "advice": [
      "三会优先于三合评估力量层级"
    ],
    "prohibitions": [
      "不能把三会与三合混同定力量"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "59",
        "section": "十二地支三会局",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qj_child_fate_candidate",
    "title": "童子命花姐命的结构候选（民俗参考）",
    "category": "folk-culture",
    "domains": [
      "self",
      "family"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "D",
    "certainty": "candidate",
    "priority": 40,
    "gender": "all",
    "queryKeywords": [
      "童子命",
      "花姐"
    ],
    "trigger": {
      "featuresAny": [
        "墓库",
        "入墓"
      ]
    },
    "requires": [
      "结构口径：原命印星或比劫与印同处一墓，且该墓受穿者，民俗称童子或花姐候选",
      "民俗以印的五行推说法来处：木属观音系、火属如来系、金水属玉帝系",
      "此条属民俗文化范畴，只作文化背景说明，不构成任何事实断言或行动建议"
    ],
    "weakeningConditions": [
      "墓库未受穿",
      "印比不同墓"
    ],
    "imagery": {
      "core": [
        "民俗传统中以印比同墓受穿为童子花姐的查法之一"
      ],
      "positive": [
        "可作为向客户解释民俗说法来源的知识背景"
      ],
      "negative": [
        "民俗描述中此类命多敏感多病、童年坎坷，仅为传说性描述"
      ],
      "realityChecks": [
        "向用户明确说明这是民俗文化说法，无实证依据"
      ]
    },
    "advice": [
      "如用户主动询问童子命，仅解释结构口径与民俗背景，并建议理性看待"
    ],
    "prohibitions": [
      "不能建议烧替身等民俗仪式",
      "不能以童子命引发恐慌或诱导消费",
      "不能对未成年人健康作任何断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "153",
        "section": "查童子命花姐命的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-basic",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_three_treasures_lu",
    "title": "人生三宝之禄：建禄归禄与禄忌财官",
    "category": "structure",
    "domains": [
      "self",
      "wealth",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "禄",
      "建禄",
      "归禄",
      "禄神"
    ],
    "trigger": {
      "featuresAny": [
        "禄神",
        "禄"
      ]
    },
    "requires": [
      "禄表：甲寅、乙卯、丙巳、丁午、戊巳、己午、庚申、辛酉、壬亥、癸子",
      "月上为建禄：天干透劫可制；天干透食神且与禄同根同宫则此禄不能制",
      "时上为归禄：不可制，被克穿破主辛苦困顿；时禄配印为印禄相随，主富贵双全",
      "禄要旺不喜弱，禄不喜见财官：禄见财官则禄减力泄力，主劳累辛苦、难挣大钱",
      "禄有印生且不被破坏为富贵之基；禄逢生主进财近贵",
      "官杀一片时见禄反而不吉；禄被晦克主福浅劳碌"
    ],
    "weakeningConditions": [
      "禄支被合走或受制程度轻",
      "岁运解除对禄的破坏"
    ],
    "imagery": {
      "core": [
        "禄是日主的身体与享用，代表俸禄、生活质量与生命力"
      ],
      "positive": [
        "有禄之人讲究、懂享受、不占人便宜，处之舒服"
      ],
      "negative": [
        "禄被冲穿克者不懂享受、不舍得为自己花钱，身体易亏空"
      ],
      "realityChecks": [
        "核对生活质量、消费习惯与身体状态"
      ]
    },
    "advice": [
      "先定禄的位置（月建禄/时归禄）与受制状态，再谈富贵与健康倾向"
    ],
    "prohibitions": [
      "不得以禄入墓、行墓地作寿命断言",
      "健康只作倾向提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "111-112",
        "section": "人生三宝：禄印食",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_yangren_blind_school",
    "title": "羊刃盲派口径：仅阳干有刃",
    "category": "shensha-extend",
    "domains": [
      "self",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "羊刃",
      "阳刃",
      "夺财"
    ],
    "trigger": {
      "featuresAny": [
        "羊刃"
      ]
    },
    "requires": [
      "盲派口径：只有阳干有羊刃（甲卯、丙午、戊午、庚酉、壬子），阴干无羊刃",
      "刃在坐下或时上：性格厉害不让人",
      "讲理与否看刃的五行：木火之刃能讲点理，水金之刃多胡搅蛮缠；用于制杀之刃说话能到点子上",
      "阳刃很旺且无制化：胆大妄为、敢冒险、争强好胜；羊刃架杀者平台高",
      "刃在旺点（月令、时支）即代表身旺",
      "年支之刃若与家里（日时）联系不上，只作比劫论，不以我的刃论"
    ],
    "weakeningConditions": [
      "刃被合制",
      "刃与日主无关联"
    ],
    "imagery": {
      "core": [
        "羊刃是四中神之专气，性刚烈，夺财之力大而猛"
      ],
      "positive": [
        "有制化之刃是强执行力与武职、竞技之才"
      ],
      "negative": [
        "无制之刃自我自私、易与人冲突"
      ],
      "realityChecks": [
        "核对性格强度与竞争行为再定强弱"
      ]
    },
    "advice": [
      "先看刃的位置与出处，再谈性格与夺财方向；与本软件神煞表的阴干刃口径并存时以场景选择"
    ],
    "prohibitions": [
      "不能以羊刃单断凶灾"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "114",
        "section": "羊刃",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_void_blind_school",
    "title": "空亡盲派口径：不在身边而非不存在",
    "category": "methodology",
    "domains": [
      "family",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 65,
    "gender": "all",
    "queryKeywords": [
      "空亡",
      "旬空"
    ],
    "trigger": {
      "featuresAny": [
        "空亡",
        "旬空"
      ]
    },
    "requires": [
      "该体系认为空亡不代表此神不存在，也不代表对应六亲不存在",
      "空亡只表示对应的人或事不在身边（如子女外出求学工作），有事时照样能帮上忙",
      "此体系基本不以空亡作吉凶断语"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "空亡是距离感的信号，不是消失的信号"
      ],
      "positive": [
        "可解释亲缘的两地分隔、聚少离多"
      ],
      "negative": [
        "误用空亡断六亲存亡是常见错误"
      ],
      "realityChecks": [
        "核对对应人事是否确为异地或疏于联系"
      ]
    },
    "advice": [
      "把空亡降权为距离与联络观察点"
    ],
    "prohibitions": [
      "不得以空亡断六亲存亡或事情落空"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "123",
        "section": "空亡",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_three_punishment_detail",
    "title": "三刑细则：刑出贵与刑出害",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "三刑",
      "刑出",
      "丑戌未",
      "寅巳申"
    ],
    "trigger": {
      "relationsAny": [
        "三刑",
        "刑"
      ]
    },
    "requires": [
      "三刑主减力与互相破坏，不代表最坏结果，其灾可救可解（刑出的官灾能通过处理化解，刑出的病可治）",
      "刑出的五行对命主有利（如为我之禄）＝刑出贵，主升迁进财；刑出的五行有害且无制化＝刑出害",
      "原局同现方以三刑论，岁运凑齐力量小不以三刑论",
      "丑戌未三刑同属土互刑害处最大：把土刑虚，损六亲、身体与财官；刑出之五行为官且有印或食神配＝反主贵",
      "寅巳申须三支全见方以三刑论：三驿马相碰，主奔波躁动不宁；两支相遇时寅巳论穿、巳申论合、寅申论冲",
      "相刑必须有我的根参与去刑、去冲开别人的墓才有用；无我的体参与的刑与我关系不大",
      "戌刑丑刑坏丑中辛金；丑未之间以冲论"
    ],
    "weakeningConditions": [
      "刑的参与支被合走",
      "刑出五行与问题领域无关"
    ],
    "imagery": {
      "core": [
        "刑是挤压与整顿，刑出什么、对我利害如何是判断核心"
      ],
      "positive": [
        "刑出可制可化之贵，主通过整顿获得位置与财"
      ],
      "negative": [
        "刑出无制之害，主纠纷、损耗与身心压力"
      ],
      "realityChecks": [
        "先核对现实中是否有整顿、纠纷类事项再断方向"
      ]
    },
    "advice": [
      "解三刑先问刑出了什么、我参与了没有"
    ],
    "prohibitions": [
      "不得以三刑断死亡或重大伤残",
      "健康与官非仅作提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "124",
        "section": "地支三刑",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_pattern_and_level",
    "title": "格局与层次：取财官之神定社会地位",
    "category": "structure",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "格局",
      "层次",
      "地位"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官",
        "七杀",
        "正财",
        "偏财",
        "食神",
        "伤官",
        "正印",
        "偏印"
      ]
    },
    "requires": [
      "格局＝命中有财官且有取财官所对应之神；禄生食伤、食伤生出财为成格；禄生食伤而不出财为'理想'（能显能吹未落地）",
      "家里有官又有食伤为大格局，条件是食伤能制住官杀，制不住反论",
      "层次高的组合：化杀生偏印、化官生印、食伤制官杀、禄印相随、劫财配杀",
      "中层次：合官而官弱",
      "低层次：比劫做事（比劫克财）、食伤旺无制、比劫旺制弱财、比劫弱制旺财",
      "比劫与自己不同宫又不在家里而制年月之财＝打工命；官生家里的印＝国企央企背景",
      "我是谁看禄，我要做什么看所制所化，禄的根源看我从哪里来"
    ],
    "weakeningConditions": [
      "取财官之神受伤",
      "结构被岁运改写"
    ],
    "imagery": {
      "core": [
        "格局回答做什么，层次回答做到哪一级"
      ],
      "positive": [
        "取用之神干净有力者，成事路径清晰"
      ],
      "negative": [
        "无格局者难以成功做成一件事，需借岁运补"
      ],
      "realityChecks": [
        "核对现实职业路径与组合是否对应"
      ]
    },
    "advice": [
      "先答格局类型与层次带，再谈发展建议"
    ],
    "prohibitions": [
      "不能脱离取用之神单以十神数量论层次"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "126-127",
        "section": "层次、格局",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_body_and_ti",
    "title": "身与体：取财官的工具决定做事方式",
    "category": "methodology",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 83,
    "gender": "all",
    "queryKeywords": [
      "体",
      "身",
      "承载",
      "取财官"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩",
        "劫财",
        "正印",
        "偏印",
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "身＝日干；体＝印、比、食伤、禄（除财官以外之神）；盲派看命体旺即可做事，不执着身旺身弱",
      "体能制住财官＝踏实肯干能担当；制不住＝易推卸抱怨",
      "用比劫取财官多为基层劳动（羊刃架杀、旺体制旺财等特殊组合除外）；用印取财官为领导或脑力；用食伤取财官靠技术",
      "原命我制财且力量大于财＝喜走财地，财来找我即发财；制不住＝财来只是机会甚至破财",
      "体弱于财而走财运＝破财、上当、受骗；遍地是财只是机会不能都接",
      "发财破财以原局定，原局制住的财喜出而得"
    ],
    "weakeningConditions": [
      "体的力量被岁运削弱或补强而改变对比"
    ],
    "imagery": {
      "core": [
        "体是获取财官的工具，工具的质量决定所得"
      ],
      "positive": [
        "体旺而制得住者，机会来临即能落袋"
      ],
      "negative": [
        "阳为体而阴大于体者人生偏消极逃避，体胜则阳光积极"
      ],
      "realityChecks": [
        "核对当事人的行动力与实际收益是否匹配"
      ]
    },
    "advice": [
      "回答求财求官先评体的力量与工具类型"
    ],
    "prohibitions": [
      "不能以身弱直接断不能得财"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "128",
        "section": "身和体的定义及用法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_ti_combine_ti",
    "title": "体与体合：食神合印的懒惰与做功保护",
    "category": "ten-god-state",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "体合",
      "食神合印",
      "懒惰"
    ],
    "trigger": {
      "tenGodsAll": [
        "食神|伤官",
        "正印|偏印"
      ]
    },
    "requires": [
      "正印与食神都是我的体；体和体合（如食神合印）主想得多做得少，特点是懒惰糊涂",
      "两者相合一般都不能用了；能否用看坏的程度：透干比谁旺谁衰，不透干比力量，被坏程度大的一方取财官能力显著下降",
      "特别注意：当命局官杀须用印化或食伤制时，印与食伤都是做功的体，不能制也不能被破坏；此时印来合制食伤，负面表现更突出"
    ],
    "weakeningConditions": [
      "合而不紧或有第三方解合"
    ],
    "imagery": {
      "core": [
        "思想（印）与行动（食伤）相互纠缠，内耗于计划与执行之间"
      ],
      "positive": [
        "轻度体合者思虑周全，适合参谋型角色"
      ],
      "negative": [
        "取财官力量必定降低，事业领域难突出"
      ],
      "realityChecks": [
        "核对是否常有想得多做得少、目标摇摆的表现"
      ]
    },
    "advice": [
      "遇体合先评估做功链条是否被破坏"
    ],
    "prohibitions": [
      "不能一见食神合印即断无成"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "129",
        "section": "体与体合的特点",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_heaven_earth_one_qi",
    "title": "天地一气与五行平衡观",
    "category": "structure",
    "domains": [
      "self",
      "wealth",
      "career",
      "health"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "天地一气",
      "平衡",
      "独阴独阳"
    ],
    "trigger": {
      "featuresAny": [
        "天地一气",
        "伏吟"
      ]
    },
    "requires": [
      "天地一气＝同柱干支相生相克成一气，或地支成气势生克日主；六十甲子中七柱：甲寅、乙卯、丙午、庚申、辛酉、壬子、癸亥",
      "日柱天地一气者做事扎实、有吃苦耐劳精神；乙卯称青龙，庚申称白虎",
      "五行平衡观＝体与财官之间的平衡：体旺财官旺为富贵；身旺财官弱、体旺财官弱均作普通或穷命论，喜走财官运，走多少年发多少年",
      "食神取官则食神须战胜官杀，战不胜不以官论",
      "独阴独阳格局须护独支：独支被制过主有灾，判断需极谨慎"
    ],
    "weakeningConditions": [
      "气势被岁运引化"
    ],
    "imagery": {
      "core": [
        "命局追求的是体与财官的动态平衡而非单纯身强"
      ],
      "positive": [
        "平衡有力者富贵有据"
      ],
      "negative": [
        "趋于一方而枯者困顿；满局印生身无财官者多情绪压抑倾向"
      ],
      "realityChecks": [
        "核对现实成就与心理状态"
      ]
    },
    "advice": [
      "以平衡观替代单一身强身弱叙事"
    ],
    "prohibitions": [
      "不得以独支被制断死亡大限",
      "心理倾向表述避免病名化"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "130",
        "section": "天地一气、五行平衡观",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_carrying_capacity",
    "title": "承载与顺载：旺点权重与取用之字",
    "category": "methodology",
    "domains": [
      "self",
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 81,
    "gender": "all",
    "queryKeywords": [
      "承载",
      "顺载",
      "旺点",
      "身旺身弱"
    ],
    "trigger": {
      "featuresAny": [
        "旺衰",
        "根气",
        "月令"
      ]
    },
    "requires": [
      "旺点权重参考：月令约占原局旺点50%，时支约占45%；得令且坐下或时支帮扶叫旺，有根之人自立自强",
      "承载＝日主有根有气，敢担当有魄力，能承载财官方能真正得到",
      "顺载＝日主无根无气身弱，顺着财官走，走财官运也能得财得官，但不敢做主、多为二把手，来得容易去得快",
      "阴干日主顺载好（以柔克刚），阳干日主承载好",
      "真正的承载看取财官的那个字：此字旺于财官则承载得住；此字弱于财官时走财运反破财、走官运反失位",
      "取自家财官者自信；取别人财官者常自卑不自信；体弱财官旺者懒、好高骛远；体旺到极致而财官弱者亦懒"
    ],
    "weakeningConditions": [
      "岁运改变取用之字与财官的力量对比"
    ],
    "imagery": {
      "core": [
        "能不能拿住，比拿不拿得到更关键"
      ],
      "positive": [
        "承载有力者投资决策稳，机会转化率高"
      ],
      "negative": [
        "承载不了时喜投资、钱往外借，多有损失"
      ],
      "realityChecks": [
        "核对历史投资与职务变动的成败模式"
      ]
    },
    "advice": [
      "评估财运先评承载，提示体弱者控制杠杆"
    ],
    "prohibitions": [
      "不构成任何具体投资建议"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "131-133",
        "section": "身旺身弱、顺载承载财官",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_ten_stems_prosperity",
    "title": "十天干旺衰判断细则",
    "category": "methodology",
    "domains": [
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "旺衰",
      "得令",
      "帮身"
    ],
    "trigger": {
      "featuresAny": [
        "旺衰",
        "月令"
      ]
    },
    "requires": [
      "甲乙生亥月旺约五成（亥藏甲），坐下或时支再帮即身旺；生子月为弱（冬水不生木），坐下有根加时支帮才旺",
      "丙丁生寅月旺约五成，坐下、时支、时干有帮即身旺；坐戌虽泄但戌为根，有根逢生亦叫旺",
      "戊己生巳月，坐下、时柱有帮扶就旺；辰丑帮戊己之力小；生辰月时原局金水旺则辰不帮土，命局有火使辰变温才帮，金水多辰丑更湿更不帮",
      "壬癸生辰月，辰中有壬癸之根，身旺约四成，时支申酉金则旺；无申酉而土木多则弱",
      "季节细分：每季第二个月（子午卯酉中神月）最旺，隅神月为起点次之，四墓库月为退气季节弱点"
    ],
    "weakeningConditions": [
      "根支受冲穿刑破坏"
    ],
    "imagery": {
      "core": [
        "同一月令对不同日干的滋养程度不同，需按干支具体判断"
      ],
      "positive": [
        "得令得地得助齐备者，承载与行动力俱佳"
      ],
      "negative": [
        "名义得令而实际不受生者（如子月之木）易误判"
      ],
      "realityChecks": [
        "与本软件旺衰打分互相校核，分歧时提示人工复核"
      ]
    },
    "advice": [
      "旺衰判断结合湿寒燥暖的实际滋养关系"
    ],
    "prohibitions": [
      "不能仅按五行同类计数定旺衰"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "132, 175",
        "section": "十天干旺衰判断、旺衰的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_shared_root",
    "title": "共根：两干同根的亲缘纽带",
    "category": "structure",
    "domains": [
      "family",
      "relationship"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 62,
    "gender": "all",
    "queryKeywords": [
      "共根",
      "同根"
    ],
    "trigger": {
      "featuresAny": [
        "根气",
        "通根"
      ]
    },
    "requires": [
      "共根＝两个天干共用同一个地支之根（比劫、库、余气皆算）",
      "天干两现而地支也有两个根时不叫共根",
      "共根的两干所代表的人物多沾亲带故，或为胜似亲人的贵人挚友"
    ],
    "weakeningConditions": [
      "共用之根受破坏"
    ],
    "imagery": {
      "core": [
        "同一条根养两个人，是命理上的深度绑定"
      ],
      "positive": [
        "共根之人互为依靠，缘分深厚"
      ],
      "negative": [
        "根断时两者同受影响"
      ],
      "realityChecks": [
        "核对是否存在此类深绑定关系人物"
      ]
    },
    "advice": [
      "以共根解释深度缘分与利益共同体"
    ],
    "prohibitions": [
      "不作前世今生类断言，仅作缘分比喻"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "134",
        "section": "共根",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_motion_and_timing",
    "title": "观动静与应期：原局有无定应期改道",
    "category": "methodology",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "应期",
      "动静",
      "改行"
    ],
    "trigger": {
      "relationsAny": [
        "冲",
        "六合",
        "刑",
        "穿",
        "破"
      ]
    },
    "requires": [
      "动静：命局中发生冲合刑穿破克之星为动，无者为静",
      "合则动且有连锁：如午未合则火动、火生土土亦受牵动；被生者同样被动",
      "原命局有的组合，大运流年再现＝应期（事情兑现）",
      "原命局没有的组合，大运流年出现＝改行或改道（新增主题而非宿命兑现）",
      "寻根基：看八个字各从哪个支出来，从本库余气出来的根基旺；透神旺衰以根基定，算命必须寻根基"
    ],
    "weakeningConditions": [
      "动的五行与问题领域无关"
    ],
    "imagery": {
      "core": [
        "动处是事情发生处，静处是背景"
      ],
      "positive": [
        "应期判断让预测可验证、可回溯"
      ],
      "negative": [
        "把改道误判为应期是常见错误"
      ],
      "realityChecks": [
        "先确认原局是否自带该组合再谈应期"
      ]
    },
    "advice": [
      "回答何时发生先分应期与改道两类"
    ],
    "prohibitions": [
      "不给绝对化的日期承诺"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "135",
        "section": "寻根基 找真假 观动静",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_ominous_useful_god",
    "title": "凶神与用神的力量关系",
    "category": "methodology",
    "domains": [
      "self",
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "凶神",
      "用神",
      "忌神"
    ],
    "trigger": {
      "featuresAny": [
        "用神",
        "忌神"
      ]
    },
    "requires": [
      "原命凶神力量大于用神：怕用神出来，用神一出反而有灾；灾的类别以原命结构定（身体、破财或官非）",
      "原命用神旺：喜凶神出来，凶神出而大发、当官、扬名",
      "用星＝原命取财官的那个字，必须要旺不能坏；星弱可用时，喜大运流年生这颗星或让其见根",
      "用星弱于财官时，喜走帮扶这颗星的运，而不是帮身运"
    ],
    "weakeningConditions": [
      "凶神被合制",
      "力量对比被岁运改写"
    ],
    "imagery": {
      "core": [
        "吉凶不看名字看力量对比：旺者喜对手出现"
      ],
      "positive": [
        "用神旺者逢凶神反成名利催化剂"
      ],
      "negative": [
        "用神弱者盼来的机会反成灾引"
      ],
      "realityChecks": [
        "核对历史上机会来临时的实际结果"
      ]
    },
    "advice": [
      "先比凶神用神力量再断喜忌"
    ],
    "prohibitions": [
      "不能以用神忌神标签直接断吉凶"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "163, 175",
        "section": "什么叫用或者有用的星、凶神用神的关系",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_ganzhi_interaction",
    "title": "干支作用四原则",
    "category": "methodology",
    "domains": [
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 85,
    "gender": "all",
    "queryKeywords": [
      "干支作用",
      "天干地支"
    ],
    "trigger": {
      "featuresAny": [
        "干支",
        "作用关系"
      ]
    },
    "requires": [
      "天干与天干作用；地支与地支作用；同一柱内天干与地支作用；不同柱的天干与地支不作用",
      "天干是表象（看得到的物质），地支是实际主导的事情与人生经历成败",
      "同柱同五行：地支逢生则天干旺；同柱不同五行：地支逢生对天干产生生克力量（如戊寅之寅逢生则戊受制，丙寅之寅逢生则丙旺），只限同柱"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "干支作用有明确的通路规则，不能隔柱乱作用"
      ],
      "positive": [
        "按通路推演的作用链条可复核"
      ],
      "negative": [
        "隔柱干支直接作用是常见推理错误"
      ],
      "realityChecks": [
        "检查每条作用链是否符合四原则"
      ]
    },
    "advice": [
      "引擎与AI解释均按此通路约束推理"
    ],
    "prohibitions": [
      "不允许跨柱干支直接作用的断语"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "174",
        "section": "干支作用关系",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_luck_year_relation",
    "title": "命局、大运、流年三者关系",
    "category": "transit",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "luck",
      "year"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 86,
    "gender": "all",
    "queryKeywords": [
      "大运",
      "流年",
      "国运"
    ],
    "trigger": {
      "featuresAny": [
        "大运",
        "流年"
      ]
    },
    "requires": [
      "大运天地一气（如甲寅、癸亥）可干支一起看；否则天干管前五年、地支管后五年",
      "先定命再看运：原命定富贵贫贱，运定兑现程度；穷命走鸿运只是能找到事做，富命运差也穷不到哪里去",
      "好大运坏流年坏不到哪里去；好大运好流年一发不可收拾；坏大运好项目投资即受限",
      "好大运坏流年叫受挫折不叫失败，受挫折能遇贵人",
      "取象要结合时代国运更新（同一开库组合在不同年代对应不同行业）",
      "原命有官杀和禄喜走印运，印运主名声与老关系贵人；命中没有的字来生你＝时代大环境所赐，不用刻意找人",
      "大运力量：原局没有的字大运出现，其力量大于原命局；原局有的字以原命定力量；天干有而地支无，大运流年补根也算我的",
      "命中有的字＝认识的人，命中没有的字＝不认识的人；出事时按生克找源头人物化解（如食神制不住杀，找食神之印＝长辈领导）"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "命是格，运是局，流年是扳机"
      ],
      "positive": [
        "三层分权判断可避免大运一来就断大事的错误"
      ],
      "negative": [
        "脱离国运时代背景的取象容易过时"
      ],
      "realityChecks": [
        "对照当下行业环境更新取象词汇"
      ]
    },
    "advice": [
      "叙事时按命-运-年三层递进"
    ],
    "prohibitions": [
      "不能以单一流年脱离大运下重结论"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "172-174",
        "section": "命局、大运、流年三者之间的关系",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_qi_number",
    "title": "气数：运过气未尽的余波",
    "category": "transit",
    "domains": [
      "self"
    ],
    "scopes": [
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "气数",
      "余气"
    ],
    "trigger": {
      "featuresAny": [
        "大运",
        "流年"
      ]
    },
    "requires": [
      "大运是数：某五行大运结束后，紧接的同五行流年为气未尽，仍要经历同类主题",
      "再下一年同五行流年则数已过、气有余，力量已弱，霉运可散"
    ],
    "weakeningConditions": [
      "流年五行与大运主题无关"
    ],
    "imagery": {
      "core": [
        "运走了气还在，余波渐弱"
      ],
      "positive": [
        "可解释为何换运后旧主题仍延续一两年"
      ],
      "negative": [
        "误判余气为新周期会高估其力量"
      ],
      "realityChecks": [
        "对照换运前后两年的实际事件强度"
      ]
    },
    "advice": [
      "换运解读加上余气缓冲的说明"
    ],
    "prohibitions": [
      "不作精确到月的余气断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "147, 187",
        "section": "气数",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_big_imagery_season",
    "title": "大象：五行随季节与大运变形",
    "category": "imagery-method",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 69,
    "gender": "all",
    "queryKeywords": [
      "大象",
      "季节",
      "木"
    ],
    "trigger": {
      "featuresAny": [
        "五行",
        "调候"
      ]
    },
    "requires": [
      "五行取象随组合与大运变化：春土、夏土、冬土所养之物不同；命局是生长的，大运让你不长即坏大运",
      "木的大象：夏木见未又高又壮；春木见辰主生机潜力，须靠大运兑现；见未一发不可收拾；原局有木不见未难成大材",
      "木需丙火太阳；冬丑无火难成，冬丑有木有火反主厉害；木藏水中为水草浮萍主适应力",
      "木为印为禄时以大象看生长条件（水火土），缺一件则富而不贵；火来是发财，土来是权力地位（让木扎根）",
      "卯禄合戌土：原命无水滋润则一生环境艰辛；有水滋润则戌土反成生长条件照样成才",
      "看木的时机：木在局中起泄秀或抑制而令命局平衡时才看木（水旺以寅卯泄秀为贵）"
    ],
    "weakeningConditions": [
      "组合条件不全时大象不成立"
    ],
    "imagery": {
      "core": [
        "把五行当作生态系统而非符号，看它长不长得起来"
      ],
      "positive": [
        "生长条件齐备的五行是全局的贵点"
      ],
      "negative": [
        "条件残缺的五行富而不贵或劳而无功"
      ],
      "realityChecks": [
        "核对当事人成长环境与际遇的艰易"
      ]
    },
    "advice": [
      "解象优先用生态化语言描述成长条件"
    ],
    "prohibitions": [
      "不作脱离组合的机械类象"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "185-186",
        "section": "木怎么看、大象",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_life_state_control_transform",
    "title": "生活状态：制、化、合三种做事方式",
    "category": "methodology",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "制",
      "化",
      "合",
      "生活状态"
    ],
    "trigger": {
      "featuresAny": [
        "制",
        "化",
        "做功"
      ]
    },
    "requires": [
      "看原局主要做事方式是化还是制：制（克）＝比较累与辛苦；化＝得来比较容易；合＝得来也比较容易但须朝方向持续做出成绩",
      "以化官为例：如有亲缘领导直接给职务为化；合官则需自己好好做才能坐稳"
    ],
    "weakeningConditions": [
      "做功方式被岁运改变"
    ],
    "imagery": {
      "core": [
        "同样得到一件东西，制、化、合的成本完全不同"
      ],
      "positive": [
        "化与合的路径顺遂，人际成本低"
      ],
      "negative": [
        "以制取物者终身操劳"
      ],
      "realityChecks": [
        "核对成就取得过程的辛苦程度"
      ]
    },
    "advice": [
      "描述人生状态先定做功方式"
    ],
    "prohibitions": [
      "不以辛苦与否评价人生价值"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "188",
        "section": "命主的生活状态",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjm_reading_procedure",
    "title": "看命方法十五要点（清娟体系流程）",
    "category": "methodology",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 88,
    "gender": "all",
    "queryKeywords": [
      "看命方法",
      "流程",
      "步骤"
    ],
    "trigger": {
      "featuresAny": [
        "看命",
        "方法"
      ]
    },
    "requires": [
      "第一看平衡（阴阳与身体）：命局阴阳不平衡命主必有隐患；满局印生身无官无财者多情绪压抑逃避倾向",
      "算命根本是五行生克制化：先看家里（日时）有什么，再找十神之间生克",
      "有禄喜走印运、有印喜走禄地；但阴寒湿冷一片的命怕走禄地，反主困顿病灾——一切根据命局变化而变化",
      "看日主在做什么（生、克、合）：日主合官且官有根有气＝得官，合财同理",
      "日主静止（无五合）时看日支在干什么：日支为体看谁需要制化，日支为财官看有缘之神能否制住坐下财官",
      "家里没财官去外面合作取财，我在比劫之后；先拿家里的东西是人生秩序，拿外面东西的人多不自信",
      "四柱同看不能单看一柱：年月为大为外，日时为小为家；年大月二时三日最小；正偏印生我有力时我大",
      "宫是家星是人：宫里人不在以宫位看人，星站宫位不对结合宫位看",
      "制财是富制官是贵（官统财、财统官为特例）；制旺点（月令时支）之财是小富命，弱点财库打开数额较小",
      "命局有官杀第一找印，原命化官杀生印是富贵命，原命无印大运来印＝来多少年富贵多少年",
      "有杀喜走印运，尤其原命有禄",
      "用什么取财官这个字不能坏：字坏则失败几年，工作易出差错，建议投资自身素养蓄力"
    ],
    "weakeningConditions": [],
    "imagery": {
      "core": [
        "从平衡到通路到宫位的完整看命流程"
      ],
      "positive": [
        "流程化判断降低漏看错看"
      ],
      "negative": [
        "跳步直断容易片面"
      ],
      "realityChecks": [
        "每一步结论都应有对应字与通路支持"
      ]
    },
    "advice": [
      "AI叙事按此流程组织证据链"
    ],
    "prohibitions": [
      "禁止跳过力量对比直接下结论",
      "健康类只作平衡提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "168-170",
        "section": "看命方法（一）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjm_confidence_psychology",
    "title": "自信、自负、自卑的命理来源",
    "category": "personality",
    "domains": [
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 64,
    "gender": "all",
    "queryKeywords": [
      "自信",
      "自卑",
      "自负"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "财官"
      ]
    },
    "requires": [
      "自信＝拿自己家里（日时）的财官",
      "自负＝家里有印而财官力量小，觉得有本事却无用武之地；家里有印不喜见财，见财则财旺得大财、财弱反主困",
      "自卑＝拿别人的财官：供养之字与自己无联系则有亏欠心、不自信、听别人的；供养之字从家里出去再来生我则依然自信",
      "取别人财官的人经常自卑、不自信、犯口苦；能否战胜困难看体的旺衰"
    ],
    "weakeningConditions": [
      "岁运改变财官归属感"
    ],
    "imagery": {
      "core": [
        "心理底气来自资源的归属感"
      ],
      "positive": [
        "用自家资源者敢做主"
      ],
      "negative": [
        "长期借用外部资源者易形成讨好与从属心态"
      ],
      "realityChecks": [
        "核对当事人在合作中的话语权位置"
      ]
    },
    "advice": [
      "性格解读结合资源归属而非笼统标签"
    ],
    "prohibitions": [
      "不作心理疾病诊断"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "175",
        "section": "自信 自负 自卑 受挫折",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-method",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_mixed_seals",
    "title": "正偏印混局：不专一与清浊应期",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "career",
      "learning"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "印枭混杂",
      "正偏印",
      "考试"
    ],
    "trigger": {
      "tenGodsAll": [
        "正印",
        "偏印"
      ]
    },
    "requires": [
      "正偏印须透干或透支才有用，藏库不算混局",
      "混局主做事不专一、好变、丢三落四、心性双重；合作前提是去掉其中一个印（合去任一）",
      "考试应期：原命有正印而流年来偏印＝易走神失利，发挥须'清'（只剩一个或化成一种五行）",
      "化清判定：如两印被引化成同一五行（含地支合局），即为清，主超常发挥；合局引入的阴阳转换须有联系条件才成立"
    ],
    "weakeningConditions": [
      "一印被合去或受制后局面转清"
    ],
    "imagery": {
      "core": [
        "两套思维系统并行，导致注意力分散"
      ],
      "positive": [
        "清局之年判断力集中，考运面试运佳"
      ],
      "negative": [
        "混局之年上午定的事下午变，合作反复"
      ],
      "realityChecks": [
        "核对重要考试年份与印星清浊的对应"
      ]
    },
    "advice": [
      "涉及考试合作先查印的清浊与流年引动"
    ],
    "prohibitions": [
      "不作绝对的考试成败承诺"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "158",
        "section": "细解正偏印混局",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjt_owl_seizing_food",
    "title": "枭神夺食：灾福两面与化解通路",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "wealth",
      "family",
      "children"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "枭神夺食",
      "偏印",
      "食神"
    ],
    "trigger": {
      "tenGodsAll": [
        "偏印",
        "食神"
      ]
    },
    "requires": [
      "先看偏印是否生身有利：日主身弱而偏印为用生身＝先断贵，富贵不减（有条件的坏组合）",
      "枭神夺食为坏组合但有使用条件：寻根基看食神与我家（日时）有无联系",
      "食神与我家有联系时制它就有灾，灾看食神落宫与五行（木主肝胆、土主脾胃等仅作提示）；食神落时支女命多应子女与破财、精神压力",
      "食神落月干而根与家无关但紧贴我、是我生的：可制但看五行落点；枭旺食弱落月干主克兄弟主题",
      "食神与我全无关系在年上：可制且合制为佳，合制主发大财家和；冲制不行",
      "连着体的食神不能坏，坏了身体有灾，灾之大小以原命力量定",
      "枭神夺食组合枭一逢生就夺食，食神一弱就往外拿钱＝投资倾向、被欠账",
      "枭神夺食喜走财地：财星解救（坏事可花钱解决）；原命无财则花钱都找不到门路",
      "有印就有特殊技能是人才，不成功为怀才不遇；枭印领悟力极强能挖掘别人看不见的",
      "枭起好作用有慈悲心母爱，起坏作用狠毒自私自立"
    ],
    "weakeningConditions": [
      "食神有力有护",
      "枭被合制或财星贴身解救"
    ],
    "imagery": {
      "core": [
        "枭夺食是福气通道被截断，关键看截的是不是我的通道"
      ],
      "positive": [
        "枭印为用者技艺深湛，直觉敏锐"
      ],
      "negative": [
        "通道被截时多麻烦事、投资外流与身心消耗"
      ],
      "realityChecks": [
        "核对麻烦事的领域与食神落宫是否吻合"
      ]
    },
    "advice": [
      "遇枭神夺食先寻根基定关联，再谈灾福与化解方向"
    ],
    "prohibitions": [
      "不得断死亡伤残",
      "子女健康仅作提醒且需极谨慎"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "159-160",
        "section": "细解枭神夺食",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_mixed_output",
    "title": "食伤混局：顺毛捋的双重性格",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "relationship"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 66,
    "gender": "all",
    "queryKeywords": [
      "食伤混局",
      "性格"
    ],
    "trigger": {
      "tenGodsAll": [
        "食神",
        "伤官"
      ]
    },
    "requires": [
      "食神主快乐大度包容奉献；伤官更聪明但有点小心眼、有条件地付出",
      "食伤混局＝双重性格，顺毛捋型：逆着来就对着干，顺着来能创造价值、错了自己会认",
      "对照组：命局一摊土无泄者死犟、死气沉沉又负面，顺逆都不行难以培养；食伤混局者可栽培",
      "全局土多又火土一片者更顽固"
    ],
    "weakeningConditions": [
      "食伤一方被合去后性格转单纯"
    ],
    "imagery": {
      "core": [
        "两种输出模式并存，情绪杠杆明显"
      ],
      "positive": [
        "善加引导则灵感与执行兼备"
      ],
      "negative": [
        "硬压硬顶必反弹"
      ],
      "realityChecks": [
        "核对其应对批评与顺境的行为差异"
      ]
    },
    "advice": [
      "管理与相处建议采用顺势引导策略"
    ],
    "prohibitions": [
      "不作人格贬损性表述"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "161",
        "section": "细解食伤混局",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjt_wealth_ruins_seal",
    "title": "财坏印：真坏与可坏的分界",
    "category": "ten-god-detail",
    "domains": [
      "wealth",
      "career",
      "learning"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 73,
    "gender": "all",
    "queryKeywords": [
      "财坏印",
      "印合财"
    ],
    "trigger": {
      "tenGodsAll": [
        "正财|偏财",
        "正印|偏印"
      ]
    },
    "requires": [
      "财克印才叫财坏印，且有灾的条件是身弱用印之时",
      "印可以合财：印合财不叫坏，是用头脑知识赚钱、学有所用、四两拨千斤",
      "真财坏印：印在家里、我身弱要用之印被财坏＝多背道德层面之名声损伤",
      "用印者命中财旺怕走印运（走印运穷困）也怕走财运（破财惹官司），有官杀化财生印则不作此论",
      "原命有印印生身有利怕走财运，官来解救（官化财生印）",
      "有些印可用财坏：印虚透但全局赖之者（如满局木赖一戊土），此印代表管理能力与承载平台，不以道德败坏论"
    ],
    "weakeningConditions": [
      "官杀通关",
      "印根深厚不惧财克"
    ],
    "imagery": {
      "core": [
        "财与印的关系是欲望与操守、资源与平台的关系"
      ],
      "positive": [
        "印合财者以知识变现路径顺"
      ],
      "negative": [
        "真财坏印之年多名誉与文书房产之扰"
      ],
      "realityChecks": [
        "核对名誉、证书、房车类事项的波动"
      ]
    },
    "advice": [
      "先分辨克与合，再谈坏不坏"
    ],
    "prohibitions": [
      "不以财坏印指控当事人道德"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "162",
        "section": "财坏印是什么意思",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_robbery_sees_wealth",
    "title": "细解劫财见财：破财与扩张的分水岭",
    "category": "ten-god-detail",
    "domains": [
      "wealth",
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "劫财见财",
      "破财",
      "比劫"
    ],
    "trigger": {
      "tenGodsAll": [
        "比肩|劫财",
        "正财|偏财"
      ]
    },
    "requires": [
      "第一步找财从哪里出：财从我家出且比劫比我旺＝比劫是客户上我家取财、我有资源，走比劫运扩大经营；比劫受制反破财",
      "财非家里而我合外面财＝比劫出来就破财",
      "争财看力量不看宫位：有印力量大、有根力量大、根在中神大于根在隅神",
      "家里有印时比劫见财不破财：比劫是帮我打工的贵人，财根在家、力量平衡时事业勉强扩大",
      "真劫财见财必破财三条件：财从我家出＋比劫力量大于我＋家里无印",
      "劫财见财引动比劫必破财：引动之星只有官杀；天干比劫见财又见官杀＝破财",
      "破财性质判断：流年天干为官杀而地支是我家里的＝决策失误而非被骗",
      "比劫代表普通人，透比劫者多低调；我力量大于比劫且流年印生我和比劫＝考学考编顺利"
    ],
    "weakeningConditions": [
      "印星到位护财局",
      "比劫被合制"
    ],
    "imagery": {
      "core": [
        "同样是比劫见财，资源归属决定是客户还是劫匪"
      ],
      "positive": [
        "有印有资源者借众人之力扩张"
      ],
      "negative": [
        "无印无根而财在外者，见财即散"
      ],
      "realityChecks": [
        "核对合伙、借贷、竞争场景的实际得失"
      ]
    },
    "advice": [
      "答破财问题先跑三条件清单"
    ],
    "prohibitions": [
      "不作具体投资指令"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "176-177",
        "section": "细解劫财见财",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_hidden_guidance",
    "title": "十神暗引：旺神自动引来它生的星",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "career",
      "wealth",
      "relationship"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "暗引",
      "贵人",
      "人际"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神",
        "伤官",
        "正印",
        "偏印",
        "比肩",
        "劫财",
        "正官",
        "七杀",
        "正财",
        "偏财"
      ]
    },
    "requires": [
      "暗引表：食伤暗引比劫；印枭暗引官杀；比劫暗引印枭；官杀暗引财星；财星暗引食伤",
      "暗引条件：该十神必须完整、有根有气或在旺点（月支、时支）、很旺且不受伤（刑穿破）、不逢生",
      "食伤旺在旺点不受伤＝自动引来比劫：人际关系好、遇难有人帮、贵人命；食神透加比肩＝有福",
      "印枭旺在旺点不受伤＝暗引官杀：制印得权之理；印枭旺无官杀生时可制的三种判定（不化官杀而与体打架者可制当财官看；不受刑穿且无官杀生印者可制；做功化官杀之印不可制）",
      "比劫一片旺＝暗引印枭：不是学历就是技能；劫财旺主学历（引正印），比肩旺主技能（引枭）",
      "命中无财只有旺官杀＝官杀当财看（过河财），命无禄时官杀即俸禄，其级别不及财库",
      "命中无食神而财透有根有气＝也能说会道"
    ],
    "weakeningConditions": [
      "旺神受伤或逢生后暗引失效"
    ],
    "imagery": {
      "core": [
        "旺到极处的十神会把它所生之物自动带到命里"
      ],
      "positive": [
        "无星胜有星：不见比劫而有贵人，不见官杀而有权缘"
      ],
      "negative": [
        "旺神受伤则暗引断线，原有依托突然消失"
      ],
      "realityChecks": [
        "核对命中未见之物在现实中的实际存在"
      ]
    },
    "advice": [
      "看命先查旺点之星，再补暗引链条"
    ],
    "prohibitions": [
      "暗引不作应期承诺"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "178-179",
        "section": "十神暗引",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjt_food_produces_wealth",
    "title": "细解食神生财：三种格式与成色",
    "category": "ten-god-detail",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "食神生财",
      "老板",
      "技术"
    ],
    "trigger": {
      "tenGodsAll": [
        "食神|伤官",
        "正财|偏财"
      ]
    },
    "requires": [
      "食神生财日干要有根有气；无根无气生不起财＝夸夸其谈无实绩",
      "食神生财而坐下反制且月上不帮＝易钻法律边缘（投机类）；体弱于财官而流年财合身＝投机取巧",
      "三种格式：①食神是我的、财生到家里＝财来找我、我是老板；②食神是我的、财生到年月＝给别人当助手秘书、为老板服务，分成看宫位旺弱；③食神在外生我家之财＝别人给我发财机会，与比劫合作而比劫是大股东",
      "食神生财的命大部分自己做，上班干不长；食伤自由不受拘束",
      "食伤生财与制杀者数学好，枭印者学习有深度",
      "工作方式取象：技术、助理、销售、中介"
    ],
    "weakeningConditions": [
      "食神受枭夺",
      "财被劫分"
    ],
    "imagery": {
      "core": [
        "食神生财是产出变现的完整链条，落点决定谁受益"
      ],
      "positive": [
        "财生家里者自主创业顺"
      ],
      "negative": [
        "链条在外者为人作嫁、分成受制于人"
      ],
      "realityChecks": [
        "核对收入模式是自营、雇佣还是合作分成"
      ]
    },
    "advice": [
      "答创业问题先定食神生财的落点格式"
    ],
    "prohibitions": [
      "不鼓励投机与钻空行为"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "180-181",
        "section": "细解食神生财",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjt_food_controls_killing",
    "title": "细解食神制杀：求官求财与灾运判别",
    "category": "ten-god-detail",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "食神制杀",
      "当官",
      "技术官"
    ],
    "trigger": {
      "tenGodsAll": [
        "食神|伤官",
        "七杀|正官"
      ]
    },
    "requires": [
      "食神制杀求官还是求财看食神与杀的力量对比，不看身旺身弱",
      "力量相当＝求官（有大不做小）；食伤旺官杀弱而制得住＝当官，官之大小看官杀旺衰而非食伤旺衰；食伤力量小于官杀＝求财",
      "大运流年出制食伤之星（走印地）＝有灾：当官者官灾，求财者破财；流年碰制食神一点即破财失败，当年宜止损",
      "食神制杀主魄力、名声在外、说话到点子；杀象为兵、员工、机器、病人、顽童，故食神又主管理者医生",
      "食神制杀、伤官制官不能颠倒，颠倒为多管闲事不自量力",
      "身旺食神有力制住七杀且无穿杀破杀＝当官命；杀为财时制不住＝投资失败",
      "命用食伤喜配比劫：有比劫人生有帮扶，无比劫而食伤又受制受破＝孤舟行船",
      "制弱点之杀权力不大，制旺点（时柱）之杀为大官",
      "职业链取象：印生比劫、比劫生食伤、食伤制杀＝教师教授；印生比劫为体制、比劫生食伤为企业；无比劫生食神而径制白虎类杀＝公检法、建设、巡警城管方向",
      "食伤合制官杀能制住是富贵命制不住是穷命；合官成功三条件：官出外边须食神力量大于官；官在我家里弱制即得；官杀是我家财生出来的弱制也得（弱制）"
    ],
    "weakeningConditions": [
      "制杀链条被印打断",
      "杀星力量对比逆转"
    ],
    "imagery": {
      "core": [
        "食神制杀是以才华驾驭压力的格局，力量对比定官财"
      ],
      "positive": [
        "制得干净者名声与职位俱来"
      ],
      "negative": [
        "走印地之年制杀链断，官灾破财须防"
      ],
      "realityChecks": [
        "核对职业属性与制杀链条的吻合度"
      ]
    },
    "advice": [
      "制杀格先比力量后谈官财，印运年份提示风险"
    ],
    "prohibitions": [
      "官灾仅作风险提示不作定论"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "182-183",
        "section": "细解食神制杀、食伤合制官杀",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_upright_seal_verse",
    "title": "正印条子：守法护身与伤官见官的解法",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "伤官见官",
      "贵人"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ]
    },
    "requires": [
      "正印主慈母心肠、正义感、两袖清风、守法（因正印化官）；善印伟大者往权贵上断",
      "正印是制伤官的：伤官见官而有正印不怕；命中有官有印走伤官运也能逢凶化吉，化解者为领导大人物，能否制住看力量",
      "伤官见官出事的解法看印：印之五行为木＝靠收集证据自证即可少花费；印非木＝花钱找贵人；印无力＝所托之资须足量；命中无印＝花多少钱也难办成",
      "有印之人绝对有正义感"
    ],
    "weakeningConditions": [
      "印被财坏",
      "印虚透无根"
    ],
    "imagery": {
      "core": [
        "正印是命里的护身符与规则感"
      ],
      "positive": [
        "关键时刻有长辈权威出手相护"
      ],
      "negative": [
        "无印者遇伤官见官之年孤立无援"
      ],
      "realityChecks": [
        "核对遇纠纷时的贵人相助模式"
      ]
    },
    "advice": [
      "伤官见官风险年提示提前巩固印的资源"
    ],
    "prohibitions": [
      "不诱导花钱消灾类操作"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "187",
        "section": "正印条子",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjt_huagai_tomb_culture",
    "title": "四华盖与四墓库的文化取象",
    "category": "branch-class",
    "domains": [
      "self",
      "career",
      "learning"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 63,
    "gender": "all",
    "queryKeywords": [
      "华盖",
      "墓库",
      "辰戌丑未"
    ],
    "trigger": {
      "branchesAny": [
        "辰",
        "戌",
        "丑",
        "未"
      ]
    },
    "requires": [
      "华盖为艺术之星玄学之星，命带者聪明悟性高、多才多艺、知识面广",
      "分库取象：戌主文学学校寺庙娱乐矿井佛缘皮肤、性开朗热情（戌带亥子水可象化妆品医药）；未主宗教文化道观佛教、性仁义守规矩；辰主道教文化学校医院仙缘、性稳重机智包容（辰吉时象中医中药）；丑主异域与民俗文化军事医院矿井、悟性高但多疑敏感气量稍欠",
      "学玄学的华盖顺位：辰、丑优于戌、未；未戌主礼节佛缘，辰主道缘，丑主仙缘",
      "库＝存放：有库能开者文化艺术技能多、钱财亲友多；墓＝库中物无冲刑且未出现",
      "入墓有收藏与收走两义，涉及六亲的收走之义使用须极谨慎"
    ],
    "weakeningConditions": [
      "库支受破坏",
      "无开库之神"
    ],
    "imagery": {
      "core": [
        "四库是文化与储藏的星，开与闭决定表达"
      ],
      "positive": [
        "库开者才艺资源俱丰"
      ],
      "negative": [
        "库闭者才华郁而不发"
      ],
      "realityChecks": [
        "核对兴趣领域与库支取象的对应"
      ]
    },
    "advice": [
      "文化宗教类取象结合华盖分库判断"
    ],
    "prohibitions": [
      "不以入墓断六亲存亡",
      "牢狱类断语禁止使用"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "115",
        "section": "四华盖的意义及四墓库",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_kinship_framework",
    "title": "六亲总纲：宫位为主星为辅",
    "category": "kinship",
    "domains": [
      "family",
      "parents",
      "children"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "六亲",
      "宫位",
      "父母",
      "兄弟"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "六亲"
      ]
    },
    "requires": [
      "宫是家星是人：约55%看宫位加45%看星，以宫位定六亲为最根本",
      "年柱力量小，代表父辈祖上与外部尊长；月柱占全局约五成、承上启下，代表人物最多（兄弟朋友同事父母）；日支为配偶宫；时柱为子女晚辈",
      "六亲之星落到自己的宫＝有缘，善缘孽缘看星与宫的生克关系",
      "星不在自己宫位时必须结合宫位看，脱离宫位看不了六亲",
      "宫位里有克本宫六亲的字＝暗克此六亲，不见星也算克",
      "看父母先在年上找，年无月上寻；印落家里时代表我的房子学历事业财富，不一定代表母亲",
      "六亲不喜虚透：虚透主该亲人身体状态弱，程度重时提示健康风险（表述须谨慎，禁止存亡断言）"
    ],
    "weakeningConditions": [
      "宫星受制程度轻",
      "岁运解除克制"
    ],
    "imagery": {
      "core": [
        "宫位是六亲的家，星是六亲的人，人以家论"
      ],
      "positive": [
        "星落本宫且相生者亲缘和睦互益"
      ],
      "negative": [
        "宫中坐克星者该亲缘多磨损"
      ],
      "realityChecks": [
        "核对家庭成员关系与健康的实际情况"
      ]
    },
    "advice": [
      "六亲问题一律先立宫位再看星"
    ],
    "prohibitions": [
      "不得作六亲死亡、夭折断言",
      "健康仅作关怀提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "195-196",
        "section": "六亲的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_kinship_clash_patterns",
    "title": "六亲刑克的典型结构",
    "category": "kinship",
    "domains": [
      "family",
      "parents"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 71,
    "gender": "all",
    "queryKeywords": [
      "克父",
      "克兄弟",
      "父亲"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "六亲"
      ]
    },
    "requires": [
      "月柱为兄弟姐妹宫：宫位通根全是官杀（克比劫之神）＝兄弟缘分受损之象，不见比劫也算暗克",
      "比劫在父亲家里（年）＝与父缘薄之象；比劫克财，未见财也作此论；大运流年走到财时提示父亲健康关注期，可描述为父曾历大难",
      "父亲是否安泰看大运；命中无财从宫位找：父母宫里是官杀（财所生）＝明财有力能生官杀，可断父辈康寿",
      "月上比劫怕虚透无根：主兄弟缘薄或兄弟多磨（表述须谨慎）"
    ],
    "weakeningConditions": [
      "有通关之神",
      "宫星得生得护"
    ],
    "imagery": {
      "core": [
        "克是缘分的磨损度指标，不是判决书"
      ],
      "positive": [
        "有通关有护时磨损可转为互相成就"
      ],
      "negative": [
        "磨损结构叠加岁运引动时亲缘多波折"
      ],
      "realityChecks": [
        "核对亲人重大经历的时间线"
      ]
    },
    "advice": [
      "刑克表述一律转为缘分深浅与健康关注"
    ],
    "prohibitions": [
      "禁止九死一生、夭折、刑瘫类原文式断语",
      "禁止死亡预测"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "195-196",
        "section": "六亲的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_education_rules",
    "title": "学历断法十六式",
    "category": "education",
    "domains": [
      "learning",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "学历",
      "考学",
      "读书"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印",
        "偏印",
        "正官",
        "七杀"
      ]
    },
    "requires": [
      "高学历组合：印星独立存在且破损轻（本科）；印星有官杀生（偏重点）；羊刃旺制旺杀且无搅局星（研究生级）；禄不被破坏又有印星（印禄相随）；官印同宫",
      "中等组合：官生印印生身但原局有一个财坏印（普通本科）；比劫一片制旺财（普通本或三本）；用印合财（普通本科）",
      "偏低组合：比劫弱财旺（中专技校）；官多印少化不了官（先天低后天能补）；财生官官生印印生禄而原命有财坏印（后天能补）",
      "无学历组合：印星立不住；财多坏印；印旺克体（印与体相穿）；身过旺化不了印；身过旺印生身而财官俱弱",
      "命中无印看财官：体能制旺财＝学历高；体制旺官杀比制旺财学历更高；所制所化的财官越大学历越高",
      "专业方向按取用五行：金＝法律金融外语；水＝法律外语工商管理；木＝文化艺术；火＝网络；土＝中性随金水或木火倾向",
      "比劫合出来的印＝技术类学历不高（合出的五行不真实），多为大专函授",
      "劫财旺主学历、比肩旺主技能（暗引正印或枭）；命带木火两库可往佛学艺术方向，金水库可往术数传统文化方向"
    ],
    "weakeningConditions": [
      "大运在关键考试期补印或坏印"
    ],
    "imagery": {
      "core": [
        "学历看印的成色与取财官之神的档次"
      ],
      "positive": [
        "印净有生者学业路径顺"
      ],
      "negative": [
        "财搅印乱者心思难定，成绩波动"
      ],
      "realityChecks": [
        "核对实际学历与专业方向再校准"
      ]
    },
    "advice": [
      "学历判断给区间不给定数，指导则看运补印年份"
    ],
    "prohibitions": [
      "不作考试结果承诺"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "198-199",
        "section": "学历的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_officer_eight_forms",
    "title": "官命八式与吃皇粮缘分",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 80,
    "gender": "all",
    "queryKeywords": [
      "官命",
      "当官",
      "公务员",
      "吃皇粮"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官",
        "七杀"
      ]
    },
    "requires": [
      "应期：好大运好流年且命中所喜之字出来才当官；官是家里的跑到社会被化被合被制都有几率当官",
      "式一化官生印：印在家里官生印印生身＝权大有名；印我同宫、坐下有印、时上印库、年上财生官＝一把手大官；坐下有印只有印生身时用食伤做事为政府、用比劫做事为企业；同性印生身有力且生比劫大于生我＝永远二把手或自营",
      "式二以禄当官：化外边官生家里的禄＝当官且无官灾；家里有印生家里的禄＝发财有福之命",
      "式三官完整合到身上：能独立存在的官（合而不变性质）为真官；合官不看身旺弱，合到真官即当官，级别看官旺弱；被穿破而力量小者级别小仍能立",
      "式四财生官我合官＝当官级别大；合财则发财；官与家有联系＝吃皇粮，无联系＝企业；财官都入我家官库＝管官的官；官库不在坐下＝被人管的小官",
      "式五比劫生食伤食伤制官杀＝吃皇粮",
      "式六比劫生食伤不见财官＝管理者或当官（食伤旺暗制官）；比劫虚食伤虚＝教师或企业领导；比劫食伤都有根且食伤旺不见财官＝当官；比劫旺食伤旺官弱＝小官；食伤生财加家里比劫＝劳动者；主位食伤不破＝管理者白领",
      "式七合官制官化官都要和家里有缘份（从家里出来或和家里有合有拱），无缘份不当官；枭印旺暗引官（官生出来的是官命）；伤官旺官弱官为真可制，制住就得到；有财护官不怕伤官",
      "式八劫财制财当官：财在家里＋家里比劫制财＋原命印生身有力＝官命；官的大小看财的大小",
      "补充：透比劫见财＝企业；透比劫合官无印化官＝企业；透比劫不见官而印生身有力＝国企；一片比劫制国家财官＝多吃多占之象（慎用）；女命官在家里我的身或体合住官＝妻以夫为贵"
    ],
    "weakeningConditions": [
      "官星虚透无根",
      "制化链条被破坏"
    ],
    "imagery": {
      "core": [
        "官命看官的来源、完整性与我取官的方式"
      ],
      "positive": [
        "化官生印、合真官者仕途有据"
      ],
      "negative": [
        "官破缘浅者宜转企业与专业路线"
      ],
      "realityChecks": [
        "核对现实单位性质与八式对应"
      ]
    },
    "advice": [
      "官命判断按八式匹配，给出体制内外方向建议"
    ],
    "prohibitions": [
      "贪腐类表述禁止指向具体个人"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "200-201",
        "section": "官命的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_career_framework",
    "title": "职业框架：官为事业印为单位财为工作",
    "category": "career",
    "domains": [
      "career"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "职业",
      "工作",
      "单位"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官",
        "七杀",
        "正印",
        "偏印",
        "正财",
        "偏财"
      ]
    },
    "requires": [
      "框架：官杀＝我的事业；印＝我的单位；财＝我做的具体工作",
      "看用什么制财官（此五行要进来）：官五行、财五行、印五行、取财官神五行，结合十神类象、五行类象、暗生暗引与旺相休囚死",
      "单位性质：透比劫＝企业；透食伤（制官杀）＝公务员或事业单位；透印＝体制（印是国家的、生我的禄）",
      "有财官库看天干透什么：透比劫＝给老板打工；透食伤＝公务人员；透财且财从我家出＝我当老板（库跑年月有比劫份＝合作）",
      "制住官杀类白虎之金＝制服性质单位（拿国家工资，含教师）；制不住＝做该五行本行工作（如酉金＝金融酒店教育精加工法律玄学）",
      "工作性质看天干所透与自合取象（如壬午自合印合食伤属气化＝网络电力传媒类）",
      "官杀在弱点制住也只是办事人员，官太弱难当官"
    ],
    "weakeningConditions": [
      "关键取用之神受伤"
    ],
    "imagery": {
      "core": [
        "事业、单位、工作三层分离判断，避免混为一谈"
      ],
      "positive": [
        "三层俱清者职业画像精准"
      ],
      "negative": [
        "混看者常把工作内容误作单位性质"
      ],
      "realityChecks": [
        "核对实际单位性质与岗位内容"
      ]
    },
    "advice": [
      "职业问题按三层框架回答并给五行行业清单"
    ],
    "prohibitions": [
      "不作跳槽的绝对指令"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "203-204",
        "section": "职业的看法",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_marriage_two_steps",
    "title": "婚姻两步法：先宫后星",
    "category": "relationship",
    "domains": [
      "spouse",
      "relationship"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 83,
    "gender": "all",
    "queryKeywords": [
      "婚姻",
      "夫妻宫",
      "配偶星"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "配偶"
      ]
    },
    "requires": [
      "第一步先看宫位（日支夫妻宫）而不是星；第二步看星：女命先宫后官星、无官看财星；男命先宫后财星、无财看官，特殊情况看比劫（比劫与禄是另一半的化身，禄更直观代表身体关系）",
      "找配偶星顺序：先夫妻宫里找；宫里没有在家里（日时）找；都没有找我的体与谁合，合的字即配偶星；体也无合则以与日主相反的另一种五行定",
      "男命夫妻宫坐比劫羊刃＝克财，妻难进门，多晚婚或初恋难成；女命坐下食伤＝婚缘多磨",
      "女命坐下是官而时支之禄与外面财合＝另一半是外面的财而非坐下的官，应期为财来之年"
    ],
    "weakeningConditions": [
      "宫星有护有解"
    ],
    "imagery": {
      "core": [
        "宫是婚姻的房子，星是走进来的人"
      ],
      "positive": [
        "宫静星正者婚姻根基稳"
      ],
      "negative": [
        "宫破星虚者婚路多波折"
      ],
      "realityChecks": [
        "核对婚恋史与宫星结构"
      ]
    },
    "advice": [
      "婚姻问题先立宫再定星，按顺序找配偶星"
    ],
    "prohibitions": [
      "不作离婚指令性建议"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "206",
        "section": "情感的看法：如何看婚姻",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_marriage_timing",
    "title": "结婚应期：星与体发生关系，印是家",
    "category": "relationship",
    "domains": [
      "spouse"
    ],
    "scopes": [
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "结婚应期",
      "婚期"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "配偶"
      ]
    },
    "requires": [
      "应期核心：配偶星与我的体（印比食伤禄）发生关系＝结婚应期；体是食神而食神被合＝指定结婚",
      "先看大运再定流年：大运是正偏印运（印是家，家到了），流年夫妻星到＝应期；流年既是印又是星也能成婚但要看大运是否撑得住",
      "口诀：印来了人来了、家到人到＝结婚；流年是配偶五行即可不分阴阳",
      "定完配偶星后：前一年来星或印、后一年来星或印，两年中其一结婚；流年印星同来＝当年结婚，不结婚则分手或有第三者",
      "禄在家合外面的财官＝有过两地分居经历"
    ],
    "weakeningConditions": [
      "帮扶运结束",
      "配偶星失根"
    ],
    "imagery": {
      "core": [
        "婚期＝家（印）与人（星）同时到位"
      ],
      "positive": [
        "应期年抓住窗口成婚顺利"
      ],
      "negative": [
        "只有人没有家或只有家没有人之年多空欢喜"
      ],
      "realityChecks": [
        "对照历史恋爱订婚年份验证应期模型"
      ]
    },
    "advice": [
      "给应期给出两三年窗口而非单点"
    ],
    "prohibitions": [
      "不承诺必然结婚"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "206-209",
        "section": "结婚应期、找配偶星",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_marriage_quality",
    "title": "婚姻好坏十条",
    "category": "relationship",
    "domains": [
      "spouse",
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "婚姻好坏",
      "离婚",
      "桃花"
    ],
    "trigger": {
      "featuresAny": [
        "夫妻宫",
        "配偶"
      ]
    },
    "requires": [
      "婚姻宫喜静不喜刑冲克破：被刑冲克破者即使不离也波折不断；冲＝宫不稳互不相容易分；穿＝互相破坏轻则常吵重则不谐（丧偶类表述禁止）",
      "配偶星不喜太弱虚透：虚透＝情感不稳、难遇如意、易变心；虚透之星一见根人来了、根一走感情走（星虚透理论单用只覆盖部分命例，还须解决比劫等并发问题）",
      "星虚透成因：体趋于一方，或对方的根在原局被穿死或本就无根；走好几步见根之运＝婚姻段落多",
      "自己很弱财官很旺＝婚姻也易不好；身弱用印又有财坏印者，须解决财坏印方能成婚",
      "不喜宫位被合，暗合也算：宫位被合＝暗中桃花，表面看不出",
      "正星得正位和日主相合＝好婚姻；家里无正星以与日主相反五行之星为配偶星",
      "官星在家里克禄（时上归禄格）＝婚姻不好",
      "星外往外跑、星太多、星混杂、比劫大均为减分项",
      "女命官杀混杂且都透＝感情多角与波折之象（官杀互争日主），透两官或两杀性情一致略好；能制住或解决混杂则不作此论；男命财星混杂同理难专一",
      "身太弱承载不了财官＝婚姻难立或极不稳：帮身运结婚、运走易散，运有几年婚姻撑几年"
    ],
    "weakeningConditions": [
      "刑冲克破被解",
      "配偶星得根得护"
    ],
    "imagery": {
      "core": [
        "宫的稳定度与星的成色共同决定婚姻质量"
      ],
      "positive": [
        "宫静星实者婚姻耐用"
      ],
      "negative": [
        "宫动星虚者感情反复"
      ],
      "realityChecks": [
        "以真实婚恋史校验后再给建议"
      ]
    },
    "advice": [
      "婚姻质量按宫、星、体三查给出改善方向"
    ],
    "prohibitions": [
      "禁止丧偶、克死类断语",
      "不作离婚教唆"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "207-209",
        "section": "婚姻的好坏",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjd_boss_judgement",
    "title": "看谁是老板：财是谁生的",
    "category": "career",
    "domains": [
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 72,
    "gender": "all",
    "queryKeywords": [
      "老板",
      "合伙",
      "打工"
    ],
    "trigger": {
      "tenGodsAll": [
        "比肩|劫财",
        "正财|偏财"
      ]
    },
    "requires": [
      "天干比劫一片时看谁是老板：财是谁生的谁就是老板，其余比劫为其打工（谁拥有资源谁做主）",
      "比劫在家里而家外无根＝我的手脚（体）只代表我自己",
      "家外有比劫而财库在家里＝比劫是帮我赚钱的",
      "比劫财库都在家外而印在家里：我与比劫合作我权利最大；印生年月比劫有利时比劫职务比我大；印只生我不生比劫＝比劫职务大但实权在我"
    ],
    "weakeningConditions": [
      "财的来源被岁运改写"
    ],
    "imagery": {
      "core": [
        "合伙格局里资源归属定主从"
      ],
      "positive": [
        "财根在我家者创业合伙有主动权"
      ],
      "negative": [
        "为他人之财出力者宜谈好分成"
      ],
      "realityChecks": [
        "核对股权与实际控制权"
      ]
    },
    "advice": [
      "合伙咨询先答主从关系与权责建议"
    ],
    "prohibitions": [
      "不作股权法律意见"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "166",
        "section": "如何看谁是老板",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_ability_purity_cultivation",
    "title": "有能力、八字清浊与可培养性",
    "category": "career",
    "domains": [
      "career",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "有能力",
      "八字清",
      "培养"
    ],
    "trigger": {
      "featuresAny": [
        "官杀库",
        "财库",
        "墓库"
      ]
    },
    "requires": [
      "有能力＝命局能开财库和官杀库；食神制杀是技术官；食伤库开官杀库＝技术单位或最高事业单位之官（官杀库大官大库小官小）；化官生印＝行政公务员；食神制杀而杀弱＝白领",
      "八字清浊：官杀混杂能开官杀库＝清，开不了＝浊；去官留杀清、去杀留官清、都去不掉＝浊",
      "德才兼备＝原命能开官杀库；有才无德＝家里有官杀库或财库却没有开库之字，不可培养",
      "五行多寡性格参考：无土者说话办事飘不接地气；土多不圆通固执；金水多严肃严厉；木火多热情开朗"
    ],
    "weakeningConditions": [
      "库被合闭",
      "开库之神受伤"
    ],
    "imagery": {
      "core": [
        "能开库是能力与操守兼备的标志"
      ],
      "positive": [
        "清局开库者可托付大事"
      ],
      "negative": [
        "有库无钥者才具难施"
      ],
      "realityChecks": [
        "核对实际管理与执行成绩"
      ]
    },
    "advice": [
      "用人评估参考开库与清浊，但需结合现实履历"
    ],
    "prohibitions": [
      "不以命理否定他人品德"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "164, 167",
        "section": "什么叫有能力、八字不清、不可培养",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_seek_wealth_summary",
    "title": "求财命总诀：库、根、透物",
    "category": "wealth",
    "domains": [
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 79,
    "gender": "all",
    "queryKeywords": [
      "求财",
      "发财命",
      "财库"
    ],
    "trigger": {
      "featuresAny": [
        "财库",
        "墓库"
      ]
    },
    "requires": [
      "财库喜坐下：家里有带我根的开库之神＝发财之命；墓中物喜透出，透出财大",
      "财库在家外：天干不透比劫且家里有我的根参与开外库＝发财，财富大小看墓中物透与不透",
      "身旺家里有比劫库或食伤库：喜外来的财库官杀库，来了一样发财；财库官杀库在家里最好，在家里是我自己的",
      "原命有印生身：比劫库开官杀库，开了即发财又当官；无印生身时参与的字能制住官杀库也发大财",
      "化官生印印生身的女命温柔妩媚异性缘好（化金水官表面冷说话柔；化木火官表面羞涩言语妩媚）"
    ],
    "weakeningConditions": [
      "库闭无钥",
      "根不参与"
    ],
    "imagery": {
      "core": [
        "财富规模＝库的等级×开库的参与度"
      ],
      "positive": [
        "库在家、根参与、物透出三全者财源厚"
      ],
      "negative": [
        "库在外又透比劫者利归他人"
      ],
      "realityChecks": [
        "核对资产结构与掌控度"
      ]
    },
    "advice": [
      "求财问题按库、根、透三要素排查"
    ],
    "prohibitions": [
      "不承诺具体收益"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "167",
        "section": "求财命的看法、化官生印",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_home_fengshui_imagery",
    "title": "家居风水物品取象",
    "category": "imagery-method",
    "domains": [
      "property",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 58,
    "gender": "all",
    "queryKeywords": [
      "家居",
      "风水",
      "摆件",
      "字画"
    ],
    "trigger": {
      "featuresAny": [
        "取象",
        "物品"
      ]
    },
    "requires": [
      "印代表领袖：官生印者家中多有领袖像摆件，看五行（土火木＝现代领袖，金水多＝佛道领袖像）",
      "比劫生食神加食神制杀＝成双成对的人像（一男一女）",
      "比劫见财＝有争斗奋斗竞争含义的字画摆件",
      "地支十二属相在原局起好作用、大运再好又有此属相＝家中多有该属相像；破坏我的属相看破合成什么形再取象",
      "年柱为客厅（门边），日、时柱为卧室",
      "自合取象可具体到物品（组合意象叠加），合出的五行意象结合家庭实物验证"
    ],
    "weakeningConditions": [
      "无对应组合时不取"
    ],
    "imagery": {
      "core": [
        "命局组合会投影到家居物品与陈设"
      ],
      "positive": [
        "取象验证准确可快速建立信任"
      ],
      "negative": [
        "脱离组合硬取象会失准"
      ],
      "realityChecks": [
        "以客户家中实物反馈校验"
      ]
    },
    "advice": [
      "取象采用假设句式邀请客户验证"
    ],
    "prohibitions": [
      "不作风水改运收费诱导"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "215-216",
        "section": "家居风水物品取象",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjd_middle_god_harmony_condition",
    "title": "三合三会成局条件：中神必在旺点",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "三合",
      "三会",
      "中神",
      "成局"
    ],
    "trigger": {
      "relationsAny": [
        "三合",
        "三会"
      ]
    },
    "requires": [
      "三合局三会局原命必须中神（子午卯酉）在旺点（月令或时支）才能合成会成；中神不在旺点，三个字到齐也不成局",
      "成局后不分阴阳；合局内部矛盾消解：如寅午戌成火局则寅巳穿不存在、亥卯未成木局则卯不破午，但现象仍会出来，有惊无险",
      "会局能解灾，现象仍在（弱化不消灭）"
    ],
    "weakeningConditions": [
      "中神受伤退出旺点"
    ],
    "imagery": {
      "core": [
        "局的成立以中神得位为前提，成局改写局内关系"
      ],
      "positive": [
        "成局者内耗消解、气象宏大"
      ],
      "negative": [
        "伪局（中神失位）者散沙一盘"
      ],
      "realityChecks": [
        "先验中神位置再谈局的作用"
      ]
    },
    "advice": [
      "与引擎三合识别互补：提示中神旺点校验"
    ],
    "prohibitions": [
      "不以凑字成局下结论"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "163",
        "section": "三合局、三会局的特殊性",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-domains",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qis_jia_wood",
    "title": "甲木类象：栋梁首领与担当",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 62,
    "gender": "all",
    "queryKeywords": [
      "甲木",
      "甲"
    ],
    "trigger": {
      "stemsAny": [
        "甲"
      ]
    },
    "requires": [
      "天地象：在天为雷，在地为大树，在人为首领",
      "物象方向：森林树木栋梁电杆牌匾神位公门头领、笔直道路、传统与文字文化；甲为官印且相配者多入公门；日主旁见甲主与书有缘（配丑卯尤验，床边多书之象）",
      "人体：头、毛发胡须、指甲、上肢、肝胆、神经系统；甲受克制过则此部位为健康关注方向",
      "人性：为我帮身＝宽仁磊落有担当、能庇护他人（非权贵即有钱）；为用受制＝不敢担当、前怕狼后怕虎",
      "形态：直而高，如参天大树"
    ],
    "weakeningConditions": [
      "甲虚透无根",
      "甲被合去"
    ],
    "imagery": {
      "core": [
        "参天大树：有出息方能庇护他人，庇护力即能力"
      ],
      "positive": [
        "甲为用得生者坐有坐相、敢担当"
      ],
      "negative": [
        "甲受制者胆小谨慎，头面肝胆方向留意"
      ],
      "realityChecks": [
        "核对当事人的担当风格与体检重点"
      ]
    },
    "advice": [
      "取象结合甲的十神身份与受生受制状态定方向"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "22",
        "section": "十天干类象·甲木",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_yi_wood",
    "title": "乙木类象：花草藤蔓与柔韧",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "乙木",
      "乙"
    ],
    "trigger": {
      "stemsAny": [
        "乙"
      ]
    },
    "requires": [
      "天地象：在天为风（配辰或巳时为强风），在地为小树花草禾苗",
      "物象方向：花草藤条蔬菜庄稼绿地花园山林毛笔纺织丝线；通根年时多主文字传媒",
      "人体：颈椎颈肩、四肢、稀疏毛发胡须、脊椎手腕脚腕、肝胆经脉神经（与甲的区别：甲发浓密乙发稀疏）",
      "人性：朴实善良儒雅仁慈、柔中带刚、能屈能伸、抗压吃苦",
      "乙为用又逢生＝正处幸福受欣赏之时，其家中多有花草；形态弯曲柔美，主点缀与喜悦"
    ],
    "weakeningConditions": [
      "乙被金重克",
      "乙无根无生"
    ],
    "imagery": {
      "core": [
        "花草是给人欣赏的：受宠之时方得人爱"
      ],
      "positive": [
        "乙为用逢生者人缘好、居所有生气"
      ],
      "negative": [
        "乙受制者身段过软、易委曲求全"
      ],
      "realityChecks": [
        "核对家中办公室车内是否多花草绿植"
      ]
    },
    "advice": [
      "乙的状态可作家居与状态验证的快速取象点"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "23",
        "section": "十天干类象·乙木",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_bing_fire",
    "title": "丙火类象：太阳权光与表达",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 62,
    "gender": "all",
    "queryKeywords": [
      "丙火",
      "丙"
    ],
    "trigger": {
      "stemsAny": [
        "丙"
      ]
    },
    "requires": [
      "天地象：在天为日，在地为光；丙火日主表达能力强、精力旺，权力之象",
      "物象方向：光芒帝王权力温暖色彩影视传媒信息名气花朵装饰文章书画表演演说电器；配壬水更显色彩；活木见丙为泄秀（女主漂亮男主才华）",
      "边界：丙不宜过旺（自焚之虞）也不宜过弱（落地即灭不成大象）",
      "人体：额头脸面、肩胸、眼目、小肠、心脏系统、思想精神、血液（命中火水并见时血液方向留意）",
      "人性：正面激情热情愿助人；丙旺者易火爆，宜让其宣泄后自愈，勿火上浇油"
    ],
    "weakeningConditions": [
      "丙无根落弱",
      "丙被壬癸盖头"
    ],
    "imagery": {
      "core": [
        "太阳普照：为用生我帮我者开朗热情而主动"
      ],
      "positive": [
        "丙为用者有名气缘与传播力"
      ],
      "negative": [
        "丙过旺者脾气急，心脑血眼方向留意"
      ],
      "realityChecks": [
        "核对性格外向度与用眼用脑强度"
      ]
    },
    "advice": [
      "与传媒表达类职业取象联动使用"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "24",
        "section": "十天干类象·丙火",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_ding_fire",
    "title": "丁火类象：灯烛文字与外柔内刚",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "learning",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "丁火",
      "丁"
    ],
    "trigger": {
      "stemsAny": [
        "丁"
      ]
    },
    "requires": [
      "天地象：在天为星，在地为灯，灯烛之火；长生在酉",
      "物象方向：星光灵光灯火文明文化思想玄学神学电电子网络文章书籍报刊荣誉名望；丁有文字之意可表文化水平；卯配丁为文字之象；主文字与教师",
      "组合：活木见丁主秀气；木火伤官配印主权",
      "人体：面、七窍、舌、眼睛、心脏血管、思想精神系统",
      "人性：外柔内刚（与丙外刚内柔相反）、文雅多思神秘智慧、感情细腻持久、思维敏捷有同情心责任心、守礼略多疑；表达拿捏分寸偶显做作"
    ],
    "weakeningConditions": [
      "丁无根",
      "丁被癸水直克"
    ],
    "imagery": {
      "core": [
        "灯烛之火幽而有光：不炽烈但持久"
      ],
      "positive": [
        "丁为用者文字口才与洞察兼具"
      ],
      "negative": [
        "丁弱受制者优柔寡断多愁善感"
      ],
      "realityChecks": [
        "核对文字工作缘分与情感表达方式"
      ]
    },
    "advice": [
      "丁与文教玄学取象联动"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "25",
        "section": "十天干类象·丁火",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_wu_earth",
    "title": "戊土类象：高岗大地与讲台",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "戊土",
      "戊"
    ],
    "trigger": {
      "stemsAny": [
        "戊"
      ]
    },
    "requires": [
      "天地象：在天为霞（戊寅柱为朝霞；戊日主见癸如雨后虹阳，文明之象），在地为高岗大地之土",
      "物象方向：山丘高坡护岸城池政府房地产仓库涂料高台舞台讲台；戊土独透者易为师（群阴独阳戊透尤验）",
      "人体：皮肤（逢生皮肤好，受制粗糙）；戊己又主血液杂质（血稠胆固醇方向）",
      "人性：得用者心胸大度包容",
      "形态：广阔浩瀚而圆（家中多圆形物件之象）"
    ],
    "weakeningConditions": [
      "戊被木重克",
      "戊湿陷失温"
    ],
    "imagery": {
      "core": [
        "大地之土：能承载方显厚德"
      ],
      "positive": [
        "戊为用者气量大、有讲台缘"
      ],
      "negative": [
        "戊受制者皮肤与消化方向留意"
      ],
      "realityChecks": [
        "核对职业中讲授属性与皮肤状态"
      ]
    },
    "advice": [
      "与教师、地产、政府类职业取象联动"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "26",
        "section": "十天干类象·戊土",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_ji_earth",
    "title": "己土类象：田园含蓄与痦斑定位",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "己土",
      "己"
    ],
    "trigger": {
      "stemsAny": [
        "己"
      ]
    },
    "requires": [
      "天地象：在天为云，在地为田园之土（有界限，不似戊之无边）",
      "物象方向：田园平原墓地土产农业水泥建材装饰材料书本通道管道道路斑点；己临食神者爱读书",
      "人体：脾、腹部、肌肉、乳房、胰腺、消化系统、皮肤；戊己主血液杂质与胆固醇方向",
      "痦斑定位法：土在局中起坏作用主长痦，部位按十天干人体对应——生扶凶神时长在凶神对应部位，制我用神时长在用神对应方位部位",
      "人性：含蓄谨慎多疑；得用者守规矩气量不大，为凶神者偏算计",
      "形态：小圆（有制为圆，无制为方）"
    ],
    "weakeningConditions": [
      "己被旺木克破",
      "己湿寒失温"
    ],
    "imagery": {
      "core": [
        "田园之土：有界限的承载"
      ],
      "positive": [
        "己为用者本分踏实"
      ],
      "negative": [
        "己为忌者心思细而多疑"
      ],
      "realityChecks": [
        "痦斑位置可作快速验证点"
      ]
    },
    "advice": [
      "痦斑定位是盲派验证信任的实用小技"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "27",
        "section": "十天干类象·己土",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_geng_metal",
    "title": "庚金类象：顽金改变与刚强",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 62,
    "gender": "all",
    "queryKeywords": [
      "庚金",
      "庚"
    ],
    "trigger": {
      "stemsAny": [
        "庚"
      ]
    },
    "requires": [
      "庚主改变：人逢庚年多有变化",
      "天地象：在天为月亮，在地为霜为金",
      "物象方向：顽石利器铁器五金钢材矿物矿山机械制造金融军队警察车医院；庚喜火炼方成器，金旺无火为顽金；庚见癸为生锈之象",
      "人体：鼻（庚为用受生者鼻大挺，受制者鼻梁塌）、筋、大肠、大骨骼、肺、牙齿（金主齿白）、嗓音",
      "人性：刚强威武暴躁固执；顽金无火炼者形大而冷、严肃苛刻（表情温度看命主所用五行）"
    ],
    "weakeningConditions": [
      "庚得火炼成器",
      "庚被合化"
    ],
    "imagery": {
      "core": [
        "顽金待炼：有火则成器，无火则冷硬"
      ],
      "positive": [
        "庚为用有制者执行力强、适武职技术"
      ],
      "negative": [
        "庚为忌无制者与人多硬碰"
      ],
      "realityChecks": [
        "鼻形牙齿与性格硬度可作验证点"
      ]
    },
    "advice": [
      "逢庚之岁运提示变动主题"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "28",
        "section": "十天干类象·庚金",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_xin_metal",
    "title": "辛金类象：珠玉精致与随和",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "wealth",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "辛金",
      "辛"
    ],
    "trigger": {
      "stemsAny": [
        "辛"
      ]
    },
    "requires": [
      "天地象：在天为月，在地为霜，首饰之金；长生在子",
      "物象方向：金子珠宝玉器钻石金饰晶体乐器针剪笔钱币金融医院精加工法律；辛酉金为财者可往律师方向参考",
      "配合：辛喜配癸水（金白水清，女命尤主清丽），不喜己土",
      "人体：肺、鼻、呼吸系统、牙齿、经络经血；辛亦为万物万事之星，关联六亲财富理想",
      "人性：通达灵动好面子；得用为随和（不是圆滑）；形态小巧柔曲，圆者如戒指耳环方者如胸针"
    ],
    "weakeningConditions": [
      "辛被丁火克",
      "辛陷己土"
    ],
    "imagery": {
      "core": [
        "首饰之金：精致而贴身"
      ],
      "positive": [
        "辛为用者为人随和有品位"
      ],
      "negative": [
        "辛受制者呼吸道与皮肤敏感方向留意"
      ],
      "realityChecks": [
        "核对精致度与随和度"
      ]
    },
    "advice": [
      "与金融法律精加工职业取象联动"
    ],
    "prohibitions": [
      "人体取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "29",
        "section": "十天干类象·辛金",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_ren_water",
    "title": "壬水类象：江海智谋与数字",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "壬水",
      "壬"
    ],
    "trigger": {
      "stemsAny": [
        "壬"
      ]
    },
    "requires": [
      "天地象：在天为云海，在地为江河湖海",
      "物象方向：大海江河湖泊航运运输贸易水产浴业石油运算数字；壬多与数字相关，配组合可往会计财务方向",
      "人体：耳（大耳）、口、膀胱、血液、循环系统、三焦、骨髓、肾、生殖系统",
      "人性：智谋好动任性；壬为害为忌者是非心重、易煽动口舌，宜远是非远小人（表述以提醒为度）",
      "形态：大水凶猛，如长江大海"
    ],
    "weakeningConditions": [
      "壬得戊土堤防",
      "壬弱无源"
    ],
    "imagery": {
      "core": [
        "江海之水：善动善谋，堤防定其善恶"
      ],
      "positive": [
        "壬为用者思路活、算力强"
      ],
      "negative": [
        "壬为忌无制者情绪与是非波动大"
      ],
      "realityChecks": [
        "核对数字敏感度与人际口舌状况"
      ]
    },
    "advice": [
      "与财务航运贸易职业取象联动"
    ],
    "prohibitions": [
      "不以壬为忌指控人品，仅作相处提醒"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "30",
        "section": "十天干类象·壬水",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qis_gui_water",
    "title": "癸水类象：雨露玄学与阴柔",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "癸水",
      "癸"
    ],
    "trigger": {
      "stemsAny": [
        "癸"
      ]
    },
    "requires": [
      "天地象：在天为雨，在地为泉，雨露之水；十干之最阴（最阳为丙）",
      "物象方向：泉水霜雪池塘结晶眼泪墨水水产浴业玄学谋略美容药",
      "人体：骨髓、生殖系统、肾、耳朵（癸主小耳）；女命癸为害者妇科方向多留意（积液肌瘤类取象，丑未土主瘤象；癸从丑出或无丑未时癸亦主包块象）——仅作体检提醒",
      "人性：智谋聪明机敏温柔；为害者偏阴暗狭隘自私自卑、见利忘义（合伙评估提醒用）",
      "形态：滴水圆润而小；癸为忌者另有隐晦积习取象，表述须极谨慎"
    ],
    "weakeningConditions": [
      "癸得辛金生",
      "癸被戊合"
    ],
    "imagery": {
      "core": [
        "雨露之水：润物无声，也最藏于暗处"
      ],
      "positive": [
        "癸为用者心思细、玄学缘深"
      ],
      "negative": [
        "癸为忌者心思偏窄，妇科肾系方向留意"
      ],
      "realityChecks": [
        "核对性格倾向与体检重点"
      ]
    },
    "advice": [
      "合伙评估遇癸为忌时提醒守好利益边界"
    ],
    "prohibitions": [
      "妇科取象仅作体检提醒",
      "隐晦积习类取象不作断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "31",
        "section": "十天干类象·癸水",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qis_liberal_science",
    "title": "文理科取向：木火文金水理",
    "category": "education",
    "domains": [
      "learning",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "文科",
      "理科",
      "专业",
      "语种"
    ],
    "trigger": {
      "featuresAny": [
        "学历",
        "专业",
        "文理"
      ]
    },
    "requires": [
      "木火为文科，金水为理科；土看原命组合有时文有时理",
      "语种取象：辛金为小语种，庚金为大语种（英语法语类）",
      "学科补充口径：申金主物理，辰配子水主化学，子亥与戌土主数学"
    ],
    "weakeningConditions": [
      "取用五行混杂时倾向不明"
    ],
    "imagery": {
      "core": [
        "以取用五行判学科倾向"
      ],
      "positive": [
        "方向清晰者选科顺"
      ],
      "negative": [
        "混杂者宜按兴趣实测"
      ],
      "realityChecks": [
        "与实际成绩单对照"
      ]
    },
    "advice": [
      "选科咨询给倾向不给定论"
    ],
    "prohibitions": [
      "不作选科的唯一依据"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "32, 44",
        "section": "十天干代表的文理科",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-stems",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_yin",
    "title": "寅木类象：公门栋梁与肝胆",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "寅木",
      "寅"
    ],
    "trigger": {
      "branchesAny": [
        "寅"
      ]
    },
    "requires": [
      "物象方向：木头栋梁电杆牌匾神位公门（甲木为官、官印相配者多入公门）",
      "人体：头面、头发、眉、臂、肢体、肝胆、经脉神经",
      "寅主肝：最怕亥来合（肝怕湿气，寅亥一合肝胆方向留意）",
      "寅木旺者爱喝酒有酒量；形态方正而壮"
    ],
    "weakeningConditions": [
      "寅被冲穿制"
    ],
    "imagery": {
      "core": [
        "寅为阳木之始，公门与栋梁之象"
      ],
      "positive": [
        "寅得用者有体制缘与骨干气质"
      ],
      "negative": [
        "寅亥合者肝胆保养提醒"
      ],
      "realityChecks": [
        "核对饮酒习惯与肝功能体检"
      ]
    },
    "advice": [
      "结合十神身份定公门或技术方向"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "42",
        "section": "十二地支类象·寅",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_mao",
    "title": "卯木类象：花草传媒与建筑缘",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "卯木",
      "卯"
    ],
    "trigger": {
      "branchesAny": [
        "卯"
      ]
    },
    "requires": [
      "物象方向：乔木花草藤条蔬菜庄稼绿地花园山林毛笔纺织丝线；通根年时多主文字传媒",
      "卯见戌未：可往房地产建筑行业取象",
      "人体：颈、脊椎、手腕脚腕、胆、头发、经脉",
      "形态圆而曲"
    ],
    "weakeningConditions": [
      "卯被酉冲金克"
    ],
    "imagery": {
      "core": [
        "卯为阴木繁茂之地，文字与生机之象"
      ],
      "positive": [
        "卯得用者文笔手艺兼具"
      ],
      "negative": [
        "卯受伤者颈椎手腕方向留意"
      ],
      "realityChecks": [
        "核对职业与颈椎状态"
      ]
    },
    "advice": [
      "卯戌卯未组合优先考虑建筑地产取象"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "42",
        "section": "十二地支类象·卯",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_chen",
    "title": "辰土类象：水库网络与大机构",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "辰土",
      "辰"
    ],
    "trigger": {
      "branchesAny": [
        "辰"
      ]
    },
    "requires": [
      "辰为阳土（阳中之阴，如医院监狱之象），性温湿",
      "物象方向：泥巴水库池塘水井田园；引申车辆机器计算机网络化工；另主牢狱、中药、大机构、大市场",
      "人体：肾、内分泌、胰腺、脾、肩、胸、腹、胃、肋",
      "形态圆如池塘"
    ],
    "weakeningConditions": [
      "辰被合闭或冲开改性"
    ],
    "imagery": {
      "core": [
        "辰为水库湿土，藏而能容"
      ],
      "positive": [
        "辰得用者与大机构大平台有缘"
      ],
      "negative": [
        "辰受制者脾胃内分泌方向留意"
      ],
      "realityChecks": [
        "核对单位规模与体检重点"
      ]
    },
    "advice": [
      "辰吉时可加中医中药取象"
    ],
    "prohibitions": [
      "牢狱取象仅限受限档使用",
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "42",
        "section": "十二地支类象·辰",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_si",
    "title": "巳火类象：文明多变与网络",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "巳火",
      "巳"
    ],
    "trigger": {
      "branchesAny": [
        "巳"
      ]
    },
    "requires": [
      "物象方向：星光灵光灯火文明文化思想玄学神学电电子网络文章书籍报刊荣誉名望",
      "巳最易变化；巳配卯有漂亮服饰之象",
      "人体：面、齿、眼睛、心脏、血管、神经、下肛",
      "形态向上"
    ],
    "weakeningConditions": [
      "巳被亥冲申合"
    ],
    "imagery": {
      "core": [
        "巳为阴中之火，文明灵动而善变"
      ],
      "positive": [
        "巳得用者与网络文教有缘"
      ],
      "negative": [
        "巳受伤者心血管方向留意"
      ],
      "realityChecks": [
        "核对职业属性与心血管体检"
      ]
    },
    "advice": [
      "与玄学网络取象联动"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "43",
        "section": "十二地支类象·巳",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_wu",
    "title": "午火类象：传媒名气与心脑",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "午火",
      "午"
    ],
    "trigger": {
      "branchesAny": [
        "午"
      ]
    },
    "requires": [
      "物象方向：温暖色彩影视传媒信息名气花朵靓丽装饰文章书画表面表演演说电电器",
      "人体：眼睛、神经、大脑、血压、血液、舌头",
      "形态跳跃灵动"
    ],
    "weakeningConditions": [
      "午被子冲丑合"
    ],
    "imagery": {
      "core": [
        "午为阳火极盛之地，名气与展示之象"
      ],
      "positive": [
        "午得用者有传播缘与舞台感"
      ],
      "negative": [
        "午受伤者血压神经方向留意"
      ],
      "realityChecks": [
        "核对表达欲与血压状态"
      ]
    },
    "advice": [
      "与影视表达职业取象联动"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "43",
        "section": "十二地支类象·午",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_wei",
    "title": "未土类象：酒食休闲与建筑",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "未土",
      "未"
    ],
    "trigger": {
      "branchesAny": [
        "未"
      ]
    },
    "requires": [
      "未为干燥之土，温而不火；有酒食休闲之意",
      "物象方向：田园公园食物；因藏木又主建筑营造高墙",
      "人体：胃、腕、腹、口腔、肌肤、脊梁",
      "组合取象：未在坐下或家里、用比劫做事且透比劫、家有枭或印者，可往农副产品贸易方向"
    ],
    "weakeningConditions": [
      "未被丑冲子穿"
    ],
    "imagery": {
      "core": [
        "未为木库燥土，滋味与营造之象"
      ],
      "positive": [
        "未得用者有口福与休闲缘"
      ],
      "negative": [
        "未受伤者脾胃口腔方向留意"
      ],
      "realityChecks": [
        "核对饮食偏好与职业属性"
      ]
    },
    "advice": [
      "与餐饮建筑取象联动"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "43, 46",
        "section": "十二地支类象·未",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_shen",
    "title": "申金类象：兵刑金融与道路",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "申金",
      "申"
    ],
    "trigger": {
      "branchesAny": [
        "申"
      ]
    },
    "requires": [
      "物象方向：顽金利器铁器五金钢材矿物矿山机械制造业车医院；收敛肃杀之象，又主金融军队警察",
      "学科取象：申主物理；辰配子水主化学；子亥与戌土主数学",
      "人体：大肠、大骨骼、肺、嗓音、气管",
      "形态严肃威武；申金驿马在年月不受破坏时兼有道路交通之象"
    ],
    "weakeningConditions": [
      "申被寅冲巳合"
    ],
    "imagery": {
      "core": [
        "申为阳金肃杀之地，器械与纪律之象"
      ],
      "positive": [
        "申得用者适纪律部门与工科"
      ],
      "negative": [
        "申受伤者呼吸道骨骼方向留意"
      ],
      "realityChecks": [
        "核对职业属性与体检重点"
      ]
    },
    "advice": [
      "与军警机械金融取象联动"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "44",
        "section": "十二地支类象·申",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_you",
    "title": "酉金类象：珠玉行业与大盖帽判别",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "酉金",
      "酉"
    ],
    "trigger": {
      "branchesAny": [
        "酉"
      ]
    },
    "requires": [
      "酉为阴中之阴，全阴之金",
      "物象方向：金子珠宝玉器钻石金饰金融医院酒店教育KTV精加工法律玄学",
      "行业判别：命局能制住酉金＝拿公家饭之象（含教师等财政供养）；制不住＝从事酉金本行（金融酒店教育精加工等）",
      "人体：肺、小肠、耳朵、筋骨、小骨骼、牙齿；酉另主萎顿病态之象（表述谨慎，仅作状态观察）"
    ],
    "weakeningConditions": [
      "酉被卯冲辰合"
    ],
    "imagery": {
      "core": [
        "酉为精金，制之为权、用之为业"
      ],
      "positive": [
        "制住酉金者有体制身份缘"
      ],
      "negative": [
        "酉在月在外者兄弟姐妹身体偏弱之象"
      ],
      "realityChecks": [
        "核对单位性质与行业属性"
      ]
    },
    "advice": [
      "酉的制与不制是行业判别关键开关"
    ],
    "prohibitions": [
      "病态取象不作断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "44, 204",
        "section": "十二地支类象·酉",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qib_xu",
    "title": "戌土类象：火库军火与文教",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "戌土",
      "戌"
    ],
    "trigger": {
      "branchesAny": [
        "戌"
      ]
    },
    "requires": [
      "戌为阳土，性温燥",
      "物象方向：窑冶城墙坟墓山岗；火库引申枪弹军火加油站动力电站发动机汽车互联网煤矿、影院歌舞场所；文库（火主文）引申学校编辑部教育部门；另主建筑高楼建材化工数学",
      "人体：心、命门、背、胃、鼻、肌肉、腿、踝足",
      "形态乐呵（家有弥勒佛之象；财神属土、关公属金）"
    ],
    "weakeningConditions": [
      "戌被辰冲卯合"
    ],
    "imagery": {
      "core": [
        "戌为火库，能量与文教并藏"
      ],
      "positive": [
        "戌得用者性情乐观、行业面宽"
      ],
      "negative": [
        "戌受伤者心背腿足方向留意"
      ],
      "realityChecks": [
        "核对行业属性与家居摆件"
      ]
    },
    "advice": [
      "火库开闭状态决定戌的能量能否取用"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "44, 46",
        "section": "十二地支类象·戌",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hai",
    "title": "亥水类象：玄学谋略与数学",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 60,
    "gender": "all",
    "queryKeywords": [
      "亥水",
      "亥"
    ],
    "trigger": {
      "branchesAny": [
        "亥"
      ]
    },
    "requires": [
      "物象方向：泉水池塘眼泪墨水水产浴业玄学谋略美容；亦主数学网络",
      "人体：头、血液、膀胱、尿道",
      "形态如大海长江之水"
    ],
    "weakeningConditions": [
      "亥被巳冲寅合"
    ],
    "imagery": {
      "core": [
        "亥为阴水归藏之地，谋略与暗流之象"
      ],
      "positive": [
        "亥得用者心思深、玄学数理有缘"
      ],
      "negative": [
        "亥受伤者泌尿血液方向留意"
      ],
      "realityChecks": [
        "核对思维风格与体检重点"
      ]
    },
    "advice": [
      "与玄学水产美容取象联动"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "45",
        "section": "十二地支类象·亥",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_zi",
    "title": "子水类象：精密运算与不生木",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "子水",
      "子"
    ],
    "trigger": {
      "branchesAny": [
        "子"
      ]
    },
    "requires": [
      "重要口径：子水一般不生木（不见寅木基本不生）",
      "物象方向：江河湖泊航运运输贸易水产浴业石油、小而精密的运算、数字、转动轮子；有子水者脑子转得快聪明",
      "人体：肾脏、膀胱、耳朵、血液、泌尿系统",
      "形态如露水一滴"
    ],
    "weakeningConditions": [
      "子被午冲丑合未穿"
    ],
    "imagery": {
      "core": [
        "子为阴极之水，精密与灵思之象"
      ],
      "positive": [
        "子得用者算力敏捷"
      ],
      "negative": [
        "子受伤者肾系泌尿方向留意"
      ],
      "realityChecks": [
        "核对思维速度与体检重点"
      ]
    },
    "advice": [
      "取象时牢记子不生木的口径，防止误判水生木通道"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "45",
        "section": "十二地支类象·子",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_chou",
    "title": "丑土类象：至阴之地与金库",
    "category": "stem_branch",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 61,
    "gender": "all",
    "queryKeywords": [
      "丑土",
      "丑"
    ],
    "trigger": {
      "branchesAny": [
        "丑"
      ]
    },
    "requires": [
      "丑为阴土，性寒湿，阴中之至阴",
      "物象方向：冻土湿土泥沼泽堤坝；暗处之象：地下室下水道厕所矿井煤炭坟墓黑暗场所私密玄学；亦主银行军营地产田园",
      "人体：腹、肌肉、肾、子宫、性器官；丑未土主瘤象（仅作体检提醒方向）",
      "丑为杀者古称八字不清、民间有刀病之说（表述谨慎）；日主见丑为害且无制时提高健康警觉",
      "形态阴暗如坟地地下矿；重症之人命中多丑土的口径仅作研究参考不作断言"
    ],
    "weakeningConditions": [
      "丑被未冲午穿子合"
    ],
    "imagery": {
      "core": [
        "丑为金库寒土，藏得深也锁得紧"
      ],
      "positive": [
        "丑得用者耐得住寂寞、适银行地产"
      ],
      "negative": [
        "丑为忌者妇科肾系与阴暗环境留意"
      ],
      "realityChecks": [
        "核对工作环境与体检重点"
      ]
    },
    "advice": [
      "丑的开库与受穿状态优先于类象本身"
    ],
    "prohibitions": [
      "瘤症类取象仅作体检提醒",
      "不作重病断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "45-46",
        "section": "十二地支类象·丑",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qib_hehua_zichou",
    "title": "子丑合化土：闭金库与钥匙",
    "category": "relation",
    "domains": [
      "wealth",
      "career",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "子丑合",
      "闭库"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "子",
        "丑"
      ]
    },
    "requires": [
      "子丑合化湿土：固定子水（水不流动）、闭金库（丑中金拿不出）",
      "金为财而子丑合者＝辛财难取；不逢未戌运刑冲开丑＝财路受困",
      "官星为金不透干、流年子来合丑闭库＝当年婚缘难成、考编难上（用神被闭）",
      "丑如上锁的房间：开库之神即钥匙，钥匙到（刑冲开库或库中物透出）方能取用",
      "阴多阳少之局逢戌年或火旺年＝有灾之象（水火电类，转译为安全提醒）"
    ],
    "weakeningConditions": [
      "库中金已透干",
      "有未戌开库"
    ],
    "imagery": {
      "core": [
        "合是关门：门里的东西看得见拿不着"
      ],
      "positive": [
        "识别闭库可解释求而不得的年份"
      ],
      "negative": [
        "闭库之年烂事缠身、好事难成"
      ],
      "realityChecks": [
        "核对对应年份的求财婚考结果"
      ]
    },
    "advice": [
      "先查库中物是否透出再断得失"
    ],
    "prohibitions": [
      "灾类表述仅作安全提醒"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "48",
        "section": "子丑合化土",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hehua_wuwei",
    "title": "午未合化土：热土与灰尘土之辨",
    "category": "relation",
    "domains": [
      "wealth",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "午未合",
      "灰尘土"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "午",
        "未"
      ]
    },
    "requires": [
      "午未合化土分两种：原局有水或金＝热土（实，能得到）；火土旺无水无金＝灰尘土（虚，风吹即散）",
      "午为食神未为财本为食神生财：合成灰尘土＝投资必损（财是灰握不住）；合成热土＝仍能得",
      "午未合闭木库：未中木拿不出（看组合）",
      "落点：午为伤官被合变性不制官＝职务之忧；午为食神被合＝收入降；用未者午是贵人，不用未者午帮倒忙有小人",
      "未为财原命午未合＝预期与实际收益不符；火大变灰土＝亏损或钱拿不到甚至被骗",
      "应病方向：后背脸部疙瘩、土过则脾胃不适（仅作提醒）"
    ],
    "weakeningConditions": [
      "水金到位转为热土"
    ],
    "imagery": {
      "core": [
        "同一个合，土的质地决定拿得住拿不住"
      ],
      "positive": [
        "热土之合仍是实得"
      ],
      "negative": [
        "灰尘土之合竹篮打水，忌投资走后门"
      ],
      "realityChecks": [
        "核对投资项目与实际回款"
      ]
    },
    "advice": [
      "午未合盘先验水金定土质再谈得失"
    ],
    "prohibitions": [
      "不作具体投资指令"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "49",
        "section": "午未合化土",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hehua_yinhai",
    "title": "寅亥合化木：伤丙与印禄相随",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "寅亥合"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "寅",
        "亥"
      ]
    },
    "requires": [
      "寅亥合化木：亥生寅木增力、亥水减力，必伤寅中丙火",
      "丙为我之杀＝以亥合寅反能得杀（得杀之财大于得财之财）",
      "寅为禄亥为印＝印禄相随，贵；丙为禄亥为官杀＝禄见财官，劳碌且性格偏懦、言语不着边",
      "用寅者此合为好；用丙做事者丙被灭：丙为伤官＝技能受损工作出问题；丙为食神＝福气头脑受损",
      "应病：肝遇湿气，肝胆方向留意（仅作提醒）"
    ],
    "weakeningConditions": [
      "丙已透干不赖寅中之火"
    ],
    "imagery": {
      "core": [
        "寅亥一合木旺火熄，得失全看用哪一头"
      ],
      "positive": [
        "用木者得生扶"
      ],
      "negative": [
        "用丙者暗损其火"
      ],
      "realityChecks": [
        "核对技能发挥与肝胆体检"
      ]
    },
    "advice": [
      "先定用神在木在火再断吉凶"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "50",
        "section": "寅亥合化木",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hehua_maoxu",
    "title": "卯戌合化火：暗火闭库与皮肤应象",
    "category": "relation",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "卯戌合"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "卯",
        "戌"
      ]
    },
    "requires": [
      "卯戌合为克中带合：合出丁午暗火，同时闭火库锁住丁火",
      "卯克戌土：卯耗力、戌受伤；卯戌皆实五行；卯木旺或有亥生卯＝必能得到戌",
      "应病方向（火主神经，仅作提醒）：脑神经、后背胸前肌肉跳动、皮肤过敏（原命无水时卯戌合多面部背部疙瘩，寅戌拱午同象；有水程度轻）、易脱发"
    ],
    "weakeningConditions": [
      "有水调候则皮肤应象轻"
    ],
    "imagery": {
      "core": [
        "克中带合是拿别人的东西还带火气"
      ],
      "positive": [
        "卯旺得戌者得财得库"
      ],
      "negative": [
        "无水之局皮肤神经方向留意"
      ],
      "realityChecks": [
        "皮肤疙瘩与脱发是快速验证点"
      ]
    },
    "advice": [
      "卯戌盘看水的有无定应象轻重"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "51",
        "section": "卯戌合化火",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hehua_chenyou",
    "title": "辰酉合化金：锁水库与娘娘命",
    "category": "relation",
    "domains": [
      "wealth",
      "career",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 69,
    "gender": "all",
    "queryKeywords": [
      "辰酉合",
      "锁库"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "辰",
        "酉"
      ]
    },
    "requires": [
      "辰酉合化金：酉增力辰减力，闭水库伤辰中乙、锁辰中癸（缺癸之象）",
      "水为财官者：辰中水未透＝锁死得不到（困顿之象），开辰库之时方得；原命水已跑出来＝闭不住照样得到（闭库不锁死）；原命有戌＝辰库自然开，财路不断",
      "力量判别：酉金旺合制辰中乙官杀——原命无卯辰穿＝合制乙官为当官之象（或降职看组合）；有卯辰穿乙被坏＝乙官当财看主发财（财大但不完整要分人）",
      "酉为禄＋辰酉合＝印禄相随之贵（安享型），不吃苦而荣誉财富自来",
      "甲日主时月无根、见酉辰酉合铲乙＝甲受伤：非困即病或能力不济",
      "性格：金水旺火弱者表情严肃、话直冲不喜笑"
    ],
    "weakeningConditions": [
      "辰中水已透",
      "有戌开库"
    ],
    "imagery": {
      "core": [
        "辰酉合是锁与钥匙的关系题"
      ],
      "positive": [
        "印禄相随格安享清福"
      ],
      "negative": [
        "锁死水财者求而不得"
      ],
      "realityChecks": [
        "核对财路顺阻与开库年份"
      ]
    },
    "advice": [
      "辰酉盘先查水透否、有戌否、有卯穿否三开关"
    ],
    "prohibitions": [
      "健康与降职类仅作提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "52-54",
        "section": "辰酉合化金",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_hehua_sishen",
    "title": "巳申合化水：唯一双减的合",
    "category": "relation",
    "domains": [
      "wealth",
      "self"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 68,
    "gender": "all",
    "queryKeywords": [
      "巳申合"
    ],
    "trigger": {
      "relationsAny": [
        "六合"
      ],
      "branchesAny": [
        "巳",
        "申"
      ]
    },
    "requires": [
      "巳申合为克中带合：巳克申、巳减力申受伤——六合中唯一双方减力的组合",
      "巳无论多旺永远制不住申（巳中庚金杂气多、非纯火；申中壬水使合不真）",
      "巳为禄比劫、申为财＝财不大难言富；巳得卯木生者合时所得相对多",
      "以巳申合取申财＝必不能全得：要分人、被克扣、中途生变（到手打折之象）",
      "总诀：任何合克都看双方力量，力大者制服对方；合制财官者爱动脑，冲制财官者少思考偏莽"
    ],
    "weakeningConditions": [
      "巳得木火强助"
    ],
    "imagery": {
      "core": [
        "双减之合：拿到手的永远比谈好的少"
      ],
      "positive": [
        "预先按七折预期管理财务"
      ],
      "negative": [
        "合同款项类事项多有折损"
      ],
      "realityChecks": [
        "核对合同金额与实收差额"
      ]
    },
    "advice": [
      "巳申盘的求财预期主动打折沟通"
    ],
    "prohibitions": [
      "不作具体投资指令"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "55",
        "section": "巳申合化水",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_po_detail",
    "title": "相破细则：卯子破卯午破与合的保护",
    "category": "relation",
    "domains": [
      "self",
      "health",
      "relationship"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 66,
    "gender": "all",
    "queryKeywords": [
      "相破",
      "卯子破",
      "卯午破"
    ],
    "trigger": {
      "relationsAny": [
        "破"
      ]
    },
    "requires": [
      "实务中相破重点为两组：卯子破、卯午破（皆是卯与中神之争，说明卯有力量）",
      "卯子破：卯木破子水、子水亦破卯木——卯力大＝耳朵方向留意且子水对应部位受伤重；子力大＝往肝上断",
      "卯午破：一切看力量——午旺则卯生午（不作破论）；午弱则卯破午；木燃有声＝转氨酶心脏方向取象（仅作提醒）；卯在旺点时卯午方是破",
      "顺序口径：原局有合先论合，合住即保护，被保护后穿破力量变小；卯子破多为一闪而过的现象",
      "相破性格：互不相让都厉害、来快去快互相较劲；工作上不愿干心情差，钱财上反而大方；相破互不生、个性强"
    ],
    "weakeningConditions": [
      "参与支被合保护",
      "力量悬殊不成破"
    ],
    "imagery": {
      "core": [
        "破是中神之间的意气之争，快来快去"
      ],
      "positive": [
        "识别破可解释间歇性的不顺与烦躁"
      ],
      "negative": [
        "破重叠岁运引动时对应部位与情绪留意"
      ],
      "realityChecks": [
        "核对争执模式与肝耳心方向体检"
      ]
    },
    "advice": [
      "先查合的保护再断破的轻重"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "71-72",
        "section": "十二地支相破及其含义",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qib_palace_distance",
    "title": "四柱宫位距离：远近与层级",
    "category": "palace",
    "domains": [
      "self",
      "career",
      "family",
      "movement"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "宫位距离",
      "远方",
      "外地"
    ],
    "trigger": {
      "featuresAny": [
        "宫位",
        "年柱",
        "月柱"
      ]
    },
    "requires": [
      "距离口径：年月为外为远方，时亦可作远方（不绝对），日为家",
      "现代取象补充：真正的远方为申金酉金（西方远邦之象），酉比申稍近",
      "财官在家外者必看天干所透：透比劫＝比劫的财官；透其他＝我的；再结合宫位看",
      "层级口径：年＞月＞时＞日；年为中央、月为省（或年为省、月为市）",
      "节气应期用法：某支来制某支之事，必应在该支当令月份之后"
    ],
    "weakeningConditions": [
      "宫位被合改写归属"
    ],
    "imagery": {
      "core": [
        "宫位既是亲疏也是行政层级的坐标"
      ],
      "positive": [
        "贵人星宫位在年者靠山层级高"
      ],
      "negative": [
        "用神在远宫者取用成本高"
      ],
      "realityChecks": [
        "核对发展地域与贵人层级"
      ]
    },
    "advice": [
      "外地发展咨询结合年月宫与申酉取象"
    ],
    "prohibitions": [
      "层级取象相对而论，不作绝对官阶断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "81",
        "section": "四柱宫位代表的距离",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-imagery-branches",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_shishen",
    "title": "食神杨氏口径：爵星寿星与制杀生财",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "career",
      "wealth",
      "children",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "食神",
      "口福",
      "爵星"
    ],
    "trigger": {
      "tenGodsAny": [
        "食神"
      ]
    },
    "requires": [
      "基础象：艺术思想口才名声玩乐打扮财富寿禄；女命主女儿；食伤旺者多浪漫；有食神者朋友多（食伤在家里自己朋友多，在年月借他人之光）",
      "性情（不受制状态）：大度快乐愿奉献、喜自由不受约束、爱表现不计名次、正统守德聪明、好幻想重感情、喜打扮；被化则失本性",
      "生财古称爵星、制杀护身称寿星；无禄无印时食神代寿禄财富权利，食神并逢生者为幸运儿",
      "制杀链条：杀象为兵、小人、员工、机器、病人，故食神又主管理者医生；原命食旺制旺杀＝大官；食神坏＝职务之忧；制不住＝生意人技术员管理者；食神受制者多脑神经与头部不适方向（提示用）",
      "家里食神：有杀制住近贵、制不住或无杀能生财主富；在年月非家里＝可制，制之发财不当官",
      "当财口径：身旺无财官时食神即财即官，制住即得；食神当财只能合制不能克制（克制得财而失健康财富心情之一）",
      "状态分档：食神旺头脑灵活精力旺为富态；虚透无根＝困顿忧郁抱怨口拙；食神合官＝常因管闲事被批评",
      "风格按五行：木火食神阳光风趣时尚艳丽、金水食神冷静高雅庄重、土食神实在厚道正统"
    ],
    "weakeningConditions": [
      "枭神夺食",
      "食神被合被化"
    ],
    "imagery": {
      "core": [
        "食神是福气的出口：能生财能制杀，坏一处堵一路"
      ],
      "positive": [
        "食神净旺者有口福有人缘，某领域可为领军"
      ],
      "negative": [
        "食伤旺不见财官者不知进退较真"
      ],
      "realityChecks": [
        "核对口福人缘与职业属性"
      ]
    },
    "advice": [
      "食神议题先查受制与归属再谈富贵"
    ],
    "prohibitions": [
      "健康取象不作病名断言"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "86-87",
        "section": "十神食神",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_shangguan",
    "title": "伤官杨氏口径：灵气自由人与见官条件",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "career",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "伤官",
      "伤官见官",
      "自由职业"
    ],
    "trigger": {
      "tenGodsAny": [
        "伤官"
      ]
    },
    "requires": [
      "优点：思维敏捷聪明善言、专注活跃孤傲不服输、悟性高于食神、有灵气（研学玄学之才）、乐观有创造性（科研型八字多见）、独立不依赖、爱帮人爱出风头",
      "缺点：自我冲动心直口快不藏事、气量小记仇难管束、言行偏激口无遮拦、胆大规则意识淡、施恩望报、叛逆抗上好评是非、不拘礼节（配印则收敛为好格局）",
      "自由职业倾向：食伤旺者早晚走自由路（小生意、无底薪销售、专业人士如摄影律师会计牙医顾问艺术家），时机在制食伤之神来时",
      "伤官见官条件论：伤官力量小于等于官且伤官是我的＝古称为祸之忧（应官非或健康），岁运给官加力时应之；原命有财即能化解且有贵人帮（伤官生虚财者爱显能）；伤官配印为佳配",
      "伤官制官：伤官弱于官打官司难赢且暗耗财（官旺耗大官弱耗小）；伤官旺于官可赢少耗；官为假时官当财看可制，制了发财（须原局伤官力大、岁运再助）；伤官旺制虚官者须改道，稳定工作难long",
      "食伤弱表现：不会享受欠浪漫处理事欠冷静；弱而强制官＝显得不聪明情商低",
      "表情装扮：土食伤憨笑稳重、木火食伤大笑时髦、金水食伤浅笑内敛；女命伤官主儿子"
    ],
    "weakeningConditions": [
      "伤官配印",
      "原命有财通关"
    ],
    "imagery": {
      "core": [
        "伤官是才华与锋芒的一体两面"
      ],
      "positive": [
        "配印或生财者才华落地"
      ],
      "negative": [
        "见官无财无印之岁运为职场与健康关注期"
      ],
      "realityChecks": [
        "核对职业自由度与职场冲突史"
      ]
    },
    "advice": [
      "伤官盘先查财印两个安全阀"
    ],
    "prohibitions": [
      "官非健康仅作提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "89-90",
        "section": "十神伤官",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_zhengyin",
    "title": "正印杨氏口径：吉星不可坏与十四则",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "learning",
      "career",
      "family",
      "property"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "正印",
      "印星",
      "母亲"
    ],
    "trigger": {
      "tenGodsAny": [
        "正印"
      ]
    },
    "requires": [
      "物象：学历脸面寿禄思想心情房车权力；人象：母亲领导上司；无禄无食神时正印代寿禄，被克制则按其所代定灾之方面",
      "坐下有印或印库：大爱重情、思考力富、聪明内敛、随机应变能谋大事、有精气神；生我者异性为吉、帮我者同性为吉",
      "状态分档：受克或过旺＝利己空想不行动、记忆强而耿耿于怀、死要面子；过旺＝懒依赖心强；过弱＝卑微抱怨",
      "配置论：有印无官无比劫＝读书不做事之象；印生身力大＝无官也主贵；印弱离日主远＝喜官来生；家里的官生年上印＝有学历有编制之象",
      "受损定象：印为水火受冲＝名声受损遭议论（气化只断名声）；印为土金木受损＝购房吃亏价高方向",
      "财印关系：印坐下为财＝自私自利之象；财来坏印＝名声受损见利忘义、应事去职困顿，女命兼看婚变；正印虚透＝不实在爱显能有目的地帮人",
      "杂则：有印化杀者财来即近官贵（送礼文化取象）；印实落地＝慈善包容；印坐年月受伤＝母亲健康手术方向（结合宫位，谨慎表述）；无官生印＝证书非官方；有印无官＝书呆子；家里印食伤并见＝取有用弃次者"
    ],
    "weakeningConditions": [
      "财星坏印",
      "印被合走"
    ],
    "imagery": {
      "core": [
        "正印是吉星、护身符与脸面，坏不得"
      ],
      "positive": [
        "印净有生者贵人学历双全"
      ],
      "negative": [
        "财印交战之年名声文书房产多扰"
      ],
      "realityChecks": [
        "核对学历证书与房产事项"
      ]
    },
    "advice": [
      "印星议题先查财的位置"
    ],
    "prohibitions": [
      "母亲健康仅作关怀提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "93",
        "section": "十神正印",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qtm_pianyin",
    "title": "偏印与枭杨氏口径：判别、心性与制枭",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "learning",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "偏印",
      "枭神",
      "制枭"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏印"
      ]
    },
    "requires": [
      "判别口径：枭神生身有力贴身（月上或时上）且不见食神＝偏印；食神出来即成枭神；偏印不见比劫、有财来破也不叫枭印",
      "偏印特点：领悟力极强（用好比华盖更聪明），适科研；头脑灵活心思缜密甚至诡异，有超前意识",
      "枭为忌心性：占有欲强、怨气重、难以满足、言语虚浮、疑心重冷漠（见食神时）；枭夺食组合者喜画饼吹嘘（传销型话术提醒）",
      "枭起好作用：善观察心思缜密、喜传统文化易学、给异性安全感、神秘先知、看透世故超凡脱俗不重名利",
      "枭遇比劫＝转偏印成吉星（本性难改）；枭生比劫＝往发财断（比劫帮夺之财有我份），且常替比劫着想",
      "制枭口径：食神是我的＋原命有枭＝制枭发财也可当官；食神不是我的＝制食神发财不能当官",
      "枭旺夺食一生波折的方面按食神所代定：管理职务、权益、财富健康（高处坠磕类取象仅作安全提醒）；枭夺食者求谋不顺温饱费力",
      "枭夺食而原命用食神者：言语冲长、内容空泛"
    ],
    "weakeningConditions": [
      "财星破枭",
      "比劫引化"
    ],
    "imagery": {
      "core": [
        "枭与偏印一体两面，见不见食神定吉凶"
      ],
      "positive": [
        "偏印为用者技艺深邃直觉过人"
      ],
      "negative": [
        "枭旺夺食者机会常在眼前溜走"
      ],
      "realityChecks": [
        "核对技能深度与谋事成败模式"
      ]
    },
    "advice": [
      "先按判别口径定枭或偏印再解读"
    ],
    "prohibitions": [
      "不作人格贬损断言",
      "伤灾取象仅安全提醒"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "95-97",
        "section": "十神偏印（枭）",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_bijian",
    "title": "比肩杨氏口径：禄之自尊与合作判别",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "wealth",
      "relationship",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 74,
    "gender": "all",
    "queryKeywords": [
      "比肩",
      "合伙",
      "兄弟"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩"
      ]
    },
    "requires": [
      "基础象：手脚财富兄弟姐妹同学朋友同事；既助我也竞我；地支为禄＝自尊自信自主独立果断冷静亲力亲为忙碌",
      "有根无根：比肩有根＝重义气实在肯帮人、夺财轻有贵人；无根虚透＝多不实在、易被骗财骗感情；天干透比劫者行事低调",
      "见财口径：比肩见财也夺财但不如劫凶（占小便宜层级）；比肩不见财是好兄弟、见到财就变小人；配食神为贵",
      "比肩制财＝多体力劳动者；比肩力量小于财＝投资亏损提醒年、上班也难胜任的闹心年；财为白虎金而比肩制之＝多有从武经历取象",
      "职业方向：比劫有用者宜运动员演员生意人司机体力中介军人",
      "合作判别：原命比劫帮我还是夺我定能否合作；同宫出＝有血缘之缘可合作互利；主从：年月比劫与我力量相当以宫位论、我在后＝二把手；年月比劫弱于我＝实为一把手",
      "比劫一片＝爱占小便宜、身旺财官弱，不走财官运无平台难赚大钱、花钱如流水"
    ],
    "weakeningConditions": [
      "比肩被官杀制",
      "比肩被合"
    ],
    "imagery": {
      "core": [
        "比肩是同行者：无财时是兄弟，见财时看人品结构"
      ],
      "positive": [
        "有根配食者可共创业"
      ],
      "negative": [
        "虚透者承诺难兑现"
      ],
      "realityChecks": [
        "核对合伙历史与利益分配"
      ]
    },
    "advice": [
      "合作咨询按帮夺与主从两步答"
    ],
    "prohibitions": [
      "不作人品指控"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "98-99",
        "section": "十神比肩",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_jiecai",
    "title": "劫财杨氏口径：凶神阳刃与破财结构",
    "category": "ten-god-detail",
    "domains": [
      "self",
      "wealth",
      "relationship",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 76,
    "gender": "all",
    "queryKeywords": [
      "劫财",
      "阳刃",
      "破财"
    ],
    "trigger": {
      "tenGodsAny": [
        "劫财"
      ]
    },
    "requires": [
      "定性：夺财之物为凶神，且不怎么生食神；地支为阳刃五行极地极刚；帮日主要付出代价",
      "习性：有根讲义气、见财即夺财真劫；劫财旺财来破财、劫财弱引动亦破财；心胸窄胆大攻击性强投机冒险急切冲动嫉妒",
      "同宫论：劫财与我同宫且有根＝帮我的贵人合伙人可共同投资；无此条件＝劫我财之人；同宫者反喜走比劫运，核心条件是财在自己家里",
      "破财结构：财在月劫财在年走比劫运必破财（财大破大）、旧合伙人反目；原命财在外面怕走比劫运；命有比劫不见财怕走财运走几年破几年，有财不见比劫怕走比劫运同理；原命劫财见财最怕比劫运；富者骤败多为劫财见财再叠劫财岁运；家里的财被外劫且家里多只手＝失窃之象",
      "化解：化敌为友为上策，配食伤化凶为吉（引导其做正当投入）；劫财配食伤＝非富即贵有贵人；配杀以暴制暴＝武将之才",
      "羊刃合杀：得杀有制压服众人；力量相当＝当官；刃旺杀旺＝多为大官；刃旺杀弱＝小领导；杀无制主富、有制化生身主贵",
      "杂则：劫财坐主位合财＝有事做不劫财；男命劫财坐妻宫旺＝婚姻磨损提醒；大运上来的劫为外来无情劫；家里有禄食印任一＝年月他星皆可制",
      "受限方向（master档展开）：比劫一片全阴或全阳羊刃过旺的偏门与涉法结构候选"
    ],
    "weakeningConditions": [
      "食伤通关",
      "官杀制劫"
    ],
    "imagery": {
      "core": [
        "劫财是同一只手：либо帮你干活，либо掏你口袋——看同宫与财位"
      ],
      "positive": [
        "同宫有根者是最硬的合伙人"
      ],
      "negative": [
        "异宫外来的劫无情不留"
      ],
      "realityChecks": [
        "核对破财年份与合伙变故"
      ]
    },
    "advice": [
      "破财问题按财位、同宫、引动三查"
    ],
    "prohibitions": [
      "涉法方向仅受限档展开",
      "不作人品指控"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "100-101",
        "section": "十神劫财",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qtm_zhengguan",
    "title": "正官杨氏口径：动力之官与合化制穿",
    "category": "ten-god-detail",
    "domains": [
      "career",
      "self",
      "spouse"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "正官",
      "官星",
      "丈夫"
    ],
    "trigger": {
      "tenGodsAny": [
        "正官"
      ]
    },
    "requires": [
      "基础象：事业法律上进心权力保护神，日主之衣食父母；男命女儿、女命丈夫；官是人生发展动力——官来则做事投资变动提升随之",
      "官印相生：正官月干透出最佳称正气官星；官喜露不喜藏、需正印配合（印为权力），日主健旺方胜任；行官旺之乡者登高位掌实权",
      "为我所用两式：化官生印或合官到身；两式皆无＝行业与官五行相关且常有压力紧迫感",
      "特征：厚道稳重认真求稳、清高廉洁公正、自尊心强重名利、端庄善良讲礼",
      "状态：年月官印相生＝大富之命；正官过旺无制＝胆小怕事墨守成规唯诺自卑；官虚无根或被制＝没动力没魄力",
      "制合原则：官不能制最好是合（五合或自合），合住即得；一般不制官（制官有官非之忧），官起坏作用（如坏禄）时方可制，制官者得而复失、化官则平安",
      "官怕穿：一穿即坏或不完整或变小，穿官者级别缩水与官方缘薄；官最好配印化之则完整",
      "女命口径：官星与日主发生几次关系即几段婚缘（表述谨慎）；伤官制官组合得官暂时，伤官弱受制年份职务之忧"
    ],
    "weakeningConditions": [
      "官被穿",
      "伤官强制"
    ],
    "imagery": {
      "core": [
        "官是发动机：合之化之则为我用，硬制则反伤"
      ],
      "positive": [
        "官印相生者名权兼得"
      ],
      "negative": [
        "官过旺无制者被规矩压住手脚"
      ],
      "realityChecks": [
        "核对职务变动与婚缘段落"
      ]
    },
    "advice": [
      "官星议题先分用式（合/化）再谈成败"
    ],
    "prohibitions": [
      "婚姻次数表述谨慎",
      "官非仅提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "103",
        "section": "十神正官",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qtm_qisha",
    "title": "七杀杨氏口径：无制之难与心性同构",
    "category": "ten-god-detail",
    "domains": [
      "career",
      "self",
      "health"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "七杀",
      "偏官",
      "小人"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀"
      ]
    },
    "requires": [
      "判别：杀有制化叫偏官，无制化叫七杀；男命儿子（同性）、女命情人",
      "心性：同性之克为无情之克——强制凶狠专制好胜冲动权威之象，性刚烈叛逆，需制化方可驾驭；杀多须制",
      "七杀无制：一生多磨受人欺负挨批评；过旺无制＝贵人无靠处处犯小人、犯后爱诉苦；本人亦带杀之心性（或极软或极狠、只顾自己）",
      "化解路径：寻根基找化杀制杀之神；无印弱印难化强杀——受欺是相对的（杀旺印弱则印弱，弱食伤同理）",
      "咨询口径：七杀无制表明其自身有短板故被指责，直言可改正之处、程度降低则处境改观（命理师兼心理疏导角色）",
      "官杀克比劫看灾（提示用）：原命官杀无制化者克比劫之岁运多不顺，按官杀五行定象——金主疤、火主烫、木主磕碰、水主水患（安全提醒口径）"
    ],
    "weakeningConditions": [
      "印化杀",
      "食神制杀",
      "羊刃合杀"
    ],
    "imagery": {
      "core": [
        "七杀是压力本体：驾驭则成权，失控则成难"
      ],
      "positive": [
        "有制化者压力转平台"
      ],
      "negative": [
        "无制者职场人际两头受气"
      ],
      "realityChecks": [
        "核对压力源与人际处境"
      ]
    },
    "advice": [
      "七杀盘先找印食刃三种驾驭工具"
    ],
    "prohibitions": [
      "灾伤仅安全提醒",
      "不作人格贬损"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "104, 110",
        "section": "十神七杀",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qtm_zhengcai",
    "title": "正财杨氏口径：真坐实完整三要",
    "category": "ten-god-detail",
    "domains": [
      "wealth",
      "self",
      "spouse",
      "career"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 75,
    "gender": "all",
    "queryKeywords": [
      "正财",
      "财星",
      "妻子"
    ],
    "trigger": {
      "tenGodsAny": [
        "正财"
      ]
    },
    "requires": [
      "性格：正义明辨是非（能制财者尤爱打抱不平）、诚实责任感豪爽大方礼貌热情可信赖；温柔深虑谨慎（偶胆小）、脚踏实地不虚伪、顾家守财勤俭；正财＝凭本事挣的正大光明之财或体制俸禄",
      "人象：男命妻子（财多压身则累）、女命婆婆（财生官＝官之母）",
      "财之三要：一要真（地支通根通气为真财，真财做事长久收入高；无根坐虚收入少常换工作）；二要坐实（坐实得财多级别大，真财坐虚降级）；三要完整（命中无伤财五行＝完整之财＝稳定工作；财受伤＝零工不稳定）",
      "口诀义：富者财气通门户，贫者财神反不真",
      "取财层次：阳干五合直接合财——财实通根则大、虚则小；用印取财（财生官官生印生身）所得最大；用劫财或禄取财最低层（克财更低、合财略高）＝普通劳动者方式",
      "财多心乱事情压身顾忌多；财星虚透＝虚荣心，实则有才华"
    ],
    "weakeningConditions": [
      "比劫夺财",
      "财入墓被锁"
    ],
    "imagery": {
      "core": [
        "财的成色三查：真、实、整"
      ],
      "positive": [
        "三要俱全者职业稳收入高"
      ],
      "negative": [
        "财虚不整者频繁换工零工化"
      ],
      "realityChecks": [
        "核对收入稳定度与工作变动率"
      ]
    },
    "advice": [
      "财运问题先跑三要清单再谈层次"
    ],
    "prohibitions": [
      "不承诺具体收入"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "106",
        "section": "十神正财",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_piancai",
    "title": "偏财杨氏口径：流动之财不执着",
    "category": "ten-god-detail",
    "domains": [
      "wealth",
      "self",
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "C",
    "certainty": "conditional",
    "priority": 70,
    "gender": "all",
    "queryKeywords": [
      "偏财",
      "父亲",
      "流动"
    ],
    "trigger": {
      "tenGodsAny": [
        "偏财"
      ]
    },
    "requires": [
      "定义：能控制的具体事物但不执着于其上；偏财具流动性——交易投机借贷中介生意咨询服务方向",
      "人象：父亲；男命另主情缘",
      "财多之人操心：顾此顾彼、照顾不到处心里别扭"
    ],
    "weakeningConditions": [
      "比劫分夺",
      "财虚无根"
    ],
    "imagery": {
      "core": [
        "偏财是流经手里的水，握太紧反失"
      ],
      "positive": [
        "善用流动性者宜贸易中介"
      ],
      "negative": [
        "财多者心力被瓜分"
      ],
      "realityChecks": [
        "核对收入结构的流动属性"
      ]
    },
    "advice": [
      "偏财为主者职业宜活不宜死守"
    ],
    "prohibitions": [
      "不作投机鼓励"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "106",
        "section": "十神偏财",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qtm_shengke_chains",
    "title": "十神生克两链：成事看生、看灾看克",
    "category": "methodology",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 84,
    "gender": "all",
    "queryKeywords": [
      "十神关系",
      "相生",
      "相克"
    ],
    "trigger": {
      "tenGodsAny": [
        "比肩",
        "劫财",
        "食神",
        "伤官",
        "正财",
        "偏财",
        "正官",
        "七杀",
        "正印",
        "偏印"
      ]
    },
    "requires": [
      "相生链（看好事）：比劫生食伤→食伤生财→财生官→官生印→印生身；事成与否与过程看整体组合",
      "财生官细则：日主合官官完整＝官级别大（无财生官只合完整官＝当官但级别有限）；日主合的是财＝发财非官；透比劫时合官只是理想（比劫制财则财生官无力＝劳动者）",
      "官生印细则：官生印印贴身生我有力＝当官且大（比财生官更大）且有名气；印透生比劫大于生我＝二把手或自营；坐下印+时上印库+年上财生官+官生坐下印+日主出自印库＝一把手大官；官来生印无财引者：用比劫做事＝企业、用食伤做事＝政府",
      "比劫生食伤细则：不见财官＝多为当官（食伤旺暗制官）；比劫食伤俱根食伤旺不见财官＝当官；见官能制且官旺＝大官、官弱＝小官；食伤生财+家里比劫＝劳动者；食伤不生财＝管理者；主位食伤不破＝管理白领",
      "相克链（看灾）：比劫克财→财克印枭→印枭克食伤→食伤克官杀→官杀克比劫；官杀克比劫无制化者按官杀五行定象（金疤火烫木磕水患，安全提醒）",
      "平台论：每个神都有对应要做的事，无对应之事＝无平台空有理想；比劫生食伤而食伤不生财不制杀＝无所事事；家里有体能干事、事的大小看体旺衰",
      "保护与制夺：家里的东西要保护；家里有人生三宝任一（禄印食）＝外面的东西皆可制；枭在家里+家里有禄+食神在外＝可夺，夺住即财富",
      "化官生印能化得官＝当大官化不了＝担不起；枭化官组合＝想当官担不起干不长这山望那山；化杀生枭之官大于化官生印，化了才能干"
    ],
    "weakeningConditions": [
      "链条中任一环受伤则全链降级"
    ],
    "imagery": {
      "core": [
        "十神是链条不是孤星：顺链看成事，克链看破口"
      ],
      "positive": [
        "全链通者富贵有路径"
      ],
      "negative": [
        "断链之处即人生卡点"
      ],
      "realityChecks": [
        "核对事业路径与链条通断"
      ]
    },
    "advice": [
      "解盘先画生克两链再落断语"
    ],
    "prohibitions": [
      "灾类按安全提醒口径"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "107-110",
        "section": "十神之间的关系",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-ten-gods-meanings",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjf_relative_self",
    "title": "算命基础：'我'是相对的，先找体",
    "category": "methodology",
    "domains": [
      "self",
      "career",
      "wealth"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 83,
    "gender": "all",
    "queryKeywords": [
      "我克者为财",
      "体",
      "做功"
    ],
    "trigger": {
      "featuresAny": [
        "体",
        "做功",
        "取财官"
      ]
    },
    "requires": [
      "八字里'我克者为财'的'我'不限于日主：印、比劫、食伤、禄皆可为'我'，看命主实际用什么做功",
      "解盘先在八字里找出'体'，有什么样的体才能做什么样的事",
      "有食神做功时，对食神而言财就是日主的官杀；所制皆为财，区别只在级别——制杀为高层次（用食伤制杀者事业与所接触人群层次偏高），制财相对低",
      "刑冲克破穿是人生的一种状态：碰撞时可能彼此强化也可能彼此削弱"
    ],
    "weakeningConditions": [
      "体被破坏后做功主体转移"
    ],
    "imagery": {
      "core": [
        "先定谁在干活，再论干的是什么活"
      ],
      "positive": [
        "体清晰者一眼可见人生主线"
      ],
      "negative": [
        "误把日主当唯一的'我'会看错做功"
      ],
      "realityChecks": [
        "核对实际谋生方式与体的对应"
      ]
    },
    "advice": [
      "每盘先答'体是谁'再展开"
    ],
    "prohibitions": [
      "不脱离体谈财官得失"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "217-218",
        "section": "算命的基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-foundation",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjf_achievement_by_strength",
    "title": "成就大小看实力，不看做功名目",
    "category": "methodology",
    "domains": [
      "career",
      "wealth",
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "B",
    "certainty": "structurally_supported",
    "priority": 78,
    "gender": "all",
    "queryKeywords": [
      "成就",
      "层次",
      "大官"
    ],
    "trigger": {
      "featuresAny": [
        "格局",
        "做功",
        "制杀"
      ]
    },
    "requires": [
      "食神制杀不必然大成、化杀生印不必然大名、劫财制财不必然贫困——成就大小与做功名目无直接关系",
      "决定成就的是双方实力：制住杀不等于大官，还要把杀的大小、力量、宫位一并放进去衡量",
      "比劫制财的命里也有当官吃皇粮的，此类官多为亲力亲为爱搭把手的类型",
      "单一化杀生印、单一食伤生财这类干净的好格局很少见，普通命格居多；找格局先查有无反局悖格再定命"
    ],
    "weakeningConditions": [
      "实力评估随岁运变化"
    ],
    "imagery": {
      "core": [
        "名目相同的格局，实力不同则命运档次不同"
      ],
      "positive": [
        "实力评估让断语有分寸"
      ],
      "negative": [
        "只认格局名目会高估或低估命主"
      ],
      "realityChecks": [
        "以现实成就校准力量评估"
      ]
    },
    "advice": [
      "断层次时把力量宫位放在格局名目之前"
    ],
    "prohibitions": [
      "不以格局名目直接许诺富贵"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "218",
        "section": "算命的基础",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-foundation",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  },
  {
    "id": "qjf_fanju_beige",
    "title": "反局与悖格：做功之体被坏",
    "category": "structure",
    "domains": [
      "career",
      "self",
      "health",
      "family"
    ],
    "scopes": [
      "natal",
      "luck",
      "year"
    ],
    "ruleLevel": "B",
    "certainty": "conditional",
    "priority": 77,
    "gender": "all",
    "queryKeywords": [
      "反局",
      "悖格",
      "格局被破"
    ],
    "trigger": {
      "tenGodsAny": [
        "七杀",
        "食神",
        "偏印",
        "正印"
      ]
    },
    "requires": [
      "反局：化杀生印又去制杀＝反局，或一格两用",
      "悖格：食神制杀本是克制威胁日主的凶神，若枭来夺食使制杀之体减力或坏掉＝悖格",
      "化杀生印被坏印：印易出问题——印在家里被坏首先应在家与我，从父母宫出来落此则父母方向有忧（关怀口径）",
      "化杀之印坏了、化不了杀或化杀能力降低＝悖格：不只破财，严重年份连工作都难做；杀是国家的＝官非方向提示，杀是自己的＝此时开店问事业必受阻",
      "悖格应在事业与身体两面，事业更突出（做事的格局被破坏）"
    ],
    "weakeningConditions": [
      "坏体之神被制被合",
      "岁运恢复做功链"
    ],
    "imagery": {
      "core": [
        "格局的命门在做功之体：体坏则格悖"
      ],
      "positive": [
        "识别悖格可提前劝缓重大动作"
      ],
      "negative": [
        "悖格引动年份事业身体双重承压"
      ],
      "realityChecks": [
        "核对事业受阻年份与体被坏的对应"
      ]
    },
    "advice": [
      "格局判断三步：立格、查反局、查悖格"
    ],
    "prohibitions": [
      "官非父母类仅作提示"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "218",
        "section": "反局悖格与悖禄的区别",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-foundation",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "caution"
  },
  {
    "id": "qjf_root_qi_table",
    "title": "十天干根基表与根气之别",
    "category": "methodology",
    "domains": [
      "self"
    ],
    "scopes": [
      "natal"
    ],
    "ruleLevel": "A",
    "certainty": "structurally_supported",
    "priority": 82,
    "gender": "all",
    "queryKeywords": [
      "根基",
      "根气",
      "余气",
      "禄"
    ],
    "trigger": {
      "featuresAny": [
        "根气",
        "通根",
        "根基"
      ]
    },
    "requires": [
      "根基表：甲乙木在寅卯辰未；丙丁火在巳午未戌；戊己土在巳午未戌（辰丑勉强算）；庚辛金在申酉戌丑；壬癸水在亥子辰丑",
      "寻根基首选自己的禄和比劫为根；天干透神旺衰看从哪个地方出来，根的力量大于气或库",
      "根与气之别：根是本五行、气是本五行余气（所有气都在四墓库），根旺于余气——如甲坐辰只算有一点根、更多是气",
      "亲疏顺位：天干与地支最亲是禄（自己的手脚身体），其次羊刃，再次本库与余气库，另有长生；如甲：禄寅、刃卯、长生亥、本库未、余气库辰",
      "并见取近：地支寅卯并见时都与甲有关但寅最亲（亲兄弟与表兄弟之别）；辰未两库并见时乙从哪里出看配置",
      "判旺看主体：乙亥柱乙坐亥（亥藏甲）乙有根，但这是水旺不是木旺——根的旺弱由配置决定"
    ],
    "weakeningConditions": [
      "根支受冲穿刑合"
    ],
    "imagery": {
      "core": [
        "根基决定透神的成色，禄刃库生亲疏有序"
      ],
      "positive": [
        "按亲疏顺位定根可精确评估承载"
      ],
      "negative": [
        "把余气当强根会高估力量"
      ],
      "realityChecks": [
        "与旺衰引擎打分互相校核"
      ]
    },
    "advice": [
      "寻根基按禄刃库生的顺位查"
    ],
    "prohibitions": [
      "不以余气充强根下结论"
    ],
    "sourceRefs": [
      {
        "sourceId": "yang_qingjuan_basic_ebook",
        "pdfPage": "224",
        "section": "十天干的根基",
        "verificationStatus": "confirmed"
      }
    ],
    "module": "qingjuan-foundation",
    "verificationStatus": "confirmed",
    "researchOnly": false,
    "allowInUserAnswer": true,
    "riskTier": "safe"
  }
];

export async function initImageryRuleBundle() {
  return true;
}

