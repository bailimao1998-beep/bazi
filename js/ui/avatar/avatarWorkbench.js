/*
 * 头像工作台：独立于八字工作台的看头像模块（边永涛《微信头像铁口断》体系）。
 * 管线：上传三通道（选择/拖拽/粘贴）→ canvas 颜色五行测量 →
 * 识图AI一次抽取结构化画面事实 → 本地词库匹配物象 + 本地核验领域条件 →
 * 本地书库引擎出断语与人物画像卡。AI 全程不接触书库、不出断语。
 */
import { analyzeAvatarPixels } from "../../domain/avatar/avatarColorAnalysis.js";
import { buildAvatarLocalReport } from "../../domain/avatar/buildAvatarLocalReport.js";
import { buildAvatarProfileCard } from "../../domain/avatar/buildAvatarProfileCard.js";
import { buildAvatarReadingReport } from "../../domain/avatar/buildAvatarReadingReport.js";
import { buildAvatarReviewReport } from "../../domain/avatar/buildAvatarReviewReport.js";
import { analyzeAvatarFacts } from "../../domain/avatar/matchAvatarFacts.js";
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";

const MAX_EDGE = 640;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export function initAvatarWorkbench({ root, locationCatalog = { cities: [] }, ai = null } = {}) {
  if (!root) return null;

  const objectRules = AVATAR_RULE_PACK.objects.rules;

  const state = {
    imageDataUrl: "",
    colorAnalysis: null,
    gender: "male",
    ownPhoto: false,
    selectedObjects: new Set(),
    busy: false,
  };

  const visionConfigured = ai?.hasVisionSettings?.() === true;
  root.innerHTML = `
    <div class="avatar-workbench-grid">
      <section class="panel avatar-upload-panel">
        <h2>头像上传</h2>
        <div class="avatar-drop-zone" id="avatarDropZone" tabindex="0">
          <div class="avatar-drop-hint" id="avatarDropHint">
            <strong>点击选择图片</strong>
            <span>或将图片拖到此处 · 或直接 Ctrl+V 粘贴截图</span>
          </div>
          <img id="avatarPreview" class="avatar-preview" alt="" hidden />
        </div>
        <input type="file" id="avatarFileInput" accept="image/*" hidden />
        <div class="avatar-upload-meta" id="avatarUploadMeta"></div>
      </section>

      <section class="panel avatar-user-panel">
        <div class="avatar-own-photo">
          <span class="birth-control-label">头像类型</span>
          <div class="calendar-tabs" role="radiogroup" aria-label="头像类型">
            <label class="is-active" data-own="no"><input type="radio" name="avatarOwnPhoto" value="no" checked /> <span>图画/图片</span></label>
            <label data-own="yes"><input type="radio" name="avatarOwnPhoto" value="yes" /> <span>本人照片</span></label>
          </div>
        </div>
        <div class="avatar-own-photo avatar-gender-field">
          <span class="birth-control-label">性别</span>
          <div class="calendar-tabs" role="radiogroup" aria-label="性别">
            <label class="is-active" data-g="male"><input type="radio" name="avatarGender" value="male" checked /> <span>男</span></label>
            <label data-g="female"><input type="radio" name="avatarGender" value="female" /> <span>女</span></label>
          </div>
        </div>
        <div class="avatar-actions">
          <button type="button" class="avatar-btn avatar-btn-ai" id="avatarAiBtn">头像分析</button>
        </div>
        ${visionConfigured ? "" : `
        <details class="avatar-vision-settings" open>
          <summary>头像识别设置（首次使用：填入服务 Key 即可，配置后此区自动隐藏）</summary>
          <label><span>端点</span><input id="visionEndpoint" placeholder="https://…/chat/completions（OpenAI兼容）" /></label>
          <label><span>模型</span><input id="visionModel" placeholder="glm-4.6v-flash（免费）/ qwen-vl-plus 等" /></label>
          <label><span>Key</span><input id="visionKey" type="password" placeholder="到 bigmodel.cn 免费注册获取，粘贴到这里" /></label>
          <button type="button" id="visionSave">保存识图配置</button>
          <span id="visionStatus"></span>
        </details>`}
      </section>
    </div>

    <section class="panel avatar-result-panel" id="avatarResultPanel" hidden>
      <h2 id="avatarResultTitle">分析结果</h2>
      <div id="avatarResultBody"></div>
    </section>
  `;

  const dropZone = root.querySelector("#avatarDropZone");
  const fileInput = root.querySelector("#avatarFileInput");
  const preview = root.querySelector("#avatarPreview");
  const dropHint = root.querySelector("#avatarDropHint");
  const uploadMeta = root.querySelector("#avatarUploadMeta");
  const resultPanel = root.querySelector("#avatarResultPanel");
  const resultTitle = root.querySelector("#avatarResultTitle");
  const resultBody = root.querySelector("#avatarResultBody");
  const aiBtn = root.querySelector("#avatarAiBtn");

  /* ---------- 图片载入（三通道共用） ---------- */
  function acceptImageFile(file) {
    if (!file || !/^image\//.test(file.type)) return;
    const reader = new FileReader();
    reader.onload = () => loadImage(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  }

  function loadImage(dataUrl) {
    if (!dataUrl) return;
    const img = new Image();
    img.onload = () => {
      state.selectedObjects.clear();
      const scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);
      state.colorAnalysis = analyzeAvatarPixels(imageData);
      state.imageDataUrl = canvas.toDataURL("image/jpeg", 0.85);
      preview.src = state.imageDataUrl;
      preview.hidden = false;
      dropHint.hidden = true;
      dropZone.classList.add("is-filled");
      uploadMeta.textContent = state.colorAnalysis
        ? `已读取 ${img.width}×${img.height} · 主色：${state.colorAnalysis.dominantColors.map((c) => c.colorName).join("、")} · ${state.colorAnalysis.yinYang === "阳" ? "明亮（阳）" : "暗淡（阴）"}`
        : "图片读取失败，请换一张";
    };
    img.src = dataUrl;
  }

  dropZone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => acceptImageFile(fileInput.files?.[0]));
  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragover");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("is-dragover"));
  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragover");
    acceptImageFile(event.dataTransfer?.files?.[0]);
  });
  /* 粘贴：工作台可见时全局接收（别人发来截图直接 Ctrl+V） */
  document.addEventListener("paste", (event) => {
    if (root.closest("[hidden]") || root.hidden) return;
    const item = [...(event.clipboardData?.items ?? [])].find((entry) => /^image\//.test(entry.type));
    if (item) acceptImageFile(item.getAsFile());
  });

  /* ---------- 表单与选项 ---------- */
  root.querySelectorAll("input[name='avatarOwnPhoto']").forEach((control) => {
    control.addEventListener("change", (event) => {
      state.ownPhoto = event.currentTarget.value === "yes";
      root.querySelectorAll(".avatar-own-photo label[data-own]").forEach((label) => {
        label.classList.toggle("is-active", label.dataset.own === (state.ownPhoto ? "yes" : "no"));
      });
    });
  });

  /* 性别独立于出生信息（定太极点必须；出生信息可不填） */
  root.querySelectorAll("input[name='avatarGender']").forEach((control) => {
    control.addEventListener("change", (event) => {
      state.gender = event.currentTarget.value === "female" ? "female" : "male";
      root.querySelectorAll(".avatar-gender-field label[data-g]").forEach((label) => {
        label.classList.toggle("is-active", label.dataset.g === state.gender);
      });
    });
  });

  /* ---------- 识图AI设置（仅未配置时渲染，配置后自动隐藏） ---------- */
  const visionSaveBtn = root.querySelector("#visionSave");
  if (visionSaveBtn) {
    const visionInputs = {
      endpoint: root.querySelector("#visionEndpoint"),
      model: root.querySelector("#visionModel"),
      apiKey: root.querySelector("#visionKey"),
    };
    const visionStatus = root.querySelector("#visionStatus");
    const existingVision = ai?.readVisionSettings?.() ?? { endpoint: "", model: "", apiKey: "" };
    visionInputs.endpoint.value = existingVision.endpoint;
    visionInputs.model.value = existingVision.model;
    visionInputs.apiKey.value = existingVision.apiKey;
    visionStatus.textContent = "端点/模型已预填（智谱免费识图），只差Key";
    visionSaveBtn.addEventListener("click", () => {
      ai?.saveVisionSettings?.({
        endpoint: visionInputs.endpoint.value,
        model: visionInputs.model.value,
        apiKey: visionInputs.apiKey.value,
      });
      if (ai?.hasVisionSettings?.()) {
        root.querySelector(".avatar-vision-settings")?.remove();
      } else {
        visionStatus.textContent = "还差Key未填";
      }
    });
  }

  /* ---------- 分析动作 ---------- */
  function requireImage() {
    if (!state.colorAnalysis) {
      resultPanel.hidden = false;
      resultTitle.textContent = "请先上传头像";
      resultBody.innerHTML = `<p class="avatar-note">点击、拖拽或粘贴一张头像图片后再分析。</p>`;
      return false;
    }
    return true;
  }

  function collectContext() {
    return {
      gender: state.gender === "female" ? "female" : "male",
      ownPhoto: state.ownPhoto,
      currentYear: new Date().getFullYear(),
      includeYearTiming: true,
      colorAnalysis: state.colorAnalysis,
      selectedObjectIds: [...state.selectedObjects],
      objectTagLabels: [...state.selectedObjects].map(
        (id) => objectRules.find((rule) => rule.id === id)?.object ?? id,
      ),
    };
  }

  function renderLocalReport({ title = "本地分析（书库断语）", noteHtml = "" } = {}) {
    const context = collectContext();
    const report = buildAvatarLocalReport(context);
    const groups = [];
    let plainSummary = null;
    for (const verdict of report.verdicts) {
      /* 白话总讲抽出来置顶高亮，不埋在总断段尾 */
      if (String(verdict.text).startsWith("白话总讲")) {
        plainSummary = verdict;
        continue;
      }
      let bucket = groups.find((entry) => entry.name === verdict.group);
      if (!bucket) {
        bucket = { name: verdict.group, items: [] };
        groups.push(bucket);
      }
      bucket.items.push(verdict);
    }
    resultPanel.hidden = false;
    resultTitle.textContent = title;
    /* 每组合成一段白话（读文），逐条原文+书证折叠进"查看依据"（查据） */
    const composeParagraph = (items) =>
      items
        .map((entry) => String(entry.text).replace(/（候选）$/, "").replace(/。$/, ""))
        .join("。") + "。";
    resultBody.innerHTML = `
      ${noteHtml}
      ${plainSummary ? `<p class="avatar-plain-summary">${escapeHtml(plainSummary.text.replace(/^白话总讲[:：]/, ""))}</p>` : ""}
      ${groups
        .map(
          (bucket) => `
        <div class="avatar-verdict-group">
          <h3 class="avatar-verdict-group-title">${escapeHtml(bucket.name)}</h3>
          <p class="avatar-verdict-prose">${escapeHtml(composeParagraph(bucket.items))}</p>
          <details class="avatar-verdict-evidence">
            <summary>查看依据（${bucket.items.length}条）</summary>
            <ul class="avatar-verdict-list">
              ${bucket.items
                .map((entry) => `<li><span class="avatar-verdict-text">${escapeHtml(entry.text)}</span>${entry.basis ? `<span class="avatar-verdict-basis">${escapeHtml(entry.basis)}</span>` : ""}</li>`)
                .join("")}
            </ul>
          </details>
        </div>`,
        )
        .join("")}
      <div class="avatar-zone-grid">
        ${report.zones
          .map((zone) => `<div class="avatar-zone-cell"><span class="avatar-zone-label">${escapeHtml(zone.gua)}<i>${escapeHtml(zone.label)}</i></span><span class="avatar-zone-element el-${escapeHtml(zone.dominantElement)}">${escapeHtml(zone.dominantElement)}</span></div>`)
          .join("")}
      </div>
      <p class="avatar-note">${escapeHtml(report.zoneNote)} 书库：物体断语 ${report.meta.objectRuleCount} 条 · 领域断语 ${report.meta.domainRuleCount} 条（${escapeHtml(report.meta.book)}）。</p>
    `;
  }

  function renderProfileCard(card) {
    if (!card) return "";
    return `
      <div class="avatar-profile-card">
        <h3 class="avatar-verdict-group-title">人物画像速览</h3>
        ${card.headline ? `<p class="avatar-plain-summary">${escapeHtml(card.headline)}</p>` : ""}
        <div class="avatar-profile-sections">
          ${card.sections.map((section) => `
            <article class="avatar-review-card avatar-profile-section">
              <h4>${escapeHtml(section.title)}</h4>
              <p>${escapeHtml(section.text)}</p>
              ${section.evidence ? `<p class="avatar-profile-evidence">依据：${escapeHtml(section.evidence)}</p>` : ""}
            </article>`).join("")}
        </div>
        ${card.hook ? `<p class="avatar-profile-hook">${escapeHtml(card.hook)}</p>` : ""}
        <p class="avatar-note">${escapeHtml(card.note ?? "")}</p>
      </div>`;
  }

  /*
   * 三层结果页（与书的断法层次一一对应）：
   * 第一层 颜色与明暗直断（不认物，每图必出）：性格气质→六领域星色强弱→九宫人事
   * 第二层 画面内容加断（识图事实触发）：画面事实→物象吉凶→书条铁口命中
   * 第三层 时间轴：十二年应期回测
   */
  function renderRuleReviewReport({ observations = [], matches = [], verifiedDomainMatches = [], facts = null, palaceHazards = {} } = {}) {
    const report = buildAvatarReviewReport({
      observations,
      colorAnalysis: state.colorAnalysis,
      confirmedRuleIds: [...state.selectedObjects],
      matchEvidenceById: Object.fromEntries(matches.map((match) => [match.id, match.evidence ?? ""])),
      objectMatches: matches,
      gender: state.gender,
      ownPhoto: state.ownPhoto,
    });
    const reading = buildAvatarReadingReport({
      ...collectContext(),
      recognizedObjects: matches,
      verifiedDomainRuleIds: verifiedDomainMatches.map((match) => match.id),
      verifiedDomainMatches,
    });
    const profileCard = buildAvatarProfileCard({
      reading,
      colorAnalysis: state.colorAnalysis,
      facts,
      gender: state.gender,
      ownPhoto: state.ownPhoto,
    });
    /* 分层原始断语仅在“查看依据”中展示：单独取本地引擎结果，不进 reading 契约。 */
    const localReport = buildAvatarLocalReport({
      ...collectContext(),
      verifiedDomainRuleIds: verifiedDomainMatches.map((match) => match.id),
    });
    const composeProse = (items) =>
      items.map((entry) => String(entry.text).replace(/（候选）$/, "").replace(/。$/, "")).join("。") + "。";

    /* 第一层：六领域颜色直断（星色旺弱＋宫位生克，不含书条命中） */
    const domainLabels = Object.fromEntries(
      Object.entries(AVATAR_RULE_PACK.domains.domains ?? {}).map(([key, domain]) => [key, domain.label]),
    );
    /* 每领域＝星色断＋白话主断（eventSummary），一条不落 */
    const eventByTitle = new Map((localReport.eventSummary ?? []).map((item) => [item.title, item]));
    const DOMAIN_EVENT_TITLES = {
      marriage_love: ["感情·关系"],
      wealth: ["财运·收入"],
      career: ["事业·工作"],
      children: ["子女·下属·产出"],
      parents_health: ["父母·家庭", "健康·状态"],
      property: ["房产·证件·学习"],
    };
    const layerOneDomains = (reading.domains ?? []).map(({ key, title }) => {
      const lines = (localReport.verdicts ?? []).filter(
        (entry) => entry.group === domainLabels[key] && !/^书p/.test(entry.basis ?? ""),
      );
      const plainEvents = (DOMAIN_EVENT_TITLES[key] ?? [])
        .map((eventTitle) => eventByTitle.get(eventTitle))
        .filter(Boolean);
      return { title, lines, plainEvents };
    }).filter((entry) => entry.lines.length || entry.plainEvents.length);
    const palaceAlerts = (localReport.verdicts ?? []).filter((entry) => entry.group === "九宫警讯");

    /* 第二层：书条铁口命中（本地键＋视觉条件全部成立的领域规则），附画面证据 */
    const domainRuleById = new Map(Object.values(AVATAR_RULE_PACK.domains.domains ?? {})
      .flatMap((domain) => (domain.rules ?? []).map((rule) => [rule.id, rule])));
    const evidenceByRuleText = new Map(verifiedDomainMatches
      .map((match) => [String(domainRuleById.get(match.id)?.text ?? ""), match.evidence ?? ""])
      .filter(([text]) => text));
    const domainLabelSet = new Set(Object.values(domainLabels));
    const bookHits = (localReport.verdicts ?? []).filter(
      (entry) => domainLabelSet.has(entry.group) && /^书p/.test(entry.basis ?? ""),
    );

    const cycleGuaOrder = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"];
    const positionByGua = Object.fromEntries(
      reading.palaceReadings.map((item) => [item.gua, item.title.split(" · ")[1] ?? "对应位置"]),
    );
    const yearsByPalace = Object.groupBy
      ? Object.groupBy(reading.years, ({ palace }) => palace)
      : reading.years.reduce((groups, item) => {
        (groups[item.palace] ??= []).push(item);
        return groups;
      }, {});
    const readingByGua = new Map(reading.palaceReadings.map((item) => [item.gua, item]));
    const zoneByGua = new Map((localReport.zones ?? []).map((item) => [item.gua, item]));
    const elementColorLabels = { 金: "白（金）", 木: "绿（木）", 水: "黑蓝（水）", 火: "红紫（火）", 土: "黄（土）" };
    const taiji = reading.facts?.taiji ?? localReport.taiji ?? {};
    const taijiElementLabel = elementColorLabels[taiji.element] ?? `${taiji.element ?? ""}五行`;
    const taijiIdentity = state.ownPhoto
      ? "本人照片"
      : state.gender === "female" ? "女用图画/图片" : "男用图画/图片";

    /*
     * 九宫不该只是九张孤立卡片。图中央固定为太极点（头像本人），外围八宫
     * 通过方位连回中心；卡片正文仍保留在图下，关系图只负责先让人看懂
     * “这一个位置与本人之间看的是哪类人、哪件事”。
     */
    const relationLineSvg = `
      <svg class="avatar-relation-lines" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <line x1="150" y1="150" x2="50" y2="50" /><line x1="150" y1="150" x2="150" y2="50" /><line x1="150" y1="150" x2="250" y2="50" />
        <line x1="150" y1="150" x2="50" y2="150" /><line x1="150" y1="150" x2="250" y2="150" />
        <line x1="150" y1="150" x2="50" y2="250" /><line x1="150" y1="150" x2="150" y2="250" /><line x1="150" y1="150" x2="250" y2="250" />
      </svg>`;
    const relationTheme = (card) => String(card?.representation ?? "")
      .replace(/^.*?(?:主要看|主要是看)/, "")
      .replace(/[。；].*$/, "")
      .replace(/以及/g, "、")
      .trim() || "本宫对应的人和事";
    const centralTaijiNode = (variant = "palace") => `
      <article class="avatar-taiji-node avatar-taiji-node-${variant}">
        <span class="avatar-taiji-kicker">太极点</span>
        <span class="avatar-taiji-image-frame">
          ${state.imageDataUrl ? `<img src="${escapeHtml(state.imageDataUrl)}" alt="本次解读的头像" />` : `<span>头像</span>`}
        </span>
        <strong>${variant === "year" ? "当前头像 · 太极点" : `太极：${escapeHtml(`${taiji.elementStem ?? ""}${taiji.element ?? ""}`) || "待定"}`}</strong>
        <small>${variant === "year"
          ? "外圈年份按图片方位回看"
          : `${escapeHtml(taijiIdentity)} · 以${escapeHtml(taijiElementLabel)}为“我”`}</small>
      </article>`;
    const conciseColorVerdict = (card) => {
      if (!card || !["pressure", "support"].includes(card.state)) return "";
      const clauses = String(card.ruleVerdict ?? "")
        .split(/[；。]/)
        .map((item) => item.trim())
        .filter(Boolean);
      const direct = clauses.at(-1) ?? "";
      return direct
        .replace(/^这里受克时[，、]?/, "当前受克，")
        .replace(/^本宫受克时[，、]?/, "当前受克，")
        .replace(/^这里色气/, "当前色气")
        .replace(/^本宫色气/, "当前色气");
    };
    const palaceRelationNode = (gua) => {
      const card = readingByGua.get(gua);
      const zone = zoneByGua.get(gua);
      const colorInfo = card?.colorInfo ?? {};
      const palaceInfo = card?.palaceInfo ?? {};
      const element = colorInfo.element ?? zone?.dominantElement ?? "";
      const colorLabel = elementColorLabels[element] ?? `${element}色`;
      const share = Number(colorInfo.share ?? zone?.dominantShare ?? 0);
      const colorSummary = element
        ? `色：${colorLabel} ${Math.round(share * 100)}%`
        : "色：未取得稳定主色";
      const taijiRelation = colorInfo.taijiRelation ?? {};
      const relationShort = {
        "相生：色生宫": "色生宫",
        "相克：色克宫": "色克宫",
        "相生：宫生色（泄）": "宫生色（泄）",
        "相克：宫克色": "宫克色",
        同气: "同气",
      }[colorInfo.relationType] ?? "待核";
      const colorRelation = {
        "相生：色生宫": `${element}生${palaceInfo.element} · 色生宫`,
        "相克：色克宫": `${element}克${palaceInfo.element} · 色克宫`,
        "相生：宫生色（泄）": `${palaceInfo.element}生${element} · 宫生色（泄）`,
        "相克：宫克色": `${palaceInfo.element}克${element} · 宫克色`,
        同气: `${element}与${palaceInfo.element} · 同气`,
      }[colorInfo.relationType] ?? relationShort;
      const colorVerdict = conciseColorVerdict(card);
      const conclusions = colorInfo.independentReading === false ? [] : [
        { label: "本宫断", text: card?.verdict ?? "待结合本宫颜色与物象复核" },
        ...(colorVerdict ? [{ label: "补断", text: colorVerdict }] : []),
      ].filter((item) => item.text);
      const verdict = conclusions.length
        ? `<div class="avatar-relation-conclusions">${conclusions.map((item) => `<span class="avatar-relation-conclusion"><b>${escapeHtml(item.label)}：</b>${escapeHtml(item.text)}</span>`).join("")}</div>`
        : "";
      return `<article class="avatar-relation-node avatar-relation-node-${gua} ${element ? `has-color-${escapeHtml(element)}` : ""} ${colorInfo.independentReading === false ? "is-monochrome" : ""} ${card?.state ? `is-${escapeHtml(card.state)}` : ""}">
        <span class="avatar-relation-gua">${escapeHtml(gua)}<i>图中${escapeHtml(card?.title?.split(" · ")[1] ?? zone?.label ?? "对应方位")} · ${escapeHtml(palaceInfo.direction || "八卦方位待核")}</i></span>
        <span class="avatar-relation-theme"><b>看什么：</b>${escapeHtml(relationTheme(card))}</span>
        <span class="avatar-palace-property"><b>属性：</b>${escapeHtml(palaceInfo.wuxing || "待核")}</span>
        <span class="avatar-color-readout">
          <i class="avatar-color-swatch el-bg-${escapeHtml(element)}"></i>
          <b>主${escapeHtml(colorSummary)}</b>
          <small>色宫：${escapeHtml(colorRelation)}${colorInfo.brightnessLabel ? ` · ${escapeHtml(colorInfo.brightnessLabel)}` : ""}</small>
          <small>太极：${escapeHtml(taijiRelation.relation ?? "待核")}${taijiRelation.tenGod ? ` · ${escapeHtml(taijiRelation.tenGod)}` : ""}</small>
        </span>
        ${verdict}
      </article>`;
    };
    const yearRelationNode = (gua) => {
      const card = readingByGua.get(gua);
      const years = yearsByPalace[gua] ?? [];
      const position = years[0]?.position ?? card?.title?.split(" · ")[1] ?? "对应方位";
      return `<article class="avatar-relation-node avatar-year-relation-node avatar-relation-node-${gua}">
        <span class="avatar-relation-gua">${escapeHtml(position)}<i>${escapeHtml(relationTheme(card))}</i></span>
        <span class="avatar-year-list">${years.length ? years.map((item) => `<b>${escapeHtml(`${item.year}${item.ganZhi}`)}</b>`).join("") : "—"}</span>
        <span class="avatar-relation-state">回看此方位</span>
      </article>`;
    };
    const relationDiagram = (variant) => `
      <div class="avatar-relation-diagram avatar-relation-diagram-${variant} ${variant === "palace" && localReport.monochrome ? "is-monochrome" : ""}">
        ${relationLineSvg}
        ${cycleGuaOrder.map((gua) => gua === "中宫"
          ? centralTaijiNode(variant)
          : variant === "year" ? yearRelationNode(gua) : palaceRelationNode(gua)).join("")}
      </div>`;

    resultPanel.hidden = false;
    resultTitle.textContent = "头像解读结果";
    resultBody.innerHTML = `
      ${renderProfileCard(profileCard)}

      <div class="avatar-layer-banner">第一层 · 颜色与明暗直断<span>不认物体，光凭五色占比、明暗与九宫落色，每张图必出</span></div>
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">六大领域星色强弱</h3>
        ${layerOneDomains.length ? `<div class="avatar-card-grid">` + layerOneDomains.map((domain) => `
          <article class="avatar-review-card">
            <h4>${escapeHtml(domain.title)}</h4>
            ${domain.lines.length ? `<p>${escapeHtml(composeProse(domain.lines))}</p>` : ""}
            ${domain.plainEvents.map((event) => `<p><strong>白话：</strong>${escapeHtml(`${event.title.includes("健康") ? "健康——" : ""}${event.verdict}`)}</p>`).join("")}
            <details class="avatar-verdict-evidence">
              <summary>断法依据（${domain.lines.length + domain.plainEvents.length}条）</summary>
              <ul class="avatar-verdict-list">
                ${domain.lines.map((entry) => `<li><span class="avatar-verdict-text">${escapeHtml(entry.text)}</span><span class="avatar-verdict-basis">${escapeHtml(entry.basis)}</span></li>`).join("")}
                ${domain.plainEvents.map((event) => `<li><span class="avatar-verdict-text">${escapeHtml(event.verdict)}</span><span class="avatar-verdict-basis">${escapeHtml(event.basis ?? "")}</span></li>`).join("")}
              </ul>
            </details>
          </article>`).join("") + `</div>` : `<p class="avatar-note">颜色测量不足，未能形成领域直断。</p>`}
      </div>
      ${reading.palaceReadings.length ? `<div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">九宫八卦：每一格代表什么，这张图又显示了什么（头像本人在中间）</h3>
        <div class="avatar-jiugong-guide" aria-label="九宫颜色读法">
          <span><b>① 太极</b>先定“我”</span>
          <span><b>② 方位</b>再定看谁、看什么事</span>
          <span><b>③ 颜色</b>最后看五行生克</span>
        </div>
        <p class="avatar-relation-note">${escapeHtml(taijiIdentity)}取${escapeHtml(`${taiji.elementStem ?? ""}${taiji.element ?? ""}`)}为“我”。色生宫=主色生本宫；色克宫=主色克本宫；宫生色=本宫外泄；宫克色=本宫制色；同气=同五行。黄=土、红紫=火、白=金、绿/青=木、黑/蓝=水。</p>
        ${localReport.monochrome && palaceAlerts.length ? `<div class="avatar-monochrome-summary"><strong>单色统宫总断</strong><p>${escapeHtml(composeProse(palaceAlerts))}</p></div>` : ""}
        ${relationDiagram("palace")}
        ${!localReport.monochrome && palaceAlerts.length ? `<p class="avatar-verdict-prose">${escapeHtml(composeProse(palaceAlerts))}</p>` : ""}
      </div>` : ""}

      <div class="avatar-layer-banner">第二层 · 画面内容加断<span>识图事实触发：物象吉凶与书条铁口，全部附画面证据</span></div>
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">图片上明显体现的信息</h3>
        <p class="avatar-verdict-prose">${escapeHtml(report.facts.length ? report.facts.join("、") : "未返回足够清晰的画面事实")}</p>
        <p class="avatar-note">${escapeHtml(report.visualSummary)}</p>
      </div>
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">图片里的特殊东西命中了什么规则（${reading.objectReadings.length}条）</h3>
        ${reading.objectReadings.length ? `<div class="avatar-card-grid">` + reading.objectReadings.map((card) => `
          <article class="avatar-review-card">
            <h4>${card.polarity === "凶" ? `<span class="avatar-polarity avatar-polarity-bad">凶</span>` : card.polarity === "吉" ? `<span class="avatar-polarity avatar-polarity-good">吉</span>` : `<span class="avatar-polarity">象</span>`}${escapeHtml(card.ruleName)}</h4>
            <p><strong>图片里看到：</strong>${escapeHtml(card.pictureInfo)}</p>
            <p><strong>代表什么：</strong>${escapeHtml(card.meaning)}</p>
            ${card.zone ? `<p><strong>图片位置：</strong>${escapeHtml(positionByGua[card.zone] ?? "对应位置")}</p>` : ""}
          </article>`).join("") + `</div>` : `<p class="avatar-note">未识别到可与物象规则对应的清晰细节；换更清晰或元素更多的图可多出断。</p>`}
      </div>
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">规则命中（${bookHits.length}条）</h3>
        ${bookHits.length ? [...new Set(bookHits.map((entry) => entry.group))].map((group) => {
          const items = bookHits.filter((entry) => entry.group === group);
          return `
          <details class="avatar-verdict-evidence" ${items.some((entry) => evidenceByRuleText.get(entry.text)) ? "open" : ""}>
            <summary>${escapeHtml(group)}（${items.length}条）</summary>
            <ul class="avatar-verdict-list">
              ${items.map((entry) => `<li><span class="avatar-verdict-text">${escapeHtml(entry.text)}</span><span class="avatar-verdict-basis">${escapeHtml(entry.basis)}${evidenceByRuleText.get(entry.text) ? ` · 画面证据：${escapeHtml(evidenceByRuleText.get(entry.text))}` : ""}</span></li>`).join("")}
            </ul>
          </details>`;
        }).join("") : `<p class="avatar-note">本图未有画面条件完整成立的铁口书条（宁缺勿滥，不硬凑）。</p>`}
      </div>

      <div class="avatar-layer-banner">第三层 · 十二年年份取象<span>以今年为参照的年份主题；未提供出生信息或头像启用年份时，不对应具体年龄经历</span></div>
      ${reading.years.length ? `<div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">十二年年份主题</h3>
        <p class="avatar-note">从${escapeHtml(String(reading.years[0].year))}年往回看十二年。这里是头像九宫与流年的对应主题，不代表已经确认的个人经历。</p>
        <p class="avatar-relation-note">仍以这张头像为太极点：每个年份回到外圈对应方位，再看该方位所主的人事主题。</p>
        ${relationDiagram("year")}
        <div class="avatar-card-grid">
        ${reading.years.map((item) => `<article class="avatar-review-card">
          <h4>${escapeHtml(item.title)}</h4>
          <p><strong>这一年主题：</strong>${escapeHtml(item.verdict)}</p>
          <p><strong>对应图片位置：</strong>${escapeHtml(item.basis)}</p>
        </article>`).join("")}
        </div>
      </div>` : `<p class="avatar-note">未取得年份序列。</p>`}
    `;
  }

  /* 识图分析：AI一次抽取画面事实→本地词库匹配+本地核验→本地书库引擎出断语 */
  aiBtn.addEventListener("click", async () => {
    if (!requireImage() || state.busy) return;
    if (!ai?.extractFacts || !ai?.hasVisionSettings?.()) {
      resultPanel.hidden = false;
      resultTitle.textContent = "头像识别尚未配置";
      resultBody.innerHTML = `<p class="avatar-note">请在下方“头像识别设置”填入服务 Key 后再开始分析。</p>`;
      return;
    }
    state.busy = true;
    aiBtn.disabled = true;
    resultPanel.hidden = false;
    resultTitle.textContent = "头像分析中…";
    resultBody.innerHTML = `<p class="avatar-note">正在提取画面信息并匹配头像规则。</p>`;
    try {
      const { facts: rawFacts, observations = [] } = await ai.extractFacts({ imageDataUrl: state.imageDataUrl });
      resultTitle.textContent = "头像规则匹配中…";
      const { facts, corrections, matches, ruleIds, verifiedDomainMatches, palaceHazards } = analyzeAvatarFacts({
        facts: rawFacts,
        colorAnalysis: state.colorAnalysis,
        gender: state.gender,
        ownPhoto: state.ownPhoto,
        currentYear: new Date().getFullYear(),
      });
      for (const id of ruleIds) state.selectedObjects.add(id);
      renderRuleReviewReport({
        observations: [...observations, ...corrections],
        matches,
        verifiedDomainMatches,
        facts,
        palaceHazards,
      });
    } catch (error) {
      resultTitle.textContent = "头像分析未完成";
      resultBody.innerHTML = `<p class="avatar-note">${escapeHtml(error?.message ?? "请求失败")}；稍后重试即可（免费识图高峰偶有排队）。</p>`;
    } finally {
      state.busy = false;
      aiBtn.disabled = false;
    }
  });

  return { state };
}

/* 工作台切换：八字 ↔ 头像 */
export function initWorkspaceSwitcher({ switcherRoot, baziSections = [], avatarSection } = {}) {
  if (!switcherRoot || !avatarSection) return;
  switcherRoot.innerHTML = `
    <div class="workspace-switch" role="tablist" aria-label="工作台切换">
      <button type="button" class="workspace-tab is-active" data-workspace-target="bazi" role="tab">八字工作台</button>
      <button type="button" class="workspace-tab" data-workspace-target="avatar" role="tab">头像工作台</button>
    </div>
  `;
  switcherRoot.querySelectorAll(".workspace-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.workspaceTarget;
      switcherRoot.querySelectorAll(".workspace-tab").forEach((tab) => {
        tab.classList.toggle("is-active", tab === button);
      });
      const showAvatar = target === "avatar";
      avatarSection.hidden = !showAvatar;
      /* class 硬隔离：排盘渲染会重新 un-hide 八字各区，改用容器 class + CSS 压制 */
      document.querySelector("main.app")?.classList.toggle("workspace-avatar", showAvatar);
      baziSections.forEach((section) => {
        if (section) section.hidden = showAvatar;
      });
    });
  });
}
