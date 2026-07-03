import { createAppController } from "./app/appController.js";
import { defaultInput } from "./app/appState.js";
import { ensureActivated } from "./app/activation.js";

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
// ensureActivated().then(() => {
  app.init();
// });
