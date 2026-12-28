import {
  LESSON_STAGE_IDS,
  type Lesson,
  type PlayableLesson,
  type PlannedLesson,
} from "../types/lesson.ts";
import { lessonPackageHandoffs } from "./lesson-package-handoffs.ts";
import { buildLessonCatalog } from "../utils/lesson-catalog.ts";

const lessonOneStages = LESSON_STAGE_IDS.map((id) => ({
  id,
  estimatedMinutes: 1,
}));

export const prototypeLesson: PlayableLesson = {
  id: "lesson-1-greetings",
  number: 1,
  pathOrder: 1,
  title: { zh: "相借問", en: "Greetings" },
  secondaryTitle: { zh: "Greetings", en: "相借問" },
  summary: {
    zh: "從一句日常關心開始，把聲音、文字和開口練習連起來。",
    en: "Connect sound, script, and speaking through one caring everyday greeting.",
  },
  mission: {
    zh: "完成一輪自然問候：先聽懂，再用這句話關心對方。",
    en: "Complete one natural greeting: understand it first, then use it to show care.",
  },
  status: "prototype",
  durationMinutes: 5,
  stages: lessonOneStages,
  phrases: [
    {
      id: "li-tsiah-pa-bue",
      hanji: "你食飽未？",
      tailo: "Lí tsia̍h-pá--buē?",
      poj: "Lí chia̍h-pá--bōe?",
      meaning: {
        zh: "你吃飽了嗎？／日常關心人的問候",
        en: "Have you eaten? / A warm, caring greeting",
      },
      cultureNote: {
        zh: "「你食飽未？」常是關心人的招呼，不一定真的在問用餐狀況。",
        en: "“Lí tsia̍h-pá--buē?” is often a caring hello, not a literal question about your meal.",
      },
      useScenario: {
        prompt: {
          zh: "早餐後，阿媽問：「你食飽未？」你已經吃飽，哪一句回答最清楚？",
          en: "After breakfast, Grandma asks, “Lí tsia̍h-pá--buē?” You have eaten. Which reply is clearest?",
        },
        explanation: {
          zh: "「我食飽矣」直接回答已經吃飽；教育部辭典也收錄這個用例。",
          en: "“Guá tsia̍h-pá--ah” directly says that you have eaten; it is also an example in the MOE dictionary.",
        },
        choices: [
          {
            id: "already-ate",
            hanji: "我食飽矣。",
            tailo: "Guá tsia̍h-pá--ah.",
            meaning: { zh: "我吃飽了。", en: "I’ve eaten." },
            feedback: { zh: "這句直接回答自己已經吃飽。", en: "This directly answers that you have eaten." },
            sourceUrl: "https://sutian.moe.edu.tw/zh-hant/su/3336/",
            isCorrect: true,
            audioAttribution: {
              contentHanji: "我食飽矣。",
              audioUrl: "/audio/greeting-answer-49025.mp3",
              sourceUrl: "https://sutian.moe.edu.tw/zh-hant/su/3336/",
              originalUrl: "https://sutian.moe.edu.tw/media/senn/mp3/imtong/leku/49/49025.mp3",
              license: "CC BY-ND 3.0 TW",
              licenseUrl: "https://creativecommons.org/licenses/by-nd/3.0/tw/",
              speaker: null,
              isUnmodifiedOriginal: true,
            },
          },
          {
            id: "repeat-question",
            hanji: "你食飽未？",
            tailo: "Lí tsia̍h-pá--buē?",
            meaning: { zh: "你吃飽了嗎？", en: "Have you eaten?" },
            feedback: {
              zh: "這是在重複阿媽的問題，沒有回答自己是否吃飽。",
              en: "This repeats Grandma’s question instead of answering whether you have eaten.",
            },
            sourceUrl: "https://sutian.moe.edu.tw/und-hani/su/1653/",
            isCorrect: false,
          },
          {
            id: "say-thanks",
            hanji: "多謝。",
            tailo: "To-siā.",
            meaning: { zh: "謝謝。", en: "Thank you." },
            feedback: {
              zh: "「多謝」是在道謝，沒有告訴阿媽你已經吃飽。",
              en: "“To-siā” gives thanks but does not tell Grandma that you have eaten.",
            },
            sourceUrl: "https://sutian.moe.edu.tw/zh-hant/su/2415/",
            isCorrect: false,
          },
        ],
      },
      audioUrl: "/audio/li-tsiah-pa-bue.mp3",
      source: {
        title: {
          zh: "教育部《臺灣台語常用詞辭典》",
          en: "MOE Dictionary of Frequently-Used Taiwan Taigi",
        },
        canonicalUrl: "https://sutian.moe.edu.tw/und-hani/su/1653/",
        license: "CC BY-ND 3.0 TW",
        licenseUrl: "https://creativecommons.org/licenses/by-nd/3.0/tw/",
        speaker: null,
      },
      audioAttribution: {
        contentHanji: "你食飽未？",
        audioUrl: "/audio/li-tsiah-pa-bue.mp3",
        sourceUrl: "https://sutian.moe.edu.tw/und-hani/su/1653/",
        originalUrl: "https://sutian.moe.edu.tw/media/senn/mp3/imtong/subak/1/1653.mp3",
        license: "CC BY-ND 3.0 TW",
        licenseUrl: "https://creativecommons.org/licenses/by-nd/3.0/tw/",
        speaker: null,
        isUnmodifiedOriginal: true,
      },
    },
  ],
};

const plannedLessonPlaceholders: readonly PlannedLesson[] = [
  {
    id: "lesson-2-family",
    number: 2,
    pathOrder: 13,
    title: { zh: "阮兜的人", en: "My family" },
    secondaryTitle: { zh: "My family", en: "阮兜的人" },
    summary: { zh: "規劃中", en: "Planned" },
    mission: { zh: "介紹家裡的人：指出自己的家、媽媽和爸爸。", en: "Talk about home: identify your home, mother, and father." },
    status: "planned",
    phrases: [],
  },
  {
    id: "lesson-3-numbers",
    number: 3,
    pathOrder: 3,
    title: { zh: "一二三", en: "Numbers" },
    secondaryTitle: { zh: "Numbers", en: "一二三" },
    summary: { zh: "規劃中", en: "Planned" },
    mission: { zh: "數身邊三樣物件，聽到數字時指出正確數量。", en: "Count three everyday objects and point to the right quantity when you hear each number." },
    status: "planned",
    phrases: [],
  },
] as const;

export const createLessonCatalog = (
  handoffs: readonly unknown[] = [],
): readonly Lesson[] => buildLessonCatalog(
  [prototypeLesson, ...plannedLessonPlaceholders],
  handoffs,
);

export const lessonCatalog: readonly Lesson[] = createLessonCatalog(lessonPackageHandoffs);
