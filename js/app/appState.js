import { getCurrentTransitSelection, resolveTransitSelection } from "../domain/transit/currentTransitSelection.js";

export const defaultInput = {
  name: "测试用户",
  birthDate: "1949-10-01",
  birthTime: "00:00",
  birthProvince: "北京市",
  birthplace: "北京",
  gender: "male",
  ...getCurrentTransitSelection(),
  trueSolarTime: true,
  preInterpretNatalAi: false,
};

export function createEmptyAiState() {
  return {
    loading: false,
    text: "",
    error: "",
  };
}

export function createEmptyChatState() {
  return {
    question: "",
    loading: false,
    error: "",
    messages: [],
  };
}

export function createAppState(initialInput = {}) {
  return {
    currentInput: { ...defaultInput, ...initialInput, ...resolveTransitSelection(initialInput) },
    state: null,
    natalAiState: createEmptyAiState(),
    luckAiState: createEmptyAiState(),
    yearAiState: createEmptyAiState(),
    yearAiGenerationId: 0,
    monthAiState: createEmptyAiState(),
    chatState: createEmptyChatState(),
    aiChatOpen: false,
    locationCatalog: { cities: [] },
    masterSummaryDatabase: null,
  };
}

export function resetGeneratedStates(store) {
  store.natalAiState = createEmptyAiState();
  store.luckAiState = createEmptyAiState();
  store.yearAiState = createEmptyAiState();
  store.yearAiGenerationId += 1;
  store.monthAiState = createEmptyAiState();
  store.chatState = createEmptyChatState();
}
