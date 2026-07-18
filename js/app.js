import { createAppController } from "./app/appController.js";
import { defaultInput } from "./app/appState.js";
import { ensureActivated } from "./app/activation.js";
import { renderAdminCodePanel } from "./ui/shared/adminCodePanel.js";
import { parseActivationRequestCode } from "./services/activation/requestCode.js";
import { loadMasterRules } from "./services/activation/masterContent.js";
import { loadSharedAiKey } from "./services/activation/sharedApiKey.js";
import { initAvatarWorkbench, initWorkspaceSwitcher } from "./ui/avatar/avatarWorkbench.js";
import { loadLocationCatalog } from "./services/location/locationCatalogClient.js";
import { createAvatarAiHandlers } from "./app/avatarActions.js";
import { loadRuntimeVisionSettings } from "./services/ai/client/visionClient.js";

const roots = {
  birthForm: document.querySelector("#birthForm"),
  chartSummary: document.querySelector("#chartSummary"),
  baseBaziPanel: document.querySelector("#baseBaziPanel"),
  natalImagePanel: document.querySelector("#natalImagePanel"),
  natalAiNarrative: document.querySelector("#natalAiNarrative"),
  fortuneTransitPanel: document.querySelector("#fortuneTransitPanel"),
  luckStageAnalysis: document.querySelector("#luckStageAnalysis"),
  yearStageAnalysis: document.querySelector("#yearStageAnalysis"),
  monthStageAnalysis: document.querySelector("#monthStageAnalysis"),
  floatingAssist: document.querySelector("#floatingAssist"),
  aiChatPanel: document.querySelector("#aiChatPanel"),
  aiChatToggle: document.querySelector("#aiChatToggle"),
  aiChatDrawer: document.querySelector("#aiChatDrawer"),
  aiChatClose: document.querySelector("#aiChatClose"),
  status: document.querySelector("#status"),
};

const app = createAppController({
  roots,
  initialInput: defaultInput,
});

// 内测激活门：邀请码校验通过后才初始化应用。
ensureActivated().then(async () => {
  // master 档预热受限规则缓存，供固定面板同步读取（非 master 返回空）。
  loadMasterRules();
  // 预热共享AI Key（激活码带 sk 授权才解得出），保证首次AI调用即可用。
  await loadSharedAiKey();
  // 开发机可从被忽略的本地配置预置视觉模型 Key；用户在界面保存的 Key 仍优先。
  await loadRuntimeVisionSettings();
  app.init();
  // 头像工作台（独立模块）＋ 八字/头像切换
  initAvatarWorkbench({
    root: document.querySelector("#avatarWorkbench"),
    locationCatalog: await loadLocationCatalog(),
    ai: createAvatarAiHandlers(),
  });
  initWorkspaceSwitcher({
    switcherRoot: document.querySelector("#workspaceSwitcher"),
    baziSections: [...document.querySelectorAll("[data-workspace='bazi']")],
    avatarSection: document.querySelector("#avatarWorkbench"),
  });
  // 签发版专属：随包携带密钥时预加载会暴露 baziAdmin，渲染签发面板。
  renderAdminCodePanel({ parseRequestCode: parseActivationRequestCode });
});
