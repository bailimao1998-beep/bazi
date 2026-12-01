import { createAppState } from "../appState.js";
import { createAiActions } from "../aiActions.js";
import { createChatActions } from "../chatActions.js";
import { buildBaziWorkspace, rebuildBaziWorkspaceTransit } from "../../application/baziWorkspace.js";
import { enableOpenAccess } from "../../services/activation/licenseState.js";

export function createProductSession({ input, locations, history, onChange = () => {} } = {}) {
  enableOpenAccess();
  const store = createAppState({ ...input, preInterpretNatalAi: false });
  store.state = buildBaziWorkspace({ input: store.currentInput, locations });
  store.currentInput = store.state.input;
  store.chatState.messages = (history?.messages || []).slice(-8).map(({ question, answer }) => ({ question, answer }));
  const busy = () => [store.natalAiState, store.luckAiState, store.yearAiState, store.chatState].some(s => s.loading);
  const actions = createAiActions({ store, renderBaseOnly: onChange });
  const chat = createChatActions({ store, renderBaseOnly: onChange, renderChatOnly: onChange, renderChatStream: () => onChange({ streaming: true }) });
  const reportStates = new Map();
  restoreReports(history?.reports || []);

  function context(scope) {
    if (scope === "natal") return "natal";
    if (scope === "year") return `year:${store.currentInput.targetYear}:${store.currentInput.selectedMonth}`;
    const luck = store.state.luckImageReport.luckItems.find(i => i.isCurrent);
    return `luck:${luck?.index || 0}:${luck?.ganZhi || "起运前"}`;
  }

  function restoreReports(reports) {
    for (const scope of ["natal", "luck", "year"]) {
      const key = `${scope}:${context(scope)}`;
      if (reportStates.has(key)) {
        store[`${scope}AiState`] = reportStates.get(key);
        continue;
      }
      const report = [...reports].reverse().find(r => r.scope === scope && r.context === context(scope));
      store[`${scope}AiState`] = report ? { loading: false, error: "", text: report.text || "", structured: report.structured || null, warnings: report.warnings || [] } : { loading: false, error: "", text: "" };
    }
  }

  return {
    store, busy, context,
    selectYear(year, month, reports = []) {
      if (busy()) throw new Error("请等待当前生成完成后再切换年份。");
      if (!Number.isInteger(Number(year)) || Number(year) < 1900 || Number(year) > 2299) throw new Error("请输入 1900—2299 年的年份。");
      // 只保留报告状态，不缓存体积较大的命盘工作区；尚未落盘的正文也可切回继续阅读。
      for (const scope of ["natal", "luck", "year"]) reportStates.set(`${scope}:${context(scope)}`, store[`${scope}AiState`]);
      store.state = rebuildBaziWorkspaceTransit({ workspace: store.state, input: { ...store.currentInput, targetYear: Number(year), selectedMonth: month ?? store.currentInput.selectedMonth } });
      store.currentInput = store.state.input;
      store.yearAiGenerationId += 1;
      restoreReports(reports);
      onChange();
    },
    async generate(scope) {
      if (busy()) throw new Error("当前还有内容正在生成，请稍候。");
      const fn = { natal: actions.generateNatalAiNarrative, luck: actions.generateLuckAiNarrative, year: actions.generateYearAiNarrative }[scope];
      if (!fn) throw new Error("不支持的报告类型。");
      await fn();
      return store[`${scope}AiState`];
    },
    async ask(question) {
      if (busy()) throw new Error("当前还有内容正在生成，请稍候。");
      await chat.askAiQuestion(question);
      return store.chatState;
    },
    clearChat() {
      if (busy()) throw new Error("请等待当前生成完成。");
      store.chatState = { question: "", loading: false, error: "", messages: [] };
      onChange();
    },
  };
}
