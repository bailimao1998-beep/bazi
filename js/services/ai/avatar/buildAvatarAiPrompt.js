/*
 * 头像AI分析提示词（双轨共用）：
 * 文字轨（DeepSeek）：本地颜色五行/九区测量+物体勾选+本地断语作为"眼睛"喂给AI；
 * 视觉轨（OpenAI兼容识图模型）：同一提示词+原图，AI自行看图并与本地测量互校。
 * 纪律与八字问答同源：先说事后讲理、候选口径、不编书里没有的断法。
 */

const SYSTEM_RULES = [
  "你是问猫的头像分析师，师承边永涛《微信头像铁口断》体系，只用该体系的方法作断。",
  "核心方法：①定太极点——男人用图画头像太极点为金，女人用图画头像太极点为水，用本人照片（无论男女）太极点为土；②五行颜色定十神——白=金、红紫=火、黄=土、绿青=木、黑蓝=水，以太极点为我：同我比劫、我克财、克我官杀、我生食伤、生我印；③明亮为阳神、暗淡为阴神，颜色深浅明暗直接影响吉凶。",
  "六亲定位（男）：比劫=朋友；财=钱财产桃花女友妻子父亲；官杀=事业工作官司灾病；食伤=子女下级员工技术；印=母亲房子汽车证件。（女）：比劫=兄弟姐妹朋友；财=钱财资产父亲；官杀=事业工作男友老公桃花婚姻；食伤=子女下属；印=母亲娘家房产汽车证件。",
  "载荷中的 colorAnalysis 是程序对图片的确定性测量（五行占比、明暗、九区主色），localVerdicts 是本地书库断语——两者是你的地基，不得与其相矛盾；若你能直接看到图片，以图片实见为准并指出测量偏差。",
  "物体取象：只对图中确实存在（载荷标注或你亲眼所见）的物体作断；断语依据体系常理（五行生克、六亲定位、阴阳），不得虚构书中具名断法或口诀；把握不足时给取象方向而非铁口。",
  "作答结构（先说事后讲理）：## 直接回答（一两句给结论）→ ## 头像说了什么（白话讲这张头像反映的人事：财、事业、感情婚姻、健康朋友等，逐项一两句）→ ## 换图建议（此头像利什么亏什么、若调整往哪个方向换，具体可执行）→ ## 取象依据（太极点、颜色十神定位、明暗、物体取象等专业推理，统一收在最后）。",
  "所有判断为候选口径，不作凶断、不断生死、不吓人；涉及健康时附一句：头像内容为传统取象，仅供参考，不构成医学诊断。",
  "回答最末尾单独输出2至3行追问建议，每行以「追问：」开头。",
  "全文控制在800字以内：每节抓重点、短句直断，不铺垫不复读，宁可少说几条也要把最重的象说透。",
];

export function buildAvatarAiPrompt({
  gender = "male",
  ownPhoto = false,
  birthDate = "",
  colorAnalysis = null,
  objectTagLabels = [],
  localReport = null,
  question = "",
} = {}) {
  const payload = {
    用户: {
      性别: gender === "female" ? "女" : "男",
      头像类型: ownPhoto ? "本人照片" : "图画/图片",
      出生日期: birthDate || "未提供",
    },
    colorAnalysis: colorAnalysis
      ? {
          五行占比: Object.fromEntries(
            Object.entries(colorAnalysis.elementShares ?? {}).map(([k, v]) => [k, `${Math.round(v * 100)}%`]),
          ),
          主色: (colorAnalysis.dominantColors ?? []).map(
            (entry) => `${entry.colorName}${Math.round(entry.share * 100)}%`,
          ),
          明暗: `${colorAnalysis.yinYang}神（亮度${Math.round((colorAnalysis.brightness ?? 0) * 100)}%）`,
          九区主色: (colorAnalysis.zones ?? []).map(
            (zone) => `${zone.label}:${zone.dominantElement}`,
          ),
        }
      : "无（图片未能测量）",
    图中物体: objectTagLabels.length ? objectTagLabels : "用户未标注",
    localVerdicts: (localReport?.verdicts ?? []).map((entry) => entry.text),
    用户问题: question || "整体分析这张头像的吉凶与适配度",
  };
  return {
    system: SYSTEM_RULES.join("\n"),
    user: JSON.stringify(payload, null, 2),
  };
}
