import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { lessonCatalog } from "../app/data/lessons.ts";
import { NUMBER_EXTENSION_LESSON_ID, numberExtensionGroups, numberListeningChoices, numberListeningModels, numberListeningRound } from "../app/data/number-extension.ts";

test("optional number practice adds seven distinct verified original recordings without changing core progress", () => {
  assert.deepEqual(lessonCatalog.find((lesson) => lesson.id === NUMBER_EXTENSION_LESSON_ID)?.phrases.map((phrase) => phrase.hanji), ["一", "二", "三"]);
  assert.deepEqual(numberExtensionGroups.map((group) => group.entries.map((sound) => sound.value)), [[4, 5, 6], [7, 8, 9, 10]]);
  for (const { entries } of numberExtensionGroups) for (const entry of entries) {
    const bytes = readFileSync(new URL(`../public${entry.audio}`, import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), entry.sha256);
    assert.match(entry.source, /^https:\/\/sutian\.moe\.edu\.tw\/zh-hant\/su\/\d+\/$/);
    assert.equal(entry.originalAudio.split("/").at(-1), entry.audio.split("/").at(-1));
  }
  assert.deepEqual(numberListeningModels.map(({ value }) => value), numberListeningChoices);
  assert.deepEqual(numberListeningModels.map(({ audio }) => audio.split("/").at(-1)), ["1408.mp3", "578.mp3", "49.mp3"]);
  assert.equal(new Set(numberListeningModels.map(({ sha256 }) => sha256)).size, 3);
});


test("each listening round asks all three distinct numbers and never repeats across its boundary", () => {
  for (const random of [() => 0, () => 0.49, () => 0.99]) {
    for (const previous of [undefined, ...numberListeningChoices]) {
      const round = numberListeningRound(previous, random);
      assert.deepEqual(round.map(({ value }) => value).sort((a,b) => a-b), [...numberListeningChoices]);
      if (previous !== undefined) assert.notEqual(round[0].value, previous);
      assert.equal(new Set(round.map(({ audio }) => audio)).size, 3);
    }
  }
});
