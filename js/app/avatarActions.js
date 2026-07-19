/*
 * 头像工作台的AI动作（app层）：AI只当眼睛——一次调用抽取结构化画面事实，
 * 物象命中、领域核验、断语分析一律由本地引擎完成（matchAvatarFacts + 书库）。
 * 旧"清单认物/二轮核验"接口保留导出以兼容既有测试，但新管线不再使用。
 */
import {
  buildAvatarFactsPrompt,
  parseAvatarFacts,
  summarizeAvatarFacts,
} from "../services/ai/avatar/buildAvatarFactsPrompt.js";
import {
  AVATAR_AUTO_RECOGNITION_RULES,
  AVATAR_OBJECT_RULES,
  buildAvatarRecognitionPrompt,
  buildAvatarRuleVerificationPrompt,
  parseRecognitionMatches,
  parseRecognitionObservations,
  parseVerifiedRuleMatches,
} from "../services/ai/avatar/buildAvatarRecognitionPrompt.js";
import {
  generateWithVision,
  readVisionSettings,
  saveVisionSettings,
  hasVisionSettings,
} from "../services/ai/client/visionClient.js";

export function createAvatarAiHandlers() {
  const objectRules = AVATAR_OBJECT_RULES;
  const autoRecognitionRules = AVATAR_AUTO_RECOGNITION_RULES;
  return {
    readVisionSettings,
    saveVisionSettings,
    hasVisionSettings: () => hasVisionSettings(),

    /* 新管线：一次识图 → 结构化画面事实（AI不接触书库） */
    async extractFacts({ imageDataUrl = "" } = {}) {
      const prompt = buildAvatarFactsPrompt();
      const result = await generateWithVision({ prompt, imageDataUrl });
      const facts = parseAvatarFacts(result.text);
      if (!facts) throw new Error("识图返回无法解析为画面事实，请重试");
      return { facts, observations: summarizeAvatarFacts(facts), model: result.model };
    },

    /* 旧管线（兼容保留）：识图认物：返回 {ruleIds, labels} */
    async recognizeObjects({ imageDataUrl = "" } = {}) {
      const prompt = buildAvatarRecognitionPrompt(autoRecognitionRules);
      const result = await generateWithVision({ prompt, imageDataUrl });
      const observations = parseRecognitionObservations(result.text);
      const matches = parseRecognitionMatches(result.text, autoRecognitionRules);
      const ruleIds = matches.map((entry) => entry.id);
      const labels = ruleIds.map(
        (id) => objectRules.find((rule) => rule.id === id)?.object ?? id,
      );
      return { ruleIds, labels, observations, matches, model: result.model };
    },

    async verifyInterpretationRules({ imageDataUrl = "", candidates = [] } = {}) {
      if (!candidates.length) return { matches: [] };
      const prompt = buildAvatarRuleVerificationPrompt(candidates);
      const result = await generateWithVision({ prompt, imageDataUrl });
      return { matches: parseVerifiedRuleMatches(result.text, candidates), model: result.model };
    },
  };
}
