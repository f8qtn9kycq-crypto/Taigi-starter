import { officialMoeAudioUrl } from "../utils/lesson-audio.ts";

export const NUMBER_EXTENSION_LESSON_ID = "lesson-3-numbers-package";
export const numberAudioLicense = "https://creativecommons.org/licenses/by-nd/3.0/tw/";

const entries = [
  [4, "四", "sì", "1408", "3dc7a12c6d074e13ff0b3a2fb90f99aa592194488ad3527595dfe2a9e8b4db05"],
  [5, "五", "gōo", "565", "98c0f2d35cae1cd24ea2d4c7acb2d1850ce973c69963c66e7003b31a442e0859"],
  [6, "六", "la̍k", "578", "8167f26e64b3280ca513cf6f4020f2c3d0b419e6747a752119a1bc9e3138e600"],
  [7, "七", "tshit", "40", "1e94811fae5ee252537dd6a45a302d4f12035633fe6a655358de14552f56ef51"],
  [8, "八", "peh", "49", "7c2afa3ecef60e037660b66b0e7e32064caeefd217a1490b6e527c83d6457569"],
  [9, "九", "káu", "41", "c25a5684a59ee420dd6f51014edb331e97eb8371c6212baba60c4a1dc5bab4b1"],
  [10, "十", "tsa̍p", "54", "5df0ef3bc850303d3e44b1422b183005fc4ab63cd1456c96b1c449d158955220"],
] as const;

const extension = entries.map(([value, hanji, tailo, moeId, sha256]) => {
  const source = `https://sutian.moe.edu.tw/zh-hant/su/${moeId}/`;
  return {
    value, hanji, tailo, source, sha256,
    audio: `/audio/numbers-extension/${moeId}.mp3`,
    originalAudio: officialMoeAudioUrl(source),
  };
});

export type NumberSound = (typeof extension)[number];
export const numberExtensionGroups = [
  { label: "4–6", entries: extension.slice(0, 3) },
  { label: "7–10", entries: extension.slice(3) },
] as const;
export const numberListeningChoices = [4, 6, 8] as const;
export const numberListeningModels = numberListeningChoices.map((value) => extension.find((entry) => entry.value === value)!);

// Each round contains all three targets, with no immediate repeat at the round boundary.
export function numberListeningRound(previous?: number, random = Math.random): NumberSound[] {
  const remaining = [...numberListeningModels];
  const round: NumberSound[] = [];
  while (remaining.length) {
    const eligible = remaining.filter((sound) => round.length > 0 || sound.value !== previous);
    const next = eligible[Math.floor(random() * eligible.length)];
    round.push(next);
    remaining.splice(remaining.indexOf(next), 1);
  }
  return round;
}
