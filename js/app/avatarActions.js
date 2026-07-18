/*
 * 头像工作台的AI动作（app层）：AI只当眼睛——识图认物→返回书库规则id，
 * 断语分析一律由本地引擎（buildAvatarLocalReport）完成。
 */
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

    /* 识图认物：返回 {ruleIds, labels}；限流重试/降级在 visionClient 内已兜底 */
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
