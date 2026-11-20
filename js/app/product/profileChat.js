import { createProductSession } from "./productSession.js";
import { readProductContent } from "../../ui/product/productContent.js";

function copy(value) { return JSON.parse(JSON.stringify(value)); }
function fail(message, code) { return Object.assign(new Error(message), { name: "ProfileChatError", code }); }

export function createProfileChat({ archive, locations, onChange = () => {}, sessionFactory = createProductSession } = {}) {
  if (!archive || typeof archive.get !== "function" || typeof archive.appendMessage !== "function") {
    throw fail("问答需要可用的本机档案库。", "PROFILE_CHAT_ARCHIVE");
  }
  let profile = null;
  let session = null;
  let asking = false;
  let epoch = 0;
  let temporaryId = 0;
  const temporary = new Map();
  const busy = () => asking || Boolean(session?.busy?.() || session?.store?.chatState?.loading);
  const notify = (...args) => { try { onChange(...args); } catch { /* 展示错误不影响回答保存。 */ } };
  function unlocked() {
    if (busy()) throw fail("请等待当前回答完成后再切换档案或继续提问。", "PROFILE_CHAT_BUSY");
  }
  function combinedMessages(record) {
    if (!record) return [];
    const saved = record.messages || [];
    const pending = temporary.get(record.id) || [];
    const result = [];
    // 用保存条数定位临时回答，后续成功回答不会把之前的临时回答挪到末尾。
    for (let index = 0; index <= saved.length; index++) {
      for (const item of pending) {
        if (Math.min(item.afterSavedCount, saved.length) === index) result.push(item.message);
      }
      if (index < saved.length) result.push(saved[index]);
    }
    return result;
  }
  return {
    select(profileId) {
      unlocked();
      if (typeof profileId !== "string" || !profileId.trim()) throw fail("请先选择一份已经保存的档案。", "PROFILE_CHAT_NO_SELECTION");
      const selected = archive.get(profileId);
      if (!selected || selected.id !== profileId || !selected.input) throw fail("未找到这份已保存档案。", "PROFILE_CHAT_NOT_FOUND");
      const nextProfile = copy(selected);
      const nextEpoch = epoch + 1;
      const history = { ...copy(nextProfile), messages: copy(combinedMessages(nextProfile).slice(-8)) };
      const nextSession = sessionFactory({
        input: copy(nextProfile.input), locations, history,
        onChange: (...args) => { if (epoch === nextEpoch) notify(...args); },
      });
      if (!nextSession || typeof nextSession.ask !== "function" || !nextSession.store?.chatState) {
        throw fail("问答会话初始化失败。", "PROFILE_CHAT_SESSION");
      }
      profile = nextProfile; session = nextSession; epoch = nextEpoch;
      notify();
      return copy(profile);
    },
    getProfile() { return profile ? copy(profile) : null; },
    getSession() { return session; },
    busy,
    messages() { return copy(combinedMessages(profile)); },
    async ask(question) {
      if (!profile || !session) throw fail("请先选择一份已经保存的档案，再开始问答。", "PROFILE_CHAT_NO_SELECTION");
      unlocked();
      if (typeof question !== "string" || !question.trim()) throw fail("请输入想问的问题。", "PROFILE_CHAT_EMPTY_QUESTION");
      const trimmed = question.trim();
      const requestSession = session;
      const requestProfileId = profile.id;
      const requestEpoch = epoch;
      // 档案如果已被其他入口删除，生成前直接提示，不产生新的 AI 请求。
      const existing = archive.get(requestProfileId);
      if (!existing || existing.id !== requestProfileId) throw fail("这份档案已不存在，请重新选择。", "PROFILE_CHAT_NOT_FOUND");
      profile = copy(existing);
      const before = requestSession.store.chatState.messages || [];
      const previousLast = before[before.length - 1];
      asking = true;
      notify();
      try {
        const result = await requestSession.ask(trimmed);
        const chatState = result || requestSession.store.chatState;
        const completed = chatState?.messages?.[chatState.messages.length - 1];
        // 失败、空响应或沿用旧答案时不重复写历史；8轮截断后长度相等也能识别新轮次。
        if (chatState?.error || chatState?.loading || !completed || completed === previousLast || completed.question !== trimmed || !String(completed.answer || "").trim()) {
          return copy(chatState || {});
        }
        if (readProductContent(completed.answer).blocked) {
          const failure = { ...chatState, messages: before, streamingAnswer: "", error: "本次回答未能整理为可读解读，未保存到正常历史。请重新提问。" };
          requestSession.store.chatState = failure;
          notify();
          return copy(failure);
        }
        const turn = { question: trimmed, answer: String(completed.answer) };
        try {
          const updated = archive.appendMessage(requestProfileId, turn);
          if (epoch === requestEpoch && profile?.id === requestProfileId) profile = copy(updated || archive.get(requestProfileId));
          return copy(chatState);
        } catch (error) {
          const saveError = `回答已生成，但未保存到本机档案：${error?.message || "存储暂时不可用，请先复制回答。"}`;
          const pending = temporary.get(requestProfileId) || [];
          pending.push({
            afterSavedCount: profile?.id === requestProfileId ? (profile.messages || []).length : (existing.messages || []).length,
            message: { id: `temporary-${++temporaryId}`, ...turn, createdAt: new Date().toISOString(), unsaved: true, saveError },
          });
          temporary.set(requestProfileId, pending);
          return { ...copy(chatState), saveError };
        }
      } catch (error) {
        if (requestSession.store.chatState?.loading) {
          requestSession.store.chatState = { ...requestSession.store.chatState, loading: false, streamingAnswer: "", error: error?.message || "本次问答未完成，请重试。" };
        }
        throw error;
      } finally {
        asking = false;
        notify();
      }
    },
    forgetProfile(profileId) {
      unlocked();
      if (typeof profileId !== "string" || !profileId.trim()) throw fail("请提供需要清理的档案编号。", "PROFILE_CHAT_INVALID_PROFILE");
      temporary.delete(profileId);
      if (profile?.id === profileId) { epoch += 1; profile = null; session = null; }
      notify();
    },
    clearSelection() {
      unlocked();
      if (profile) temporary.delete(profile.id);
      epoch += 1; profile = null; session = null;
      notify();
    },
  };
}
