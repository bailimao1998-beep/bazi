/*
 * 头像"纯事实抽取"提示词与解析（识图AI只当眼睛，一次调用）：
 * AI 完全不接触书库清单与命理词汇，只按受控词表输出结构化画面事实 JSON；
 * 物象命中、领域条件核验、断语生成全部由本地引擎完成（见 matchAvatarFacts.js）。
 */

/* 机械九宫：画面位置词 → 卦名（书口径：上南下北、左东右西） */
export const POSITION_TO_GUA = {
  左上: "巽", 上中: "离", 右上: "坤",
  左中: "震", 中央: "中宫", 右中: "兑",
  左下: "艮", 下中: "坎", 右下: "乾",
};

export const FACT_POSITIONS = [...Object.keys(POSITION_TO_GUA), "跨区"];

/* 受控词表：AI 只允许从这些词里选；本地词库按同一词表匹配，保证两端对齐 */
export const FACT_VOCAB = {
  kind: ["真人照片", "卡通画", "动物", "风景", "物品", "文字标志", "LOGO", "其他"],
  compositionRelation: ["独处", "相伴", "对望", "望远", "背向", "前行", "静坐", "拥抱", "守护"],
  compositionFocus: ["人物居中", "双主体并列", "动物成对", "远景城市", "自然树叶", "天空月亮", "建筑主体"],
  time: ["白天", "夜晚", "不明"],
  quality: ["清晰", "模糊"],
  /* 书中“变态暗色 / 寒气重”是画面色态，不等于普通夜景或深色背景。 */
  sceneTone: ["普通夜色", "不纯暗色", "冷色阴寒", "暖色明朗", "中性", "不明"],
  color: ["红", "紫", "粉", "黄", "金黄", "棕", "绿", "青", "蓝", "黑", "白", "灰", "彩", "不明"],
  state: [
    "完整", "残缺", "破损", "裂开", "缺口", "豁口", "枯黄", "枯萎", "茂盛", "鲜艳",
    "明亮", "暗淡", "模糊", "倾斜", "倒置", "下垂", "分成两半", "成对", "交叉",
    "凌乱", "空置", "转动", "盛开", "被遮挡", "被围住", "躺倒", "闭眼",
  ],
  shape: ["尖锐", "圆形", "三角形", "十字形", "圈环形", "月牙形", "井字形", "剪刀形", "无明显形状"],
  point: ["上", "下", "左", "右", "左上", "右上", "左下", "右下", "无"],
  pose: [
    "站立", "坐姿", "蹲坐", "躺卧", "行走", "奔跑", "骑乘", "回头看",
    "双手合十", "双手交叉", "双手抱头", "双手握拳", "单手举起", "手托下巴",
    "手放背后", "手抓物", "手不可见", "两臂下垂", "张大嘴", "捂嘴",
    "抱小孩", "抱宠物", "背背包", "站在高处", "脚尖着地", "两腿分开", "两腿交叉",
  ],
  face: ["完整", "只露半脸", "被遮挡", "捂脸", "捂眼", "背影", "侧脸", "闭眼", "缺头部", "缺耳朵", "缺下巴", "局部暗影", "表情忧郁", "表情开朗"],
  hair: ["黑发", "白发", "金黄发", "彩色发", "长发", "短发", "卷发波浪", "辫子", "凌乱压头", "无头发信息"],
  wear: [
    "帽子", "黑帽", "墨镜", "普通眼镜", "蓝色眼镜", "红色镜片", "口罩", "项链",
    "粗大项链", "耳环", "围巾", "露肩", "衣服下垂", "军警制服标识", "手镯", "戒指", "颈部环扣挂件",
  ],
};

export function buildAvatarFactsPrompt() {
  return {
    system: [
      "你是图像事实记录器，只陈述画面中直接可见的客观事实，不做任何解释、评价、身份推测或吉凶判断。",
      "只输出一个JSON对象，不输出其他文字。字段：",
      `{"quality":"清晰|模糊","time":"${FACT_VOCAB.time.join("|")}","kind":"画面主体类型","scene":"一句话客观场景描述","sceneTone":"画面色态",` +
        `"composition":{"relation":["构图关系"],"focus":["构图主体"]},` +
        `"objects":[{"name":"物体名词","pos":"画面位置","color":"主色","state":["状态词"],"shape":"形状词","point":"指向","count":数量}],` +
        `"person":{"present":true或false,"count":人数,"gender":"男|女|不明","pose":["姿态词"],"face":["面部状态词"],"hair":["头发词"],"wear":["穿戴词"]}}`,
      `kind 只能取：${FACT_VOCAB.kind.join("、")}。`,
      `sceneTone 只能取：${FACT_VOCAB.sceneTone.join("、")}。普通清晰的蓝黑夜空填“普通夜色”；只有黑灰明显浑浊、脏暗、不像正常黑色时才填“不纯暗色”；只有冰雪、霜雾、冷灰蓝压迫感等画面直接可见时才填“冷色阴寒”。不能仅因夜晚、深蓝或亮度低就填后两项。`,
      `composition.relation 只能取：${FACT_VOCAB.compositionRelation.join("、")}；只写画面可见的主体关系或动作，例如两个人/两只动物并排看同一方向写“相伴、望远”，彼此面对写“对望”，单一主体写“独处”。composition.focus 只能取：${FACT_VOCAB.compositionFocus.join("、")}。`,
      `pos 只能取：${FACT_POSITIONS.join("、")}。判定方法：先把画面横竖各三等分成九格，再看物体中心点落在哪一格；只看中心点，不看物体延伸。特别注意左右边界：中心点在画面右侧三分之一内必须填"右上/右中/右下"，不要因物体靠近中线而填"上中/中央/下中"。跨多格且无明显重心时填"跨区"。`,
      `color 只能取：${FACT_VOCAB.color.join("、")}。state 只能取：${FACT_VOCAB.state.join("、")}（没有则给空数组）。`,
      `shape 只能取：${FACT_VOCAB.shape.join("、")}。point 表示物体明显的指向/延伸方向，只能取：${FACT_VOCAB.point.join("、")}；无明显指向填"无"。`,
      `pose 只能取：${FACT_VOCAB.pose.join("、")}。face 只能取：${FACT_VOCAB.face.join("、")}。hair 只能取：${FACT_VOCAB.hair.join("、")}。wear 只能取：${FACT_VOCAB.wear.join("、")}。`,
      "objects 记录画面中清晰可辨的物体（含动物、植物、建筑、器物、文字、符号），一般 2–10 个，按显眼程度排序；name 用最普通的中文名词（如：月牙、狗、台阶、玫瑰花、佛像、枪、镜子、白云）。",
      "纪律：宁缺勿滥。看不清、不能确认的不写；状态词只在明确可见时才给（例如只有真实的缺口才写\"缺口\"，普通阴影不算\"破损\"）。",
      "姿态必须严格：只有两只手掌明显相合才可写\"双手合十\"；单手不算。只有连续可见、由高到低的真实台阶/桥面，其 point 才可写\"下\"；树枝、褶皱、渐变不算。",
      "穿戴必须严格：露肩只表示肩部露出；卡通角色的披风、衣摆、服装设计线条不写\"衣服下垂\"。角色护甲、装饰徽章、制服风格不清楚时，不要写\"军警制服标识\"。",
      "植物状态必须严格：红、黄、橙色的秋叶、枫叶、正常飘落的叶子，都不写\"枯黄\"、\"枯萎\"或\"下垂\"；只有叶片明确干枯、褐变、卷曲失水时，才可写\"枯萎\"。",
      "不要把夜景、深色背景自动写成\"暗淡\"物体状态；time 如实填\"夜晚\"即可。",
      "完成记录后立刻输出JSON。",
    ].join("\n"),
    user:
      "请记录这张头像图片的客观画面事实。" +
      '示例：{"quality":"清晰","time":"夜晚","kind":"卡通画","scene":"夜空下两只动物坐在草地上","sceneTone":"普通夜色","composition":{"relation":["相伴","望远"],"focus":["动物成对","天空月亮"]},"objects":[{"name":"月牙","pos":"上中","color":"黄","state":["完整"],"shape":"月牙形","point":"无","count":1},{"name":"猫","pos":"中央","color":"灰","state":[],"shape":"无明显形状","point":"无","count":2}],"person":{"present":false,"count":0,"gender":"不明","pose":[],"face":[],"hair":[],"wear":[]}}',
  };
}

/* ---------- 解析与归一 ---------- */

function extractFirstJsonObject(text) {
  const source = String(text);
  const start = source.indexOf("{");
  if (start < 0) return "";
  let depth = 0;
  let quote = false;
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') quote = false;
      continue;
    }
    if (char === '"') quote = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }
  return "";
}

const sanitize = (value, max = 48) =>
  String(value ?? "").replaceAll(/[<>]/g, "").trim().slice(0, max);

function pickVocab(value, vocab, fallback = "") {
  const clean = sanitize(value, 16);
  return vocab.includes(clean) ? clean : fallback;
}

function pickVocabList(values, vocab, max = 8) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.map((item) => sanitize(item, 16)).filter((item) => vocab.includes(item)))].slice(0, max);
}

export function emptyAvatarFacts() {
  return {
    quality: "清晰",
    time: "不明",
    kind: "其他",
    scene: "",
    sceneTone: "不明",
    composition: { relation: [], focus: [] },
    objects: [],
    person: { present: false, count: 0, gender: "不明", pose: [], face: [], hair: [], wear: [] },
  };
}

/* AI 返回 → 归一化事实对象；解析失败返回 null（上层报"识图返回无法解析"） */
export function parseAvatarFacts(text = "") {
  const jsonText = extractFirstJsonObject(text);
  if (!jsonText) return null;
  let parsed = null;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;

  const facts = emptyAvatarFacts();
  facts.quality = pickVocab(parsed.quality, FACT_VOCAB.quality, "清晰");
  facts.time = pickVocab(parsed.time, FACT_VOCAB.time, "不明");
  facts.kind = pickVocab(parsed.kind, FACT_VOCAB.kind, "其他");
  facts.scene = sanitize(parsed.scene, 60);
  facts.sceneTone = pickVocab(parsed.sceneTone, FACT_VOCAB.sceneTone, "不明");
  const composition = parsed.composition ?? {};
  facts.composition = {
    relation: pickVocabList(composition.relation, FACT_VOCAB.compositionRelation, 5),
    focus: pickVocabList(composition.focus, FACT_VOCAB.compositionFocus, 5),
  };

  const rawObjects = Array.isArray(parsed.objects) ? parsed.objects : [];
  facts.objects = rawObjects.slice(0, 12).map((entry) => {
    const pos = pickVocab(entry?.pos, FACT_POSITIONS, "跨区");
    const count = Number(entry?.count);
    const name = sanitize(entry?.name, 24);
    const color = pickVocab(entry?.color, FACT_VOCAB.color, "不明");
    const leafLike = /枫|秋叶/.test(name) || (name.includes("叶") && color === "红");
    const rawState = pickVocabList(entry?.state, FACT_VOCAB.state);
    return {
      name,
      pos,
      zone: POSITION_TO_GUA[pos] ?? "",
      color,
      /* 秋叶/红枫是季节色，不是书中要求的枯败物；避免一眼秋景被误报败象。 */
      state: leafLike ? rawState.filter((item) => !["枯黄", "下垂"].includes(item)) : rawState,
      shape: pickVocab(entry?.shape, FACT_VOCAB.shape, "无明显形状"),
      point: pickVocab(entry?.point, FACT_VOCAB.point, "无"),
      count: Number.isInteger(count) && count > 0 && count < 100 ? count : 1,
    };
  }).filter((entry) => entry.name);

  const person = parsed.person ?? {};
  const personCount = Number(person.count);
  facts.person = {
    present: person.present === true,
    count: Number.isInteger(personCount) && personCount >= 0 && personCount < 100 ? personCount : (person.present === true ? 1 : 0),
    gender: pickVocab(person.gender, ["男", "女", "不明"], "不明"),
    pose: pickVocabList(person.pose, FACT_VOCAB.pose),
    face: pickVocabList(person.face, FACT_VOCAB.face),
    hair: pickVocabList(person.hair, FACT_VOCAB.hair),
    wear: pickVocabList(person.wear, FACT_VOCAB.wear)
      /* 二次元衣摆是造型，不当作现实衣物下垂之象。 */
      .filter((item) => !(facts.kind === "卡通画" && item === "衣服下垂")),
  };
  if (facts.person.present && facts.person.count === 0) facts.person.count = 1;
  return facts;
}

/* 画面事实 → 展示用短句（复用原 observations 展示位） */
export function summarizeAvatarFacts(facts) {
  if (!facts) return [];
  const items = [];
  if (facts.scene) items.push(facts.scene);
  if (["不纯暗色", "冷色阴寒"].includes(facts.sceneTone)) items.push(`画面色态：${facts.sceneTone}`);
  for (const relation of facts.composition?.relation ?? []) items.push(`构图：${relation}`);
  if (facts.kind && facts.kind !== "其他") items.push(`主体：${facts.kind}`);
  if (facts.time === "夜晚") items.push("夜晚画面");
  for (const object of facts.objects.slice(0, 6)) {
    const bits = [
      object.count > 1 ? `${object.count}个` : "",
      object.color !== "不明" ? object.color : "",
      object.name,
      object.pos !== "跨区" ? `（${object.pos}）` : "",
    ].join("");
    if (bits) items.push(bits);
  }
  if (facts.person.present) {
    const personBits = [
      facts.person.count > 1 ? `${facts.person.count}个人物` : "人物",
      ...facts.person.pose.slice(0, 2),
      ...facts.person.face.filter((item) => item !== "完整").slice(0, 2),
    ].filter(Boolean).join("、");
    items.push(personBits);
  }
  return [...new Set(items.map((item) => item.slice(0, 48)).filter(Boolean))].slice(0, 8);
}
