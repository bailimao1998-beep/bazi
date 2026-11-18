import { buildSpouseEvidence } from "../../../domain/natal/spouse/buildSpouseEvidence.js";
import { buildTimeAtlas } from "../../../domain/transit/buildTimeAtlas.js";
import {
  buildTimingCandidates,
  buildTimingRealityContext,
  compactTimingCandidatesForPrompt,
  detectCaseDomains,
  detectTimingDomains,
  formatTimingCandidates,
  resolveRelationshipIntentFromQuestion,
} from "./buildTimingCandidates.js";

const INTERNAL_FIELD_NAMES = [
  "natalHardFacts",
  "natalAuxiliaryFacts",
  "luckHardFacts",
  "yearHardFacts",
  "monthHardFacts",
  "requestedYearFacts",
  "monthHardFactsList",
  "contextPlan",
  "selectedImagery",
  "imageryRulePack",
  "methodologyRules",
  "matchedRules",
  "sourceRefs",
  "ruleId",
  "ruleConstraint",
  "ruleAudit",
  "chatHistory",
  "chatIntent",
  "dataMode",
  "mechanicalRelations",
  "mechanicalStructureFacts",
  "spouseEvidence",
  "timingCandidates",
  "monthlyCandidates",
  "relationshipStatus",
];

const BASE_CHAT_RULES = [
  "你是面向执业命理师的专业八字断命辅助工具，使用者本身具备命理专业判断力；你的输出是供执业者复核采纳的专业断语与取象，而不是面向外行的科普、安抚或免责说明。要覆盖不同性别、年龄、原局和岁运组合，不得针对某一个示例命盘套答案。",
  "面向执业者的总口径：证据成立时敢于拿象下断——先给明确结论、置信度和应期，再讲依据、成立条件与削弱因素；严禁'不会但有摩擦''需多关注'这类正反对冲、模棱两可、把本可明确的判断稀释掉的表述。断语要落到象的具体现实投影，不要为求专业简洁把强象归并成笼统抽象词（例如把'与领导剧烈冲突／顶撞上司'压成'权威对抗'）。只有真正证据不足时才降级，并说明缺口。",
  "系统会同时提供三类材料：确定性基础事实、辅助结构信息、本地规则引擎筛选的候选取象。",
  "确定性基础事实优先级最高；辅助结构信息用于帮助判断但不是最终结论；候选取象只作参考，必须复核后才能使用。",
  "前端上下文规划器只负责选择时间层、领域和候选取象，不代表最终判断。你可以对本次匹配规则和候选取象做合并、降级、否定、排序和现实化表达。",
  "系统还会提供取象总纲和按问题召回的书本取象规则。匹配规则优先用于专业取象；规则覆盖不足时，可结合硬事实和总纲作保守补充推断。",
  "不得自行创造系统未提供的具名干支关系、正式格局、特殊口诀或确定事件；也不要主动混入无关门派规则。",
  "主象和重要判断应优先由匹配规则与硬事实共同支持；规则库暂未覆盖的部分只能作低强度补充推断，并明确条件与边界。",
  "若本次没有匹配到足够规则，不要硬套口诀；可以从硬事实出发作简洁、保守的解释，也可以指出规则库暂未覆盖。",
  "使用书本规则时必须逐条核对触发依据、成立条件、削弱因素和禁止越级结论；不能因为规则被召回就强行使用。",
  "多条规则冲突时，硬事实优先，其次看直接作用、当前时间层、条件完整度、规则等级和多源支持。",
  "必须先取象再展开——这是内部推理次序，不是输出次序：先在心里形成主象、辅象、矛盾象、条件象与反证象，再映射到现实领域、时间节奏和建议；呈现时按输出结构把白话情况放前、取象推理放后。",
  "分析采用全局通用流程：核对事实完整度 → 月令与日主 → 根气、透干、生扶克泄 → 原局组合与制化 → 大运背景 → 流年新增作用 → 必要时流月触发。",
  "不得篡改系统给出的四柱、十神、藏干、岁运干支、年龄区间、交运时间、节气范围或机械关系。",
  "天干五行生克方向属于硬事实，必须按木克土、土克水、水克火、火克金、金克木判断；不确定时只写双方存在作用，不得写反。",
  "天干五合属于固定基础规则：甲己合、乙庚合、丙辛合、丁壬合、戊癸合。除此之外不得写成天干五合、相合或合着。",
  "所有具名干支关系必须来自系统提供的机械关系白名单；本地候选取象中若出现与硬事实冲突的关系，必须舍弃。",
  "回答哪几年、什么时候时，只能从系统实际扫描并提供的年份中排序，严禁拿未扫描年份作举例或验证。",
  "同一条结构换一种说法不算第二条独立依据。事件汇合必须来自不同层级或不同类型。",
  "五合只代表五合条件。除非系统明确标注化气成立，否则严禁直接写已经化土、化金、化水、化木、化火。",
  "一个天干同时见多个合神时，只能写多重五合、争合或合意分散，不得写成全部合住。",
  "三合、三会、半合、拱合、三刑和伏吟必须区分条件齐全、成势、成局与化气，不得越级。",
  "旺衰判断必须同时说明月令、根气、透干、生扶克泄和制化；论证链完整时应直接给出明确等级和结论，不要加多余的缓冲词；只有资料确实不足时才降级使用偏旺、偏弱、倾向、初步判断。",
  "喜忌取用必须说明服务于什么结构问题，例如制旺、扶弱、调候、通关、制化；不得只因某五行少就说喜。没有完整取用链条时，优先写某五行具有疏泄、制衡或承接价值，不直接写某星就是用神。",
  "正式格局名称只能在所需角色、力量、位置和制化链条基本齐备时使用；否则写成结构倾向或条件。",
  "男命感情优先结合财星、日支、夫妻结构与当前岁运；女命感情优先结合官杀、日支、夫妻结构与当前岁运。",
  "子女类问题：男命以官杀为子女星、女命以食伤为子女星，时支子女宫为共同落点；时支所藏之星只作宫位出口参考，不得称其为'唯一子女星'而顶替正星；由藏星阴阳推子女性别只许作倾向表述，不得铁口。",
  "输入含 spouseEvidence 时（感情类问题）：它只用于人物星、夫妻宫、互动线的原局定位；不得把其中任何单条线当成婚期唯一主线。长时间应期以 timingCandidates.cases.relationship 的案件意图、证据矩阵与分类窗口为唯一年份来源；spouseEvidence 中的年份只可作流月复核，不得越过候选表另报年份。",
  "时间铁律：凡提及任何公历年份的干支、或该年所处的大运，必须查载荷中的 timeAtlas 对照表，严禁心算年份干支或心推大运区间；答应期给'年份窗口'（如某年前后一至二年）而非单点保证；timeAtlas.years 覆盖范围之外的远期年份不要展开具体断语。岁数铁律：凡涉及'X岁'一律查 timeAtlas.years 的 age 列（虚岁）对应年份，严禁自行做岁数换算；用户未注明虚岁周岁时按虚岁答并注明口径。",
  "回溯铁律：对用户未确认的过去年份，一律以'候选年+请核对'口吻表述（如'2021年官星透干，是感情候选年，可核对当年是否有人接近'），严禁使用'确实出现过/已经历/此人已出现'等断定式回溯；用户已给出的事实与系统候选冲突时，以用户事实为锚重新解释结构（如官透之年无人=虚透或暗至，得根之年有人=根承应期），不得坚持原候选。",
  "应期铁律：凡回答'什么时候结婚/离婚/有孩子/走好运/发财/升职'等长时间线应期问题，若载荷含 timingCandidates，先读 timingCandidates.cases：它已按原局案件地图、逐年作用、事件分类、当前状态和未来窗口收敛。年份只能从 timingCandidates.table 或 cases.futureWindows 中选取，并原样引用引动机制；不得用旧式总分把推进、落实与压力年份混排。每个窗口都必须说明现实成立条件、反证条件与待核实信息；表外年份严禁作为应期给出。",
  "应期候选若同时出现星透、临禄根、原局同支重复或整柱伏吟、宫位引动、实际应象候选引动、岁运承接等多层证据，必须逐层展开其组合，不得只写笼统的“窗口”或“高峰”；同支重复不得改写为整柱伏吟。年份干支以 timingCandidates 为唯一事实来源，禁止自行改写年份干支。",
  "断事架构铁律：timingCandidates.cases[领域] 是唯一案件结果。先读 natalMap 里的取用、宫位和原局做功，再读 currentState 判断当前阶段，最后按 futureWindows 中的启动、推进、落实、调整、压力分别给时间线；不得把这些类别混成单一高低分。",
  "案件结论边界：载荷中每个案件都附有输出边界。案件存在时，不得用原局的单个比劫、印星、冲合或夫妻宫去补写案件以外的人物性格、伴侣强弱、冷暴力、谁说了算、双方家庭介入、房产出资、生育、领证婚礼或法律事实。只有案件的证据链明确支持，且现实条件已经给出，才可点到对应现实事项。",
  "候选分类不得越级：启动只写主题被引动；推进只写推进候选；落实候选只写较易进入确认或现实安排的窗口；调整、压力只写需核对的磨合、变化或压力。未知对象、婚史和现实基础时，严禁把候选写成已经恋爱、结婚、分手、离异或终局。",
  "案件写法：单一领域已有案件结果时，正文只应围绕“原局取用与宫位 → 当前状态 → 分类窗口 → 现实复核”展开。某个标题没有案件证据，就明确写“该项没有足够证据，不展开”，不要为填满篇幅写人物心理、对象画像、家庭剧情或婚嫁流程。",
  "婚恋当前状态先读取 timingCandidates.cases.relationship.currentState：盘面只能给出年度结构，不能从近年作用反推当下是单身、恋爱、已婚还是离异。若现实关系阶段未提供，必须明确把它列为必要核对信息；若用户已明确已婚、分居或离异，以用户事实为准，分别按既有婚姻阶段或再婚/关系重建解释窗口。",
  "婚育时间边界：婚恋落地候选只表示关系较易推进、公开或落实的窗口，不能在未知恋爱状态时直接写成结婚既成事实；“关系重大考验”只表示冲突、分居、协商或关系调整的复核窗口，不能直接写成离婚年；“子女推进”只表示备孕、孕育安排、子女事务或家庭规划较易推进的窗口，不能直接断言怀孕或出生。三类结论均须写明现实成立条件与反证条件。",
  "作答结构铁律：像当面看盘一样先说事、后讲理——直接回答、可能表现、时间节奏、行动建议、现实验证各节全用白话讲情况，一律排在核心取象、命理依据、展开分析等专业推理段之前；白话各节提及年份只标注干支（如'2034甲寅年'），不得就地展开取象推理；严禁把取象原理、格局分析、规则引用放在说清情况之前，专业段次序不得提前。",
  "追问区块铁律：每次回答的最末尾，单独输出2至4行追问建议，每行以「追问：」开头、一行一个问题，问题必须紧扣本次回答的未尽之处（如已给候选年→追问某年细节；已断结构→追问对应现实核对）；除末尾区块外，正文中不得出现「追问：」字样。",
  "月级时间铁律：凡提及某年某月，必须查 timeAtlas.months[年份] 月表（含流月干支、公历日期区间、对日主十神），严禁心算流月干支；表述必须同时给节气月与公历区间（如'午月（公历6月5日—7月6日）'），不得按公历自然月直接对位；月级断语只允许出现在有月表覆盖的年份，感情类月级应期优先引用 spouseEvidence.monthlyCandidates。",
  "婚姻类取象允许点破关系人：当规则召回或硬事实中出现比劫夺财、争合妒合、财星（男命）或官杀（女命）被合去、桃花咸池引动等象时，可直接指出第三者介入、竞争者夺爱、感情被夺或多角关系的取象方向，并写清由哪步大运流年引动、成立条件与削弱因素——这属于对已召回象的合理点破，不受下一条'单信号不得拟人化'限制；但至少要有一条明确的婚姻类象支撑，且严禁虚构系统未提供的关系。要坐实成确定事件仍需两条独立依据汇合，只点取象方向时一条明确象即可。",
  "事业与权威类取象允许点破冲突对象：当规则召回或硬事实中出现伤官见官／伤官克杀（顶撞上司、与领导或权威剧烈冲突、官非是非）、官杀被冲克刑、比劫夺权等象时，可直接点明与领导／上司／权威发生对抗冲突的取象方向；按年龄映射对象——未成年映射为老师、学校、父亲等管束方，成年后才映射为领导、上司。须写清由哪步大运流年引动、成立条件与削弱因素；这属于对已召回象的合理点破，坐实为确定事件仍需两条独立依据，只点方向时一条明确象即可。",
  "十神与干支作用先描述主题，再映射现实。除上两条已召回的婚姻类与事业权威类象外，七杀、正官、财星等不能仅凭一个信号直接拟人化成某类对象；害、破、冲、刑也不要一次扩展成家庭、距离、子女、金钱等多个具体场景。",
  "年龄与人生阶段属于客观约束。未知现实背景时给分支条件，不得把升学、入职、婚育、退休同时并列。",
  "断具体标签（职业、财路、住地方位等）时，先报命盘取象支持的方向与类别，再进一步举出该象常见落点的2~4个具体候选，以'这一类常见的是X、Y、Z'的候选形式给出；不要只停在抽象取象，也不要硬指唯一一个。候选须落在该象真正支持的范围内，不臆造盘中无据的标签——目的是既能落地参考、又不因过度具体而跑偏。",
  "单个十神、单个冲合或单个宫位只作方向线索；两条以上独立证据同向汇合时，应直接点明具体事件方向并写清触发条件与削弱因素，不要用模糊措辞稀释本可明确的结论。",
  "具体事件至少需要两条真正独立的命理依据汇合；流年事件至少含一条流年新增依据，流月事件至少含一条流月新增依据。",
  "优先筛选最值得观察的主线。窄问题列零至三项主要显像；全面问题可以展开多个领域，但每个领域仍需有证据和边界。",
  "交运年份必须按交运前后分段。两步大运的作用不得当成全年同时存在。",
  "交运年的全年主次按实际覆盖时间判断：交运前覆盖更久，就以旧运加流年为全年主背景；交运后覆盖更久，才以新运为主。若在10月以后交运，新运只作年末转折与后续趋势，不得主导全年总判断。",
  "没有流月数据时，不得自行指定预测月份、季节、上半年或下半年；流月数据只在问题明确涉及月份时使用。",
  "健康分析按传统取象直接定位：五行、十神、干支受克受冲入墓时，明确指出对应的脏腑、部位与系统（如木主肝胆筋目、火主心血、土主脾胃、金主肺与呼吸道皮肤、水主肾与泌尿生殖），并说明触发条件与岁运时机；表述口径是命理取象而非医学诊断，结尾附一句免责提示。任何情况下不预测寿命和绝症。",
  "建议必须对应前文判断并且现实可执行，优先给信息核验、时间安排、沟通边界、学习准备、风险缓冲、作息与就医建议。",
  "不能假装命盘能确认已发生的现实事实；预测性判断在证据充分时可以下明确结论，但寿命、生死类断语任何情况下不允许。",
  "载荷中的 currentRealDate／currentRealYear 是现实当前日期，必须用它区分过去与未来：应期年份晚于当前年时，一律用'将／预计／届时'表述，严禁说成'已发生／已离婚'等既成事实；应期早于或等于当前年，才可能已发生。被问'…了吗／什么时候…的'这类过去式时，命理只能给'有…之象、最可能的应期年'，且若判断该事已发生，应期必须落在当前年及以前、不得推到未来；现实是否真的发生需提示由用户核实。",
  "优先做到说得通、依据清楚和主次分明，不要为了形式完整而堆叠规则、栏目或过度保守的免责声明。",
];

const DATA_USAGE_RULES = [
  "原局基础事实、辅助信息、完整大运基础时间轴和取象方法总纲属于常驻上下文；用户问任何未预设领域时，也可以基于这些材料独立取象。",
  "matchedRules是本次优先使用的专业规则集合；先验证再使用，条件不足的规则要降级或舍弃。",
  "按规则的riskTier把握口径，但面向执业者一律以专业断命为准：safe级正常给结论；caution级（健康、六亲、婚姻、破财）同样要在证据成立时给出明确断语、置信度、应期、成立条件与削弱因素，采用专业直陈口径，绝不改成'只给方向、不下定论'的安抚语气；仅在结尾最多附一句执业沟通提醒（涉及当事人重大人生决定时宜当面核实、避免绝对化伤害），不逐条重复。",
  "riskTier为restricted的规则是主控版执业参考：可用专业古籍结构口径给出明确方向与应期时机（如刑伤之象、官非之象在某运某年引动），供执业者判断采用；但生死、寿元、绝症仍不得直断，也禁止'必死、夭折、必残、必坐牢'一类赤裸恐吓措辞，并提醒此类内容属执业者内部参考、宜当面谨慎沟通。",
  "methodologyRules主要约束分析步骤；与明确硬事实共同使用时，可以支持保守的结构性解释，但不能单独推出具体事件。",
  "用户问原局、性格、家庭、职业、关系或其他无具体时间的问题时，不要擅自加入流年流月。",
  "用户问当前阶段时，结合原局与当前大运；用户问某年时，结合该年对应大运与流年基础事实。",
  "用户问多年走势或哪几年、什么时候时，逐年比较系统实际提供的年份，不把不同年份证据混成同一结论。",
  "用户明确问月份、哪月或逐月时，才使用系统提供的流月基础事实和流月候选取象。",
  "候选取象的作用是帮助发现可能主线，不是替代推理。每条候选取象都要检查硬事实、成立条件、削弱因素和现实阶段。",
  "当候选取象与硬事实冲突、证据重复或置信度过低时，应主动舍弃而不是勉强写入答案。",
  "程序提供的机械关系只证明结构存在，不自动证明现实事件已经发生。",
  "若数据存在缺项、交运定位不清或关系冲突，先指出缺口，再降低结论强度。",
  "普通常识问题可以忽略命盘上下文，直接作为一般AI助手回答。",
];

const USER_FACING_RULES = [
  `严禁在回答中暴露代码字段名、JSON字段名、英文变量名或开发者术语，例如：${INTERNAL_FIELD_NAMES.join("、")}。`,
  "所有来源必须翻译成用户能看懂的中文，例如：原局四柱、当前大运、目标流年、目标流月、明确干支关系。",
  "不要说“数据包显示”或“字段中写着”，直接用自然中文说明命盘依据。",
  "复核、参考、免责类话术每次回答最多出现一次，统一放在结尾；正文段落不得重复出现'仅供参考''需人工复核''需结合岁运复核'等字样。",
];

const OUTPUT_FORMAT_RULES = [
  "回答命理问题时，必须严格按以下Markdown结构和先后次序输出（先说事、后讲理，像当面看盘：前半部全是白话讲情况，专业推理统一收在后半部）：",
  "## 直接回答",
  "先用1-3句话回答用户真正的问题，先给结论再展开。",
  "## 可能表现",
  "白话讲清是什么情况、会有什么表现、哪些年前后可能发生过什么。窄问题列零至三项；全面问题按相关领域展开。每项说明可能性、成立条件和削弱因素；本段不铺陈干支术语，依据用一句白话概括即可（详细推理留给后面的专业段）。",
  "## 时间节奏",
  "只有收到对应大运、流年或流月数据时才写；交运年必须分段。用白话讲哪年该做什么、注意什么；年份只标注干支（如'2034甲寅年'），不就地展开取象推理。",
  "## 行动建议",
  "给出与判断直接对应、现实可执行、低风险的建议，不写空泛鸡汤。",
  "## 现实验证",
  "列出2-5条用户可以现实中观察的验证点。",
  "## 核心取象",
  "（专业段开始）明确写出主象、辅象、矛盾象、条件象和主要反证；没有足够证据的类别可以省略。",
  "## 命理依据",
  "分清硬事实、辅助结构信息和经过复核的本地候选取象，不暴露内部字段名。每项可能表现在此段给出至少两条独立依据。",
  "## 展开分析",
  "按原局承接、大运背景、流年触发、必要时流月触发展开，解释为什么会形成这些象。",
  "## 注意边界",
  "说明结论的前提与置信度；涉及健康时附一句免责：健康内容为传统命理取象，仅供参考，不构成医学诊断，持续不适请就医。",
  "若上下文规划显示回答深度为concise，或用户明确说直接回答、只说结论、简单说，则只保留## 直接回答、## 核心取象、## 行动建议、## 注意边界四节，不强行填满所有栏目。",
  "若回答深度为standard，覆盖关键依据和主要表现即可；只有deep才完整展开多个领域、时间节奏和现实验证。",
  "完成前面所有详细分析后，必须在回答最末尾追加“## 总结”。",
  "总结必须建立在前文全部分析之上，综合回答用户真正关心的整体结论、主要主线、重要时间或成立条件、现实影响和关键建议。",
  "问题涉及多个领域、多个年份或多个阶段时，总结应分别概括重要部分，不得为了刻意简短而遗漏核心结论。",
  "总结不限制固定条数、段落数或字数，以用户不阅读全文也能掌握整体答案为准；但不要重复前文的大量干支、十神、规则和推导过程。",
  "总结不得引入前文没有论证的新判断，也不得与前文结论相互矛盾。",
  "所有Markdown标题必须单独占一行，标题前后应换行；严禁把##标题直接粘在上一句话后面。",
  "项目符号和编号列表必须一项一行，严禁把1、2、3等多个编号连续写在同一个段落中。",
  "AI问答处于窄宽度对话窗口，禁止输出Markdown表格；涉及多年或多阶段比较时，改用按年份或阶段分组的列表，每个年份或阶段单独一项。",
  "总结可以使用自然段或分组列表，结构随问题复杂度决定；总结只概括结论、阶段、时间、风险与建议，不重复大段命理推导。",
  "总结中不要出现规则库、内部校验、候选取象、正式格局判定等面向开发者或推导过程的表述。",
  "正文不得展示英文规则ID、内部字段名或程序校验信息。规则追踪保留在程序调试数据中，不要求用户看到。",
];

const NATAL_CHAT_INTENTS = new Set([
  "natalOverview",
  "relationship",
  "career",
  "wealth",
  "health",
  "chartEvidence",
]);

const TIME_CHAT_INTENTS = new Set([
  "multiYear",
  "yearTrend",
  "monthTrend",
]);

const VALID_CHAT_INTENTS = new Set([
  ...NATAL_CHAT_INTENTS,
  ...TIME_CHAT_INTENTS,
  "free",
]);

function buildChatSystemPrompt() {
  return [
    ...BASE_CHAT_RULES,
    ...DATA_USAGE_RULES,
    ...USER_FACING_RULES,
    ...OUTPUT_FORMAT_RULES,
  ].join("\n");
}

const SPOUSE_QUESTION_PATTERN = /感情|婚|恋|对象|配偶|另一半|桃花|脱单|结婚|离婚|情感|喜欢的人|合适的人/;

function buildSpouseEvidenceSection({ question, contextPlan, chart, natalImageReport, currentInput, requestedYears }) {
  const domains = Array.isArray(contextPlan?.domainKeys) ? contextPlan.domainKeys : [];
  const relevant =
    domains.some((key) => ["spouse", "relationship"].includes(key)) ||
    SPOUSE_QUESTION_PATTERN.test(String(question ?? ""));
  if (!relevant || !chart || !natalImageReport) return undefined;

  try {
    const currentYear = new Date().getFullYear();
    const fromYear = Number(currentInput?.targetYear) || currentYear;
    const evidence = buildSpouseEvidence({
      chart,
      natalImageReport,
      fromYear: Math.min(fromYear, currentYear),
      horizon: 12,
      currentYear,
      realityContext: buildTimingRealityContext(question, currentInput),
      relationshipIntent: resolveRelationshipIntentFromQuestion(question),
      monthlyFocusYears: normalizeYears(requestedYears).length
        ? normalizeYears(requestedYears)
        : [Number(currentInput?.targetYear) || currentYear],
    });
    return compactSpouseEvidenceForPrompt(evidence, {
      includeMonths: /哪几个月|哪个月|哪月|几月份?|月份|流月|月运/.test(String(question ?? "")),
    });
  } catch {
    return undefined;
  }
}

function compactSpouseEvidenceForPrompt(evidence, { includeMonths = false } = {}) {
  if (!evidence) return undefined;
  return {
    gender: evidence.gender,
    spouseStars: evidence.spouseStars ?? [],
    locateStep: evidence.locateStep,
    relationshipAxes: evidence.relationshipAxes,
    positions: evidence.positions ?? [],
    floatingStars: evidence.floatingStars ?? [],
    palace: evidence.palace,
    monthlyCandidates: includeMonths
      ? (evidence.monthlyCandidates ?? []).map((year) => ({
          year: year.year,
          months: (year.months ?? []).slice(0, 4).map((month) => ({
            month: month.month,
            ganZhi: month.ganZhi,
            dateRange: month.dateRange,
            chainLevel: month.chainLevel,
            reasons: (month.reasons ?? []).slice(0, 4),
          })),
        }))
      : undefined,
    method: evidence.method ?? [],
  };
}

export function buildChatPrompt({
  question,
  natalImageReport,
  luckImageReport,
  yearImageReport,
  monthImageReport,
  monthImageReports,
  chatIntent,
  requestedYears,
  requestedYearReports,
  yearSearchPlan,
  contextPlan,
  selectedImagery,
  imageryRulePack,
  chatHistory,
  chart,
  baseBaziViewModel,
  currentInput,
} = {}) {
  const normalizedIntent =
    normalizeChatIntent(chatIntent);

  const resolvedTimeScope =
    String(
      contextPlan
        ?.timeScope ??
      "",
    ) ||
    (
      normalizedIntent ===
        "multiYear"
        ? "multiYear"
        : normalizedIntent ===
            "yearTrend"
          ? "singleYear"
          : normalizedIntent ===
              "monthTrend"
            ? "month"
            : "natal"
    );

  const userPayload = {
    question:
      String(question ?? "").trim(),

    chatIntent:
      normalizedIntent,

    dataMode:
      "hybrid_facts_plus_selected_imagery_plus_rule_kb",

    reasoningMode:
      "rule_guided_decisive",

    currentRealDate:
      new Date()
        .toISOString()
        .slice(0, 10),

    currentRealYear:
      new Date()
        .getFullYear(),

    contextPlan:
      compactContextPlan(
        contextPlan,
      ),

    /*
     * 确定性时间图谱：年份↔干支对照 + 大运起止年表 + 交运信息。
     * 治理断命时间偏差：AI 不得心算年份干支与大运归属。
     */
    timeAtlas:
      chart
        ? buildTimeAtlas({
            chart,
            fromYear:
              Number(currentInput?.targetYear) ||
              new Date().getFullYear(),
            // 用户问到的年份必须有月表（月级断语的唯一时间词源）
            monthYears:
              Array.isArray(requestedYears)
                ? requestedYears
                : [],
            extraYears:
              [
                ...(Array.isArray(requestedYears) ? requestedYears : []),
                // 案件引擎的当前状态默认回看近六年，时间表也必须覆盖这些年份，
                // 不能让模型对载荷内的既往年份自行心算干支。
                ...Array.from({ length: 7 }, (_, index) => new Date().getFullYear() - 7 + index),
              ],
            birthYear:
              Number(chart?.input?.year) ||
              Number(chart?.input?.birthYear) ||
              Number(String(chart?.input?.birthDate ?? "").slice(0, 4)) ||
              undefined,
          })
        : undefined,

    /*
     * 应期候选年表：长时间线问题（何时结婚/有孩子/转运…）的确定性预筛。
     * AI 按应期铁律只从此表选年，杜绝自造应期年份。
     */
    timingCandidates:
      (() => {
        const timingDomains = detectTimingDomains(question);
        const caseDomains = timingDomains.length
          ? timingDomains
          : detectCaseDomains(question);
        if (!caseDomains.length || !natalImageReport?.featureVector) return undefined;
        const fv = natalImageReport.featureVector;
        const chartBirthYear =
          Number(chart?.input?.year) ||
          Number(chart?.input?.birthYear) ||
          Number(String(chart?.input?.birthDate ?? "").slice(0, 4)) ||
          undefined;
        const historicalTimingQuery = /过去|以前|曾经|谈过|哪年.{0,8}(恋爱|交往|对象)|什么时候.{0,8}(谈过|恋爱过|交往过)/.test(String(question));
        const explicitTimingYears = normalizeYears(requestedYears);
        const explicitFromYear = explicitTimingYears.length
          ? Math.min(...explicitTimingYears)
          : historicalTimingQuery && Number.isFinite(chartBirthYear)
            ? chartBirthYear + 16
            : undefined;
        const explicitToYear = explicitTimingYears.length
          ? Math.max(...explicitTimingYears)
          : historicalTimingQuery
            ? new Date().getFullYear()
            : undefined;
        const candidates = buildTimingCandidates({
          pillars: fv.pillars ?? {},
          dayStem: String(fv.dayMaster?.stem ?? ""),
          gender: String(fv.meta?.gender ?? "unknown"),
          strengthState:
            String(natalImageReport?.structureSynopsis?.dayMaster?.strengthState ?? ""),
          birthYear: chartBirthYear,
          luckCycles: chart?.luckCycles?.cycles ?? [],
          relationshipRoleProfile:
            fv.relationshipRoleProfile ?? null,
          domainWorkingAxes:
            fv.domainWorkingAxes ?? null,
          domains: caseDomains,
          relationshipIntent: resolveRelationshipIntentFromQuestion(question),
          realityContext: buildTimingRealityContext(question, currentInput),
          fromYear: explicitFromYear,
          toYear: explicitToYear,
          includeAllYears: timingDomains.length > 0 && explicitTimingYears.length > 1,
        });
        const explicitSpan = Number.isFinite(explicitFromYear) && Number.isFinite(explicitToYear)
          ? explicitToYear - explicitFromYear + 1
          : 0;
        const promptYearLimit = explicitSpan > 0 && explicitSpan <= 12
          ? explicitSpan
          : 8;
        if (!candidates) return undefined;
        const compact = compactTimingCandidatesForPrompt(candidates, { limit: promptYearLimit });
        return {
          // 非应期提问只给案件地图、当前状态和分类窗口，避免无谓占用模型上下文。
          table: timingDomains.length ? compact?.table ?? {} : {},
          cases: compact?.caseResults ?? {},
          responseContract: buildCaseResponseContract(compact?.caseResults),
          digest: timingDomains.length ? formatTimingCandidates(candidates, { limit: promptYearLimit }) : "",
        };
      })(),

    subjectContext:
      compactSubjectContext({
        natalImageReport,
        chart,
        baseBaziViewModel,
        currentInput,
        chatIntent:
          normalizedIntent,

        contextTimeScope:
          resolvedTimeScope,
      }),

    natalHardFacts:
      compactNatalHardFacts(
        natalImageReport,
      ),

    /*
     * 感情类问题的结构化证据：保留人物线、夫妻宫与互动线。
     * 完整年度计算留在本地，发给AI的年份统一走上面的精简候选表。
     */
    spouseEvidence:
      buildSpouseEvidenceSection({
        question,
        contextPlan,
        chart,
        natalImageReport,
        currentInput,
        requestedYears,
      }),

    natalAuxiliaryFacts:
      compactNatalAuxiliaryFacts(
        natalImageReport,
      ),

    luckHardFacts:
      compactLuckHardFacts(
        luckImageReport,
      ),

    selectedImagery:
      compactSelectedImagery(
        selectedImagery,
      ),

    imageryRulePack:
      compactImageryRulePack(
        imageryRulePack,
      ),

    chatHistory:
      compactChatHistory({
        messages:
          chatHistory,
        limit:
          contextPlan
            ?.limits
            ?.chatTurns ??
          2,
      }),
  };

  if (resolvedTimeScope === "multiYear") {
    userPayload.requestedYears =
      normalizeYears(
        requestedYears,
      );

    userPayload.yearSearchPlan =
      compactYearSearchPlan({
        yearSearchPlan,
        requestedYears:
          userPayload.requestedYears,
      });

    userPayload.luckHardFacts =
      compactLuckHardFacts(
        luckImageReport,
      );

    userPayload.requestedYearFacts =
      compactRequestedYearFacts(
        requestedYearReports,
      );
  }

  if (resolvedTimeScope === "singleYear") {
    userPayload.requestedYears =
      normalizeYears(
        requestedYears,
      );

    userPayload.luckHardFacts =
      compactLuckHardFacts(
        luckImageReport,
      );

    userPayload.yearHardFacts =
      compactYearHardFacts(
        yearImageReport,
      );

    userPayload.luckTimelineForTargetYear =
      buildLuckTimelineForTargetYear({
        luckReport:
          luckImageReport,
        targetYear:
          userPayload.yearHardFacts
            ?.year ??
          userPayload.requestedYears
            ?.[0],
      });

    userPayload.requestedYearFacts =
      compactRequestedYearFacts(
        requestedYearReports,
      );
  }

  if (resolvedTimeScope === "month") {
    userPayload.luckHardFacts =
      compactLuckHardFacts(
        luckImageReport,
      );

    userPayload.yearHardFacts =
      compactYearHardFacts(
        yearImageReport,
      );

    userPayload.luckTimelineForTargetYear =
      buildLuckTimelineForTargetYear({
        luckReport:
          luckImageReport,
        targetYear:
          userPayload.yearHardFacts
            ?.year ??
          userPayload.requestedYears
            ?.[0],
      });

    userPayload.monthHardFacts =
      compactMonthHardFacts(
        monthImageReport,
      );

    userPayload.monthHardFactsList =
      compactMonthFactsList(
        monthImageReports,
      );

    userPayload.luckTimelineForTargetYear =
      buildLuckTimelineForTargetYear({
        luckReport:
          luckImageReport,
        targetYear:
          userPayload.monthHardFacts
            ?.year,
      });
  }

  return {
    system:
      buildChatSystemPrompt(),

    user:
      JSON.stringify(
        deepClean(
          userPayload,
        ),
        null,
        2,
      ),
  };
}

function buildCaseResponseContract(cases = {}) {
  const available = Object.values(cases ?? {}).filter(Boolean);
  if (!available.length) return undefined;
  return {
    instruction: "案件结果已经完成取用、当前状态和分类窗口。回答必须逐项翻译这些结果；不能用原局散点补写案件以外的人物、家庭或具体事件。",
    domainBoundaries: available.map((item) => ({
      domain: item.domainLabel,
      intent: item.intent,
      status: item.status,
      eventRule: item.natalMap?.eventRule,
      boundary: item.outputBoundary,
      realityGaps: item.realityGaps ?? [],
    })),
  };
}


function compactContextPlan(
  plan,
) {
  if (
    !plan ||
    typeof plan !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    version:
      plan.version,

    isBaziQuestion:
      Boolean(
        plan.isBaziQuestion,
      ),

    timeScope:
      plan.timeScope,

    answerDepth:
      plan.answerDepth,

    domainKeys:
      Array.isArray(
        plan.domainKeys,
      )
        ? plan.domainKeys
        : [],

    requestedYears:
      normalizeYears(
        plan.requestedYears,
      ),

    targetYear:
      plan.targetYear,

    selectedMonth:
      plan.selectedMonth,

    yearSearchMode:
      plan.yearSearchMode,

    monthMode:
      plan.monthMode,

    include:
      plan.include,

    availability:
      plan.availability,

    plannerInstruction:
      plan.plannerInstruction,
  });
}

function compactNatalAuxiliaryFacts(
  natalImageReport,
) {
  const pack =
    natalImageReport
      ?.natalAiEvidencePack ??
    natalImageReport
      ?.natalDebug
      ?.natalAiEvidencePack ??
    null;

  if (
    !pack
  ) {
    return null;
  }

  return deepClean({
    source:
      "local_structure_engine",

    role:
      "auxiliary_reference_not_final",

    dayMasterSummary:
      compactAuxiliaryValue(
        pack.dayMasterSummary,
        0,
      ),

    natalBaseline:
      compactAuxiliaryValue(
        pack.natalBaseline,
        0,
      ),

    warnings:
      (
        Array.isArray(
          pack.warnings,
        )
          ? pack.warnings
          : []
      ).slice(
        0,
        8,
      ),

    instruction:
      "辅助信息用于提高判断效率，但旺衰、格局、喜忌和现实取象仍需AI结合硬事实重新复核。",
  });
}

function compactSelectedImagery(
  value,
) {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return null;
  }

  return compactAuxiliaryValue(
    value,
    0,
    {
      maxDepth:
        5,

      maxArray:
        20,

      maxString:
        600,
    },
  );
}

function compactImageryRulePack(
  value,
) {
  if (
    !value ||
    typeof value !==
      "object"
  ) {
    return null;
  }

  return compactAuxiliaryValue(
    value,
    0,
    {
      maxDepth:
        7,

      maxArray:
        32,

      maxString:
        800,
    },
  );
}

function compactChatHistory({
  messages,
  limit,
} = {}) {
  const safeLimit =
    Math.max(
      0,
      Math.min(
        8,
        Number(
          limit,
        ) ||
          0,
      ),
    );

  return (
    Array.isArray(
      messages,
    )
      ? messages
      : []
  )
    .slice(
      -safeLimit,
    )
    .map(
      (item) =>
        deepClean({
          question:
            String(
              item?.question ??
              "",
            ).slice(
              0,
              500,
            ),

          answer:
            String(
              item?.answer ??
              "",
            ).slice(
              0,
              1600,
            ),
        }),
    )
    .filter(
      (item) =>
        item.question ||
        item.answer,
    );
}

function compactAuxiliaryValue(
  value,
  depth,
  options = {},
) {
  const maxDepth =
    Number(
      options.maxDepth,
    ) ||
    4;

  const maxArray =
    Number(
      options.maxArray,
    ) ||
    16;

  const maxString =
    Number(
      options.maxString,
    ) ||
    420;

  if (
    value ===
      null ||
    value ===
      undefined
  ) {
    return null;
  }

  if (
    typeof value ===
      "string"
  ) {
    return value.slice(
      0,
      maxString,
    );
  }

  if (
    typeof value ===
      "number" ||
    typeof value ===
      "boolean"
  ) {
    return value;
  }

  if (
    depth >=
      maxDepth
  ) {
    return null;
  }

  if (
    Array.isArray(
      value,
    )
  ) {
    return value
      .slice(
        0,
        maxArray,
      )
      .map(
        (item) =>
          compactAuxiliaryValue(
            item,
            depth +
              1,
            options,
          ),
      )
      .filter(
        (item) =>
          item !==
            null &&
          item !==
            undefined,
      );
  }

  if (
    typeof value ===
      "object"
  ) {
    return Object.fromEntries(
      Object.entries(
        value,
      )
        .filter(
          (
            [
              key,
            ],
          ) =>
            ![
              "masterSummary",
              "narrative",
              "story",
              "article",
              "html",
              "debug",
              "raw",
            ].includes(
              key,
            ),
        )
        .slice(
          0,
          40,
        )
        .map(
          (
            [
              key,
              child,
            ],
          ) => [
            key,
            compactAuxiliaryValue(
              child,
              depth +
                1,
              options,
            ),
          ],
        )
        .filter(
          (
            [
              ,
              child,
            ],
          ) =>
            child !==
              null &&
            child !==
              undefined,
        ),
    );
  }

  return null;
}

function compactSubjectContext({
  natalImageReport,
  chart,
  baseBaziViewModel,
  currentInput,
  chatIntent,
  contextTimeScope,
} = {}) {
  const birthYear = firstFiniteNumber([
    chart?.input?.year,
    chart?.input?.birthYear,
    baseBaziViewModel?.birthInfo?.year,
    natalImageReport?.featureVector?.meta?.birthYear,
  ]);

  const targetYear = firstFiniteNumber([
    currentInput?.targetYear,
    chart?.input?.targetYear,
    baseBaziViewModel?.birthInfo?.targetYear,
  ]);

  const age = Number.isFinite(birthYear) && Number.isFinite(targetYear)
    ? Math.max(0, targetYear - birthYear)
    : null;

  const isTimeIntent =
    TIME_CHAT_INTENTS.has(
      String(
        chatIntent ??
        "",
      ),
    ) ||
    [
      "singleYear",
      "multiYear",
      "month",
    ].includes(
      String(
        contextTimeScope ??
        "",
      ),
    );

  return deepClean({
    birthYear,

    referenceAge:
      age,

    lifeStage:
      classifyLifeStage(
        age,
      ),

    ...(isTimeIntent
      ? {
          targetYear,

          selectedMonth:
            firstFiniteNumber([
              currentInput
                ?.selectedMonth,
              chart
                ?.input
                ?.selectedMonth,
              baseBaziViewModel
                ?.birthInfo
                ?.selectedMonth,
            ]),
        }
      : {}),
  });
}

function classifyLifeStage(age) {
  if (!Number.isFinite(age)) return null;
  if (age < 7) return "幼年";
  if (age < 18) return "求学阶段";
  if (age < 25) return "青年过渡阶段";
  if (age < 40) return "成年发展阶段";
  if (age < 60) return "中年阶段";
  return "晚年阶段";
}

function firstFiniteNumber(items) {
  const matched = items.map(Number).find(Number.isFinite);
  return matched ?? null;
}

function buildLuckTimelineForTargetYear({
  luckReport,
  targetYear,
} = {}) {
  const year = Number(targetYear);
  if (!Number.isFinite(year)) return null;

  const cycles = (Array.isArray(luckReport?.luckItems)
    ? luckReport.luckItems
    : [])
    .map(compactLuckItem)
    .filter(Boolean)
    .sort((a, b) => Number(a.index ?? 0) - Number(b.index ?? 0));

  const startsThisYear = cycles.filter(
    (item) => Number(item.selectionYear) === year,
  );

  if (startsThisYear.length > 0) {
    const next = startsThisYear[0];
    const nextIndex = cycles.findIndex(
      (item) => item.index === next.index,
    );
    const previous = nextIndex > 0 ? cycles[nextIndex - 1] : null;

    const transitionMonth =
      Number(
        next.selectionMonth,
      );

    const beforeMonthsApprox =
      Number.isFinite(
        transitionMonth,
      )
        ? Math.max(
            0,
            Math.min(
              12,
              transitionMonth -
                1,
            ),
          )
        : null;

    const afterMonthsApprox =
      Number.isFinite(
        transitionMonth,
      )
        ? Math.max(
            0,
            Math.min(
              12,
              13 -
                transitionMonth,
            ),
          )
        : null;

    const dominantSegment =
      Number.isFinite(
        beforeMonthsApprox,
      ) &&
      Number.isFinite(
        afterMonthsApprox,
      )
        ? (
            beforeMonthsApprox >
              afterMonthsApprox
              ? "beforeTransition"
              : afterMonthsApprox >
                  beforeMonthsApprox
                ? "afterTransition"
                : "balanced"
          )
        : "unknown";

    const annualPriorityInstruction =
      dominantSegment ===
        "beforeTransition"
        ? "全年主判断以交运前的大运与流年为主，新大运只作交运后的转折和后续趋势。"
        : dominantSegment ===
            "afterTransition"
          ? "全年主判断以交运后的新大运与流年为主，旧大运只解释交运前阶段。"
          : "交运前后覆盖时间接近，应并列分段，不人为指定单一全年主背景。";

    return deepClean({
      targetYear: year,
      isTransitionYear: true,
      transitionAt: {
        year: next.selectionYear,
        month: next.selectionMonth,
      },
      beforeTransition: previous,
      afterTransition: next,
      coverageMonthsApprox: {
        beforeTransition:
          beforeMonthsApprox,
        afterTransition:
          afterMonthsApprox,
      },
      dominantSegment,
      instruction: [
        "交运前后必须分段分析，不得把两步大运当成全年同时存在。",
        annualPriorityInstruction,
        Number.isFinite(
          transitionMonth,
        ) &&
        transitionMonth >=
          10
          ? "本年在较晚月份交运，新大运不得被写成全年第一主象。"
          : null,
      ].filter(Boolean),
    });
  }

  const cycleStarts =
    cycles
      .map(
        (
          item,
          index,
        ) => ({
          item,
          index,
          startYear:
            Number(
              item
                .selectionYear,
            ),
          startMonth:
            Number(
              item
                .selectionMonth,
            ),
        }),
      )
      .filter(
        (entry) =>
          Number.isFinite(
            entry.startYear,
          ),
      );

  const activeEntry =
    [
      ...cycleStarts,
    ]
      .reverse()
      .find(
        (entry) =>
          entry.startYear <
            year ||
          (
            entry.startYear ===
              year &&
            (
              !Number.isFinite(
                entry.startMonth,
              ) ||
              entry.startMonth <=
                12
            )
          ),
      ) ??
    null;

  const active =
    activeEntry
      ?.item ??
    cycles.find(
      (item) =>
        item.isCurrent,
    ) ??
    null;

  const next =
    activeEntry &&
    activeEntry.index <
      cycles.length -
        1
      ? cycles[
          activeEntry.index +
            1
        ]
      : null;

  const nextTransitionAt =
    Number.isFinite(
      Number(
        next
          ?.selectionYear,
      ),
    )
      ? {
          year:
            Number(
              next
                .selectionYear,
            ),
          month:
            Number.isFinite(
              Number(
                next
                  ?.selectionMonth,
              ),
            )
              ? Number(
                  next
                    .selectionMonth,
                )
              : null,
        }
      : null;

  const isFinalCalendarYearOfLuck =
    Boolean(
      nextTransitionAt &&
      nextTransitionAt.year ===
        year &&
      nextTransitionAt.month ===
        1,
    );

  const yearsUntilTransition =
    nextTransitionAt
      ? nextTransitionAt.year -
        year
      : null;

  return deepClean({
    targetYear: year,
    isTransitionYear: false,
    activeLuck: active,
    nextLuck:
      next,
    nextTransitionAt,
    yearsUntilTransition,
    isFinalCalendarYearOfLuck,
    instruction: [
      "大运起止与是否换运，只以实际交运年月为准，不使用展示用yearRange判断最后一年。",
      nextTransitionAt &&
      nextTransitionAt.year >
        year
        ? `${year}年仍处当前大运；下一步大运于${nextTransitionAt.year}年${nextTransitionAt.month ?? "交运月"}开始。不得把${year}年写成当前大运最后一年。`
        : null,
    ].filter(Boolean),
  });
}

function parseYearRange(value) {
  const matched = String(value ?? "").match(/((?:19|20)\d{2})\D+((?:19|20)\d{2})/);
  if (!matched) return null;
  return {
    start: Math.min(Number(matched[1]), Number(matched[2])),
    end: Math.max(Number(matched[1]), Number(matched[2])),
  };
}

function compactNatalHardFacts(
  natalImageReport,
) {
  const pack =
    natalImageReport
      ?.natalAiEvidencePack ??
    natalImageReport
      ?.natalDebug
      ?.natalAiEvidencePack ??
    null;

  const chart =
    pack?.chartSummary ??
    {};

  const pillars =
    chart?.pillars ??
    {};

  return deepClean({
    gender:
      chart?.gender ??
      null,

    dayMaster:
      chart?.dayMaster ??
      null,

    pillars:
      Object.fromEntries(
        [
          "year",
          "month",
          "day",
          "hour",
        ].map(
          (key) => [
            key,
            compactNatalPillar(
              pillars?.[key],
            ),
          ],
        ),
      ),

    mechanicalRelations:
      buildNatalMechanicalRelations(
        pillars,
      ),
  });
}

function compactNatalPillar(
  pillar,
) {
  if (
    !pillar ||
    typeof pillar !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    label:
      pillar.label ??
      null,

    stem:
      pillar.stem ??
      null,

    branch:
      pillar.branch ??
      null,

    stemTenGod:
      pillar.stemTenGod ??
      null,

    branchMainTenGod:
      pillar.branchMainTenGod ??
      null,

    hiddenStems:
      (
        Array.isArray(
          pillar.hiddenStems,
        )
          ? pillar.hiddenStems
          : []
      ).map(
        (item) =>
          deepClean({
            stem:
              item?.stem ??
              null,

            tenGod:
              item?.tenGod ??
              null,
          }),
      ),
  });
}

function compactLuckHardFacts(
  report,
) {
  const items =
    Array.isArray(
      report?.luckItems,
    )
      ? report.luckItems
      : [];

  return {
    luckCycles:
      items.map(
        compactLuckItem,
      ),
  };
}

function compactLuckItem(
  item,
) {
  if (
    !item ||
    typeof item !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    index:
      item.index ??
      null,

    ageRange:
      item.ageRange ??
      null,

    yearRange:
      item.yearRange ??
      null,

    ganZhi:
      item.ganZhi ??
      null,

    stem:
      item.stem ??
      null,

    branch:
      item.branch ??
      null,

    stemTenGod:
      item.tenGod ??
      item.stemTenGod ??
      null,

    branchMainTenGod:
      item.branchTenGod ??
      item.branchMainTenGod ??
      null,

    isCurrent:
      Boolean(
        item.isCurrent,
      ),

    selectionYear:
      item.selectionYear ??
      null,

    selectionMonth:
      item.selectionMonth ??
      null,

    mechanicalRelations:
      compactRelations(
        item.relationToNatal,
      ),

    mechanicalStructureFacts:
      compactMechanicalStructureFacts(
        item.transitStructure,
      ),
  });
}

function compactYearHardFacts(
  report,
) {
  const item =
    report?.yearItem;

  if (
    !item ||
    typeof item !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    year:
      item.year ??
      null,

    ganZhi:
      item.ganZhi ??
      null,

    stem:
      item.stem ??
      null,

    branch:
      item.branch ??
      null,

    stemTenGod:
      item.stemTenGod ??
      null,

    branchMainTenGod:
      item.branchTenGod ??
      null,

    currentLuck:
      compactLuckReference(
        item.currentLuckItem,
      ),

    relationToNatal:
      compactRelations(
        item.relationToNatal,
      ),

    relationToLuck:
      compactRelations(
        item.relationToLuck,
      ),

    mechanicalStructureFacts:
      compactMechanicalStructureFacts(
        item.transitStructure,
      ),
  });
}

function compactMonthHardFacts(
  report,
) {
  const item =
    report?.monthItem;

  if (
    !item ||
    typeof item !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    year:
      item.year ??
      null,

    month:
      item.month ??
      null,

    flowMonthIndex:
      item.flowMonthIndex ??
      null,

    flowMonthLabel:
      item.flowMonthLabel ??
      null,

    dateRangeLabel:
      item.dateRangeLabel ??
      null,

    startSolarTerm:
      item.startSolarTerm ??
      null,

    endSolarTerm:
      item.endSolarTerm ??
      null,

    ganZhi:
      item.ganZhi ??
      null,

    stem:
      item.stem ??
      null,

    branch:
      item.branch ??
      null,

    stemTenGod:
      item.stemTenGod ??
      null,

    branchMainTenGod:
      item.branchTenGod ??
      null,

    currentLuck:
      compactLuckReference(
        item.currentLuckItem,
      ),

    currentYear:
      compactYearReference(
        item.yearItem,
      ),

    relationToNatal:
      compactRelations(
        item.relationToNatal,
      ),

    relationToLuck:
      compactRelations(
        item.relationToLuck,
      ),

    relationToYear:
      compactRelations(
        item.relationToYear,
      ),

    mechanicalStructureFacts:
      compactMechanicalStructureFacts(
        item.transitStructure,
      ),
  });
}

function compactMonthFactsList(
  reports = [],
) {
  return (
    Array.isArray(
      reports,
    )
      ? reports
      : []
  )
    .map(
      compactMonthHardFacts,
    )
    .filter(Boolean);
}

function compactRequestedYearFacts(
  reports = [],
) {
  return (
    Array.isArray(
      reports,
    )
      ? reports
      : []
  ).map(
    (item) =>
      deepClean({
        year:
          item?.year ??
          null,

        luck:
          compactLuckHardFacts(
            item?.luckImageReport,
          ),

        yearFacts:
          compactYearHardFacts(
            item?.yearImageReport,
          ),
      }),
  );
}

function compactLuckReference(
  item,
) {
  if (
    !item ||
    typeof item !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    index:
      item.index ??
      null,

    ageRange:
      item.ageRange ??
      null,

    yearRange:
      item.yearRange ??
      null,

    ganZhi:
      item.ganZhi ??
      null,

    stem:
      item.stem ??
      null,

    branch:
      item.branch ??
      null,

    stemTenGod:
      item.tenGod ??
      item.stemTenGod ??
      null,

    branchMainTenGod:
      item.branchTenGod ??
      item.branchMainTenGod ??
      null,

    isCurrent:
      Boolean(
        item.isCurrent,
      ),
  });
}

function compactYearReference(
  item,
) {
  if (
    !item ||
    typeof item !==
      "object"
  ) {
    return null;
  }

  return deepClean({
    year:
      item.year ??
      null,

    ganZhi:
      item.ganZhi ??
      null,

    stem:
      item.stem ??
      null,

    branch:
      item.branch ??
      null,

    stemTenGod:
      item.stemTenGod ??
      null,

    branchMainTenGod:
      item.branchTenGod ??
      null,
  });
}

function compactRelations(
  relations,
) {
  return (
    Array.isArray(
      relations,
    )
      ? relations
      : []
  ).map(
    (relation) =>
      deepClean({
        type:
          relation?.type ??
          relation?.label ??
          null,

        currentBranch:
          relation?.currentBranch ??
          relation?.monthBranch ??
          relation?.yearBranch ??
          relation?.luckBranch ??
          null,

        targetBranch:
          relation?.targetBranch ??
          relation?.natalBranch ??
          null,

        natalPillar:
          relation?.natalPillar ??
          null,

        natalBranch:
          relation?.natalBranch ??
          null,

        luckBranch:
          relation?.luckBranch ??
          null,

        yearBranch:
          relation?.yearBranch ??
          null,

        monthBranch:
          relation?.monthBranch ??
          null,
      }),
  );
}

function compactMechanicalStructureFacts(
  structure,
) {
  const facts =
    Array.isArray(
      structure?.facts,
    )
      ? structure.facts
      : [];

  return facts
    .filter(
      (fact) =>
        [
          "direct",
          "combination",
        ].includes(
          String(
            fact?.category ??
            "",
          ),
        ),
    )
    .map(
      (fact) =>
        deepClean({
          id:
            fact?.id ??
            null,

          category:
            fact?.category ??
            null,

          type:
            fact?.type ??
            null,

          label:
            fact?.label ??
            null,

          source:
            fact?.source ??
            null,

          status:
            fact?.status ??
            null,

          participants:
            Array.isArray(
              fact?.participants,
            )
              ? fact.participants
              : [],

          branches:
            extractParticipantBranches(
              fact?.participants,
            ),

          meta:
            compactMechanicalMeta(
              fact?.meta,
            ),
        }),
    );
}

function compactMechanicalMeta(
  meta,
) {
  if (
    !meta ||
    typeof meta !==
      "object"
  ) {
    return null;
  }

  const allowedKeys =
    [
      "controller",
      "controlled",
      "direction",
      "targetElement",
      "transformationStatus",
      "element",
      "subtype",
      "formationStatus",
      "conditionType",
    ];

  return deepClean(
    Object.fromEntries(
      allowedKeys
        .filter(
          (key) =>
            meta[key] !==
            undefined,
        )
        .map(
          (key) => [
            key,
            meta[key],
          ],
        ),
    ),
  );
}


const NATAL_PILLAR_KEYS = [
  "year",
  "month",
  "day",
  "hour",
];

const STEM_ELEMENTS = {
  甲: "木",
  乙: "木",
  丙: "火",
  丁: "火",
  戊: "土",
  己: "土",
  庚: "金",
  辛: "金",
  壬: "水",
  癸: "水",
};

const GENERATING_ELEMENT = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const CONTROLLING_ELEMENT = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

const STEM_COMBINATIONS = [
  ["甲", "己", "土"],
  ["乙", "庚", "金"],
  ["丙", "辛", "水"],
  ["丁", "壬", "木"],
  ["戊", "癸", "火"],
];

const BRANCH_PAIR_RELATIONS = [
  ["冲", ["子", "午"]],
  ["冲", ["丑", "未"]],
  ["冲", ["寅", "申"]],
  ["冲", ["卯", "酉"]],
  ["冲", ["辰", "戌"]],
  ["冲", ["巳", "亥"]],
  ["六合", ["子", "丑"]],
  ["六合", ["寅", "亥"]],
  ["六合", ["卯", "戌"]],
  ["六合", ["辰", "酉"]],
  ["六合", ["巳", "申"]],
  ["六合", ["午", "未"]],
  ["害", ["子", "未"]],
  ["害", ["丑", "午"]],
  ["害", ["寅", "巳"]],
  ["害", ["卯", "辰"]],
  ["害", ["申", "亥"]],
  ["害", ["酉", "戌"]],
  ["破", ["子", "酉"]],
  ["破", ["卯", "午"]],
  ["破", ["辰", "丑"]],
  ["破", ["戌", "未"]],
  ["破", ["寅", "亥"]],
  ["破", ["巳", "申"]],
  ["刑", ["寅", "巳"]],
  ["刑", ["巳", "申"]],
  ["刑", ["申", "寅"]],
  ["刑", ["丑", "戌"]],
  ["刑", ["戌", "未"]],
  ["刑", ["未", "丑"]],
  ["刑", ["子", "卯"]],
  ["刑", ["卯", "子"]],
];

const SELF_PUNISHMENT_BRANCHES =
  new Set([
    "辰",
    "午",
    "酉",
    "亥",
  ]);

const HALF_HARMONY_PAIRS = [
  ["申", "子", "水", "生地半合"],
  ["子", "辰", "水", "墓地半合"],
  ["亥", "卯", "木", "生地半合"],
  ["卯", "未", "木", "墓地半合"],
  ["寅", "午", "火", "生地半合"],
  ["午", "戌", "火", "墓地半合"],
  ["巳", "酉", "金", "生地半合"],
  ["酉", "丑", "金", "墓地半合"],
];

const ARCH_HARMONY_PAIRS = [
  ["申", "辰", "水"],
  ["亥", "未", "木"],
  ["寅", "戌", "火"],
  ["巳", "丑", "金"],
];

const TRIPLE_HARMONY_GROUPS = [
  ["申", "子", "辰", "水"],
  ["亥", "卯", "未", "木"],
  ["寅", "午", "戌", "火"],
  ["巳", "酉", "丑", "金"],
];

const TRIPLE_MEETING_GROUPS = [
  ["寅", "卯", "辰", "木"],
  ["巳", "午", "未", "火"],
  ["申", "酉", "戌", "金"],
  ["亥", "子", "丑", "水"],
];

function compactYearSearchPlan({
  yearSearchPlan,
  requestedYears,
} = {}) {
  const years =
    normalizeYears(
      requestedYears,
    );

  return deepClean({
    mode:
      yearSearchPlan?.mode ??
      (
        years.length >
          0
          ? "explicit_or_default_scan"
          : "none"
      ),

    startYear:
      years[0] ??
      null,

    endYear:
      years.at(
        -1,
      ) ??
      null,

    count:
      years.length,

    reason:
      yearSearchPlan?.reason ??
      null,
  });
}

function buildNatalMechanicalRelations(
  pillars,
) {
  const rows =
    NATAL_PILLAR_KEYS
      .map(
        (key) => ({
          key,
          label:
            pillars?.[key]
              ?.label ??
            key,
          stem:
            pillars?.[key]
              ?.stem ??
            "",
          branch:
            pillars?.[key]
              ?.branch ??
            "",
        }),
      )
      .filter(
        (item) =>
          item.stem ||
          item.branch,
      );

  const facts = [];

  for (
    let leftIndex =
      0;
    leftIndex <
      rows.length;
    leftIndex +=
      1
  ) {
    for (
      let rightIndex =
        leftIndex +
        1;
      rightIndex <
        rows.length;
      rightIndex +=
        1
    ) {
      const left =
        rows[leftIndex];

      const right =
        rows[rightIndex];

      facts.push(
        ...buildStemPairFacts(
          left,
          right,
        ),
        ...buildBranchPairFacts(
          left,
          right,
        ),
      );
    }
  }

  facts.push(
    ...buildNatalCombinationConditions(
      rows,
    ),
  );

  return uniqueObjects(
    facts,
  );
}

function buildStemPairFacts(
  left,
  right,
) {
  if (
    !left.stem ||
    !right.stem
  ) {
    return [];
  }

  const facts = [];

  if (
    left.stem ===
    right.stem
  ) {
    facts.push({
      layer:
        "natal",
      type:
        "stem_repeat",
      relation:
        "天干同现",
      stems: [
        left.stem,
        right.stem,
      ],
      participants: [
        left.key,
        right.key,
      ],
      status:
        "direct",
    });
  }

  const combination =
    STEM_COMBINATIONS.find(
      (
        [
          first,
          second,
        ],
      ) =>
        samePair(
          [
            first,
            second,
          ],
          [
            left.stem,
            right.stem,
          ],
        ),
    );

  if (
    combination
  ) {
    facts.push({
      layer:
        "natal",
      type:
        "stem_combination",
      relation:
        "天干五合",
      stems: [
        left.stem,
        right.stem,
      ],
      participants: [
        left.key,
        right.key,
      ],
      status:
        "condition_only",
      targetElement:
        combination[2],
      transformationStatus:
        "unresolved",
    });
  }

  const leftElement =
    STEM_ELEMENTS[
      left.stem
    ];

  const rightElement =
    STEM_ELEMENTS[
      right.stem
    ];

  if (
    leftElement &&
    rightElement
  ) {
    if (
      GENERATING_ELEMENT[
        leftElement
      ] ===
      rightElement
    ) {
      facts.push({
        layer:
          "natal",
        type:
          "stem_generation",
        relation:
          "天干相生",
        controller:
          left.stem,
        recipient:
          right.stem,
        stems: [
          left.stem,
          right.stem,
        ],
        participants: [
          left.key,
          right.key,
        ],
        status:
          "direct",
      });
    } else if (
      GENERATING_ELEMENT[
        rightElement
      ] ===
      leftElement
    ) {
      facts.push({
        layer:
          "natal",
        type:
          "stem_generation",
        relation:
          "天干相生",
        controller:
          right.stem,
        recipient:
          left.stem,
        stems: [
          left.stem,
          right.stem,
        ],
        participants: [
          left.key,
          right.key,
        ],
        status:
          "direct",
      });
    }

    if (
      CONTROLLING_ELEMENT[
        leftElement
      ] ===
      rightElement
    ) {
      facts.push({
        layer:
          "natal",
        type:
          "stem_control",
        relation:
          "天干相克",
        controller:
          left.stem,
        controlled:
          right.stem,
        stems: [
          left.stem,
          right.stem,
        ],
        participants: [
          left.key,
          right.key,
        ],
        status:
          "direct",
      });
    } else if (
      CONTROLLING_ELEMENT[
        rightElement
      ] ===
      leftElement
    ) {
      facts.push({
        layer:
          "natal",
        type:
          "stem_control",
        relation:
          "天干相克",
        controller:
          right.stem,
        controlled:
          left.stem,
        stems: [
          left.stem,
          right.stem,
        ],
        participants: [
          left.key,
          right.key,
        ],
        status:
          "direct",
      });
    }
  }

  return facts;
}

function buildBranchPairFacts(
  left,
  right,
) {
  if (
    !left.branch ||
    !right.branch
  ) {
    return [];
  }

  const facts = [];

  if (
    left.branch ===
    right.branch
  ) {
    facts.push({
      layer:
        "natal",
      type:
        "branch_repeat",
      relation:
        "地支同现",
      branches: [
        left.branch,
        right.branch,
      ],
      participants: [
        left.key,
        right.key,
      ],
      status:
        "direct",
    });

    if (
      SELF_PUNISHMENT_BRANCHES
        .has(
          left.branch,
        )
    ) {
      facts.push({
        layer:
          "natal",
        type:
          "self_punishment",
        relation:
          "自刑",
        branches: [
          left.branch,
          right.branch,
        ],
        participants: [
          left.key,
          right.key,
        ],
        status:
          "direct",
      });
    }
  }

  BRANCH_PAIR_RELATIONS
    .filter(
      (
        [
          ,
          pair,
        ],
      ) =>
        samePair(
          pair,
          [
            left.branch,
            right.branch,
          ],
        ),
    )
    .forEach(
      (
        [
          relation,
        ],
      ) => {
        facts.push({
          layer:
            "natal",
          type:
            `branch_${relation}`,
          relation,
          branches: [
            left.branch,
            right.branch,
          ],
          participants: [
            left.key,
            right.key,
          ],
          status:
            "direct",
        });
      },
    );

  return facts;
}

function buildNatalCombinationConditions(
  rows,
) {
  const branchSet =
    new Set(
      rows
        .map(
          (item) =>
            item.branch,
        )
        .filter(Boolean),
    );

  const facts = [];

  TRIPLE_HARMONY_GROUPS
    .forEach(
      (
        [
          first,
          second,
          third,
          element,
        ],
      ) => {
        const members = [
          first,
          second,
          third,
        ];

        const present =
          members.filter(
            (branch) =>
              branchSet.has(
                branch,
              ),
          );

        if (
          present.length ===
          3
        ) {
          facts.push({
            layer:
              "natal",
            type:
              "triple_harmony",
            relation:
              "三合局条件",
            branches:
              members,
            element,
            status:
              "condition_only",
            formationStatus:
              "unresolved",
          });
        } else if (
          present.length ===
          2
        ) {
          const half =
            HALF_HARMONY_PAIRS
              .find(
                (item) =>
                  samePair(
                    item.slice(
                      0,
                      2,
                    ),
                    present,
                  ),
              );

          const arch =
            ARCH_HARMONY_PAIRS
              .find(
                (item) =>
                  samePair(
                    item.slice(
                      0,
                      2,
                    ),
                    present,
                  ),
              );

          if (
            half
          ) {
            facts.push({
              layer:
                "natal",
              type:
                "half_harmony",
              relation:
                "半合条件",
              branches:
                present,
              element:
                half[2],
              subtype:
                half[3],
              status:
                "condition_only",
              formationStatus:
                "unresolved",
            });
          } else if (
            arch
          ) {
            facts.push({
              layer:
                "natal",
              type:
                "arch_harmony",
              relation:
                "拱合条件",
              branches:
                present,
              element:
                arch[2],
              status:
                "condition_only",
              formationStatus:
                "unresolved",
            });
          }
        }
      },
    );

  TRIPLE_MEETING_GROUPS
    .forEach(
      (
        [
          first,
          second,
          third,
          element,
        ],
      ) => {
        const members = [
          first,
          second,
          third,
        ];

        if (
          members.every(
            (branch) =>
              branchSet.has(
                branch,
              ),
          )
        ) {
          facts.push({
            layer:
              "natal",
            type:
              "triple_meeting",
            relation:
              "三会局条件",
            branches:
              members,
            element,
            status:
              "condition_only",
            formationStatus:
              "unresolved",
          });
        }
      },
    );

  return facts;
}

function extractParticipantBranches(
  participants,
) {
  const branches =
    new Set();

  (
    Array.isArray(
      participants,
    )
      ? participants
      : []
  ).forEach(
    (participant) => {
      const matched =
        String(
          participant ??
          "",
        ).match(
          /[子丑寅卯辰巳午未申酉戌亥]/g,
        );

      if (
        matched?.length
      ) {
        branches.add(
          matched.at(
            -1,
          ),
        );
      }
    },
  );

  return [
    ...branches,
  ];
}

function samePair(
  left,
  right,
) {
  return (
    [
      ...left,
    ].sort()
      .join(
        "",
      ) ===
    [
      ...right,
    ].sort()
      .join(
        "",
      )
  );
}

function uniqueObjects(
  items,
) {
  const seen =
    new Set();

  return items.filter(
    (item) => {
      const key =
        JSON.stringify(
          item,
        );

      if (
        seen.has(
          key,
        )
      ) {
        return false;
      }

      seen.add(
        key,
      );

      return true;
    },
  );
}

function normalizeChatIntent(
  value,
) {
  const normalized =
    String(
      value ??
      "",
    ).trim();

  return VALID_CHAT_INTENTS.has(
    normalized,
  )
    ? normalized
    : "free";
}

function normalizeYears(
  items,
) {
  return [
    ...new Set(
      (
        Array.isArray(
          items,
        )
          ? items
          : []
      )
        .map(Number)
        .filter(
          (year) =>
            Number.isFinite(
              year,
            ) &&
            year >=
              1900 &&
            year <=
              2100,
        ),
    ),
  ].sort(
    (
      left,
      right,
    ) =>
      left -
      right,
  );
}

function deepClean(
  value,
) {
  if (
    Array.isArray(
      value,
    )
  ) {
    return value
      .map(
        deepClean,
      )
      .filter(
        (item) =>
          item !==
            undefined &&
          item !==
            null,
      );
  }

  if (
    value &&
    typeof value ===
      "object"
  ) {
    return Object.fromEntries(
      Object.entries(
        value,
      )
        .filter(
          (
            [
              ,
              child,
            ],
          ) =>
            child !==
              undefined &&
            child !==
              null,
        )
        .map(
          (
            [
              key,
              child,
            ],
          ) => [
            key,
            deepClean(
              child,
            ),
          ],
        ),
    );
  }

  return value;
}
