import type { Stats } from "./types";

const SAVED = "kashif-x-saved-v1";
const LEARNED = "kashif-x-learned-v1";
const STATS = "kashif-x-stats-v1";

export const initialStats: Stats = { explored: 0, experiments: 0, sentences: 0, readings: 0, dialogues: 0 };

function read<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; }
  catch { return fallback; }
}
export const getSaved = () => read<string[]>(SAVED, []);
export const getLearned = () => read<string[]>(LEARNED, []);
export const getStats = () => read<Stats>(STATS, initialStats);
export const putSaved = (value: string[]) => localStorage.setItem(SAVED, JSON.stringify(value));
export const putLearned = (value: string[]) => localStorage.setItem(LEARNED, JSON.stringify(value));
export const putStats = (value: Stats) => localStorage.setItem(STATS, JSON.stringify(value));

export function speakArabic(text: string): boolean {
  if (!("speechSynthesis" in window)) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.82;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}
