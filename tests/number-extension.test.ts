import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { lessonCatalog } from "../app/data/lessons.ts";
import { NUMBER_EXTENSION_LESSON_ID, numberExtensionGroups, numberListeningChoices, numberListeningModel } from "../app/data/number-extension.ts";

test("optional number practice adds seven distinct verified original recordings without changing core progress", () => {
  assert.deepEqual(lessonCatalog.find((lesson) => lesson.id === NUMBER_EXTENSION_LESSON_ID)?.phrases.map((phrase) => phrase.hanji), ["一", "二", "三"]);
  assert.deepEqual(numberExtensionGroups.map((group) => group.entries.map((sound) => sound.value)), [[4, 5, 6], [7, 8, 9, 10]]);
  for (const { entries } of numberExtensionGroups) for (const entry of entries) {
    const bytes = readFileSync(new URL(`../public${entry.audio}`, import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), entry.sha256);
    assert.match(entry.source, /^https:\/\/sutian\.moe\.edu\.tw\/zh-hant\/su\/\d+\/$/);
    assert.equal(entry.originalAudio.split("/").at(-1), entry.audio.split("/").at(-1));
  }
  assert.equal(numberListeningModel.value, 6);
  assert.ok(numberListeningChoices.includes(numberListeningModel.value));
});
