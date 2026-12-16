import assert from "node:assert/strict";
import test from "node:test";
import { athleteSurveyQuestions as questions } from "../src/athlete-survey.ts";

test("cada clave es única y las condiciones usan respuestas de pasos anteriores", () => {
  const previous = new Map();
  for (const question of questions) {
    assert.ok(!previous.has(question.key));
    for (const field of ["text", "coach", "entry"]) assert.ok(question[field].trim());
    const keys = new Set();
    for (const option of question.options ?? []) {
      assert.ok(option.key && option.text && option.icon);
      assert.ok(!keys.has(option.key));
      keys.add(option.key);
    }
    if (question.when) assert.ok(previous.get(question.when.question)?.has(question.when.equals));
    for (const variant of [question.textWhen, question.coachWhen].filter(Boolean)) {
      assert.ok(previous.get(variant.question)?.has(variant.equals));
    }
    previous.set(question.key, keys);
  }
});

test("el catálogo respeta los deportes, el evento, las zonas y los límites aprobados", () => {
  const byKey = new Map(questions.map(q => [q.key, q]));
  assert.deepEqual(byKey.get("strengthDays").values, [1, 2, 3, 4]);
  assert.deepEqual(byKey.get("sessionMinutes").values, [30, 45, 60, 90]);
  const zones = byKey.get("discomfortZones").options.map(o => o.key);
  assert.deepEqual(zones, ["hombro_brazo", "espalda_cuello", "cadera", "rodilla", "tobillo", "pie", "otra"]);
  assert.equal(byKey.get("discomfortZones").answer, "single");
  assert.deepEqual(byKey.get("sport").options.map(o => o.key), ["futbol", "running", "triatlon", "ciclismo", "voleibol", "basquetbol", "otro"]);
  assert.deepEqual(questions.slice(7, 11).map(q => q.key), ["hasEvent", "eventName", "eventStartDate", "goal"]);
  assert.deepEqual(questions.filter(q => q.answer === "text").map(q => q.maxLength), [20, 40, 40, 180, 180]);
});
