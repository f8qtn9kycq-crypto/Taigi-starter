import assert from "node:assert/strict";
import { test } from "node:test";
import { lessonCatalog } from "../app/data/lessons.ts";

test("number two labels the actual audio and practices the numeral, not a classifier", () => {
  const numbers = lessonCatalog.find((lesson) => lesson.number === 3);
  assert.ok(numbers);
  assert.equal(numbers.pathOrder, 5);
  assert.deepEqual(numbers.phrases.map((phrase) => phrase.id), [
    "lesson-3-numbers-one", "lesson-3-numbers-two", "lesson-3-numbers-three",
  ]);
  const two = numbers.phrases[1];
  assert.equal(two.tailo, "Jī");
  assert.equal(two.audioUrl, "/audio/lesson-2-15/lesson-3-numbers-two.mp3");
  assert.match(two.useScenario?.prompt.zh ?? "", /印著 2/);
  assert.match(two.useScenario?.prompt.en ?? "", /shows 2/);
  assert.match(two.cultureNote.zh, /lī.*沒有另附/);
  assert.match(two.cultureNote.en, /lī.*not separately recorded/);
  for (const phrase of numbers.phrases) {
    for (const choice of phrase.useScenario?.choices ?? []) {
      if (choice.hanji === "二") assert.equal(choice.tailo, "Jī");
    }
  }
});
