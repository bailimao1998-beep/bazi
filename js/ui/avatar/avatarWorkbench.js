/*
 * 头像工作台：独立于八字工作台的看头像模块（边永涛《微信头像铁口断》体系）。
 * 上传三通道（选择/拖拽/粘贴）→ canvas 颜色五行测量 → 本地分析（书库断语）
 * 或 AI 分析（识图AI配置了走视觉轨带图；否则 DeepSeek 文字轨吃本地测量）。
 */
import { analyzeAvatarPixels } from "../../domain/avatar/avatarColorAnalysis.js";
import { buildAvatarLocalReport } from "../../domain/avatar/buildAvatarLocalReport.js";
import { buildAvatarReadingReport } from "../../domain/avatar/buildAvatarReadingReport.js";
import { buildAvatarReviewReport } from "../../domain/avatar/buildAvatarReviewReport.js";
import { AVATAR_RULE_PACK } from "../../generated/avatarRuleBundle.js";
import { calculateBazi } from "../../domain/bazi/calculateBazi.js";
import { buildBaseBaziViewModel } from "../../domain/bazi/buildBaseBaziViewModel.js";
import { buildNatalFeatureVector } from "../../domain/natal/natalFeatureVector.js";
import { renderBirthForm } from "../shared/birthForm.js";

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
    userInput: { gender: "male", birthDate: "" },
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
        <label class="avatar-focus-year">
          <span>开始使用此头像的年份</span>
          <input id="avatarStartYear" type="number" min="1900" max="2100" value="${new Date().getFullYear()}" />
          <small>不知道就按今年起；系统会连续推看这张头像后的十二年应期</small>
        </label>
        <label class="avatar-birth-toggle">
          <input type="checkbox" id="avatarBirthKnown" />
          <span>知道出生日期（勾选后填写，可加深分析；不知道就不勾）</span>
        </label>
        <div id="avatarBirthWrap" hidden>
          <div id="avatarBirthForm"></div>
        </div>
        <div class="avatar-actions">
          <button type="button" class="avatar-btn avatar-btn-ai" id="avatarAiBtn">识图分析</button>
        </div>
        ${visionConfigured ? "" : `
        <details class="avatar-vision-settings" open>
          <summary>识图AI设置（首次使用：填入免费Key即可，配置后此区自动隐藏）</summary>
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
  const avatarStartYearInput = root.querySelector("#avatarStartYear");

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
  renderBirthForm(root.querySelector("#avatarBirthForm"), {
    initialValue: { birthDate: "1990-01-01" },
    hideName: true,
    submitOnInit: true,
    locationCatalog,
    onSubmit: (payload) => {
      state.userInput = payload;
    },
  });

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

  /* 出生日期勾选框：勾上=知道生日显示表单，取消=不填不参与 */
  const birthKnown = root.querySelector("#avatarBirthKnown");
  const birthWrap = root.querySelector("#avatarBirthWrap");
  birthKnown?.addEventListener("change", () => {
    if (birthWrap) birthWrap.hidden = !birthKnown.checked;
  });

  /* 命像合参：勾了生日就地排盘取日主强弱（全本地，失败静默降级为纯头像分析） */
  function computeBaziRef() {
    if (birthKnown?.checked !== true || !state.userInput.birthDate) return null;
    try {
      const chart = calculateBazi({ ...state.userInput, name: "头像分析", gender: state.gender });
      const viewModel = buildBaseBaziViewModel(chart);
      const fv = buildNatalFeatureVector({ chart, baseBaziViewModel: viewModel });
      return {
        dayStem: fv.dayMaster?.stem ?? "",
        dayElement: fv.dayMaster?.element ?? "",
        strengthLevel: fv.dayMaster?.strengthLevel ?? "",
        luckCycles: chart.luckCycles?.cycles ?? [],
      };
    } catch {
      return null;
    }
  }

  function collectContext() {
    const birthOpen = birthKnown?.checked === true;
    return {
      gender: state.gender === "female" ? "female" : "male",
      ownPhoto: state.ownPhoto,
      /* 出生信息可选：不勾=不知道生日，不进分析 */
      birthDate: birthOpen ? (state.userInput.birthDate ?? "") : "",
      bazi: birthOpen ? computeBaziRef() : null,
      currentYear: new Date().getFullYear(),
      avatarStartYear: Number.isFinite(Number(avatarStartYearInput?.value))
        ? Number(avatarStartYearInput.value)
        : new Date().getFullYear(),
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
            <summary>查看依据（${bucket.items.length}条·引书页码）</summary>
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

  /* 直播初判：只解读已经命中的书库物象，不把颜色统计扩写成六亲/流年结论。 */
  function renderRuleReviewReport({ observations = [], matches = [], verifiedDomainMatches = [] } = {}) {
    const matchEvidenceById = Object.fromEntries(
      matches.map((match) => [match.id, match.evidence ?? ""]),
    );
    const report = buildAvatarReviewReport({
      observations,
      colorAnalysis: state.colorAnalysis,
      confirmedRuleIds: [...state.selectedObjects],
      matchEvidenceById,
      objectMatches: matches,
      gender: state.gender,
      ownPhoto: state.ownPhoto,
      verifiedDomainRuleIds: verifiedDomainMatches.map((match) => match.id),
      domainEvidenceById: Object.fromEntries(verifiedDomainMatches.map((match) => [match.id, match.evidence ?? ""])),
    });
    const reading = buildAvatarReadingReport({
      ...collectContext(),
      recognizedObjects: matches,
      verifiedDomainRuleIds: verifiedDomainMatches.map((match) => match.id),
    });
    const cycleGuaOrder = ["巽", "离", "坤", "震", "中宫", "兑", "艮", "坎", "乾"];
    const yearsByPalace = Object.groupBy
      ? Object.groupBy(reading.years, ({ palace }) => palace)
      : reading.years.reduce((groups, item) => {
        (groups[item.palace] ??= []).push(item);
        return groups;
      }, {});
    resultPanel.hidden = false;
    resultTitle.textContent = "头像解读结果";
    resultBody.innerHTML = `
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">主断</h3>
        <p class="avatar-verdict-prose">${escapeHtml(reading.overall.verdict)}</p>
        <p class="avatar-note">依据：${escapeHtml(reading.overall.basis)}</p>
      </div>
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">识图依据</h3>
        <p class="avatar-verdict-prose">${escapeHtml(report.facts.length ? report.facts.join("、") : "未返回足够清晰的画面事实")}</p>
        <p class="avatar-note">${escapeHtml(report.visualSummary)}</p>
      </div>
      ${reading.domains.length ? `<div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">人生断事</h3>
        ${reading.domains.map((item) => `<article class="avatar-review-card">
          <h4>${escapeHtml(item.title)}</h4>
          <p><strong>主断：</strong>${escapeHtml(item.verdict)}</p>
          ${item.details.length ? `<p><strong>连断：</strong>${escapeHtml(item.details.map((detail) => detail.verdict).join("；"))}</p>` : ""}
          <p><strong>依据：</strong>${escapeHtml(item.basis)}</p>
          <p><strong>成立条件：</strong>${escapeHtml(item.condition)}</p>
        </article>`).join("")}
      </div>` : ""}
      ${reading.palaceReadings.length ? `<div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">九宫断事</h3>
        ${reading.palaceReadings.map((card) => `
          <article class="avatar-review-card">
            <h4>${escapeHtml(card.title)}</h4>
            <p><strong>主断：</strong>${escapeHtml(card.verdict)}</p>
            <p><strong>依据：</strong>${escapeHtml(card.basis)}</p>
            <p><strong>成立条件：</strong>${escapeHtml(card.condition)}</p>
          </article>`).join("")}
      </div>` : ""}
      ${reading.years.length ? `<div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">十二年应期落宫图</h3>
        <p class="avatar-note">以${escapeHtml(String(reading.years[0].year))}年开始使用此头像为起点。年份按地支回落头像九宫：例如丙午年落离宫（图片上方中间），不是单纯按年份排成时间轴。</p>
        <div class="avatar-zone-grid avatar-year-cycle-grid">
          ${cycleGuaOrder.map((gua) => {
            const years = yearsByPalace[gua] ?? [];
            const position = years[0]?.position ?? "对应位置";
            return `<div class="avatar-zone-cell"><span class="avatar-zone-label">${escapeHtml(gua)}<i>${escapeHtml(position)}</i></span><span class="avatar-zone-element">${years.length ? years.map((item) => `${item.year}${item.ganZhi}`).join("<br>") : "—"}</span></div>`;
          }).join("")}
        </div>
        ${reading.years.map((item) => `<article class="avatar-review-card">
          <h4>${escapeHtml(item.title)}</h4>
          <p><strong>主断：</strong>${escapeHtml(item.verdict)}</p>
          <p><strong>依据：</strong>${escapeHtml(item.basis)}</p>
          <p><strong>成立条件：</strong>${escapeHtml(item.condition)}</p>
        </article>`).join("")}
      </div>` : ""}
      <div class="avatar-verdict-group">
        <h3 class="avatar-verdict-group-title">命中物象</h3>
        ${reading.objectReadings.length ? reading.objectReadings.map((card) => `
          <article class="avatar-review-card">
            <h4>${escapeHtml(card.title)}</h4>
            <p><strong>主断：</strong>${escapeHtml(card.verdict)}</p>
            <p><strong>画面依据：</strong>${escapeHtml(card.basis)}</p>
            ${card.zone ? `<p><strong>落宫：</strong>${escapeHtml(card.zone)}宫</p>` : ""}
            <p><strong>成立条件：</strong>${escapeHtml(card.condition)}</p>
          </article>`).join("") : `<p class="avatar-note">未命中可用于解读的书库物象。</p>`}
      </div>
    `;
  }

  /* AI识图分析：AI只认物→自动勾选→本地书库引擎出断语 */
  aiBtn.addEventListener("click", async () => {
    if (!requireImage() || state.busy) return;
    if (!ai?.recognizeObjects || !ai?.hasVisionSettings?.()) {
      resultPanel.hidden = false;
      resultTitle.textContent = "识图AI未配置";
      resultBody.innerHTML = `<p class="avatar-note">请在下方"识图AI设置"填入Key（默认智谱免费识图，注册即得）。</p>`;
      return;
    }
    state.busy = true;
    aiBtn.disabled = true;
    resultPanel.hidden = false;
    resultTitle.textContent = "AI 识图中…";
    resultBody.innerHTML = `<p class="avatar-note">正在识别图中物体，请稍候。</p>`;
    try {
      const { ruleIds, observations = [], matches = [] } = await ai.recognizeObjects({ imageDataUrl: state.imageDataUrl });
      for (const id of ruleIds) state.selectedObjects.add(id);
      const draft = buildAvatarReviewReport({
        observations,
        colorAnalysis: state.colorAnalysis,
        confirmedRuleIds: [...state.selectedObjects],
        gender: state.gender,
        ownPhoto: state.ownPhoto,
      });
      resultTitle.textContent = "核对书库条件…";
      resultBody.innerHTML = `<p class="avatar-note">正在核对姿态、位置和形状条件，只保留画面中完整成立的断事。</p>`;
      let verifiedDomainMatches = [];
      try {
        const verified = await ai.verifyInterpretationRules?.({
          imageDataUrl: state.imageDataUrl,
          candidates: draft.domainCandidates,
        });
        verifiedDomainMatches = verified?.matches ?? [];
      } catch {
        /* 第二轮核验失败时宁可不扩展领域断事，也不把候选当结论。 */
      }
      renderRuleReviewReport({ observations, matches, verifiedDomainMatches });
    } catch (error) {
      resultTitle.textContent = "AI 识图失败";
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
