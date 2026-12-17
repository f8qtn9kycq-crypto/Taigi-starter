import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { lessonCatalog, prototypeLesson } from "../app/data/lessons.ts";
import { LESSON_STAGE_IDS } from "../app/types/lesson.ts";
import { nextPlayableLesson } from "../app/utils/lesson-catalog.ts";

test("Lesson 1 uses a short, ordered teaching rhythm", () => {
  assert.equal(prototypeLesson.durationMinutes, 5);
  assert.equal(prototypeLesson.phrases.length, 1);
  assert.equal(prototypeLesson.stages.length, LESSON_STAGE_IDS.length);
  assert.equal(new Set(prototypeLesson.stages.map((stage) => stage.id)).size, LESSON_STAGE_IDS.length);
  assert.deepEqual(
    prototypeLesson.stages.map((stage) => stage.id),
    LESSON_STAGE_IDS,
  );
  assert.equal(
    prototypeLesson.stages.reduce((total, stage) => total + stage.estimatedMinutes, 0),
    prototypeLesson.durationMinutes,
  );
});

test("Lesson 1 keeps the Busuu-style timebox within a beginner-sized session", () => {
  assert.ok(prototypeLesson.durationMinutes >= 3);
  assert.ok(prototypeLesson.durationMinutes <= 8);
  assert.ok(prototypeLesson.stages.every((stage) => stage.estimatedMinutes <= 2));
});

test("Lesson 1 Use has one source-backed best response among three choices", () => {
  const scenario = prototypeLesson.phrases[0].useScenario;

  assert.ok(scenario);
  assert.equal(scenario.choices.length, 3);
  assert.equal(scenario.choices.filter((choice) => choice.isCorrect).length, 1);
  assert.equal(scenario.choices.find((choice) => choice.isCorrect)?.hanji, "我食飽矣。");
  assert.ok(scenario.prompt.zh.trim());
  assert.ok(scenario.prompt.en.trim());
  assert.ok(scenario.explanation.zh.trim());
  assert.ok(scenario.explanation.en.trim());
  assert.ok(scenario.choices.every((choice) => choice.sourceUrl.startsWith("https://sutian.moe.edu.tw/")));
});

test("Lesson 1 model answer uses the exact licensed, unmodified sentence asset", () => {
  const phrase = prototypeLesson.phrases[0];
  const choices = phrase.useScenario!.choices;
  const answer = choices.find((choice) => choice.isCorrect)!;
  const audio = answer.audioAttribution!;
  assert.equal(audio.contentHanji, answer.hanji);
  assert.equal(answer.tailo, "Guá tsia̍h-pá--ah.");
  assert.notEqual(audio.audioUrl, phrase.audioUrl);
  assert.equal(audio.sourceUrl, answer.sourceUrl);
  assert.equal(audio.license, "CC BY-ND 3.0 TW");
  assert.equal(audio.isUnmodifiedOriginal, true);
  assert.ok(choices.filter((choice) => !choice.isCorrect).every((choice) => !choice.audioAttribution));
  const bytes = readFileSync(new URL(`../public${audio.audioUrl}`, import.meta.url));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), "1e9307ed8bbe2e87b5d29eb49d40ac462a03b8c3c217669b871046cb795b5934");
});

test("planned lessons remain truthful content placeholders", () => {
  for (const lesson of lessonCatalog.filter((item) => item.status === "planned")) {
    assert.equal("durationMinutes" in lesson, false);
    assert.equal("stages" in lesson, false);
  }
});

test("every package lesson is playable only through a complete source-backed handoff", () => {
  const playableNumbers = lessonCatalog
    .filter((lesson) => lesson.status === "prototype")
    .map((lesson) => lesson.number)
    .sort((left, right) => left - right);

  assert.deepEqual(playableNumbers, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.deepEqual(
    lessonCatalog.map((lesson) => lesson.pathOrder),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  );

  for (const lesson of lessonCatalog.filter((item) => item.number >= 2 && item.number <= 20)) {
    assert.equal(lesson.status, "prototype");
    assert.ok(lesson.phrases.length >= 3);
    assert.ok(lesson.mission.zh.length > 0);
    assert.ok(lesson.phrases.every((phrase) => phrase.audioAttribution?.isUnmodifiedOriginal));
    assert.ok(lesson.phrases.every((phrase) => phrase.audioAttribution?.license === "CC BY-ND 3.0 TW"));
    assert.ok(lesson.phrases.every((phrase) => phrase.audioAttribution?.originalUrl.startsWith("https://sutian.moe.edu.tw/")));
  }

});

test("every playable phrase has an English meaning for the English phrase picker", () => {
  const playableLessons = lessonCatalog.filter((lesson) => lesson.status === "prototype");
  const phrases = playableLessons.flatMap((lesson) => lesson.phrases);

  assert.equal(playableLessons.length, 20);
  assert.equal(phrases.length, 59);
  for (const phrase of phrases) {
    assert.ok(phrase.meaning.en.trim(), `missing English meaning: ${phrase.id}`);
  }
});

test("completed lessons continue through playable path order", () => {
  const playableLessons = lessonCatalog.filter((lesson) => lesson.status === "prototype");
  const orderedLessons = [...playableLessons].sort((left, right) => left.pathOrder - right.pathOrder);

  assert.equal(nextPlayableLesson(playableLessons, orderedLessons[0].id)?.id, orderedLessons[1].id);
  assert.equal(nextPlayableLesson(playableLessons, orderedLessons[18].id)?.id, orderedLessons[19].id);
  assert.equal(nextPlayableLesson(playableLessons, orderedLessons[19].id), null);
  assert.equal(nextPlayableLesson(playableLessons, "missing-lesson"), null);
});


test("Lesson 20 describes the three text choices learners actually practice", () => {
  const lesson = lessonCatalog.find((entry) => entry.pathOrder === 20);
  assert.equal(lesson?.status, "prototype");
  assert.ok(lesson?.status === "prototype");
  assert.equal(lesson.mission.zh, "看情境，選出餐食、地點和時間的台語說法。");
  assert.equal(lesson.mission.en, "Choose one Taigi answer in each short scenario: meal, place, or time.");
  assert.deepEqual(lesson.phrases.map((phrase) => phrase.useScenario?.choices.find((choice) => choice.isCorrect)?.hanji), ["飯", "阮兜", "今仔日"]);
});
