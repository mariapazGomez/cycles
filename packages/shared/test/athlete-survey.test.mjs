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
    if (question.answer === "text") assert.equal(question.maxLength, 60);
    previous.set(question.key, keys);
  }
});

test("los límites y los lados de rodilla y tobillo se comparten entre clientes", () => {
  const byKey = new Map(questions.map(q => [q.key, q]));
  assert.deepEqual(byKey.get("strengthDays").values, [1, 2, 3, 4]);
  assert.deepEqual(byKey.get("sessionMinutes").values, [30, 45, 60, 90]);
  const zones = byKey.get("discomfortZones").options.map(o => o.key);
  for (const key of ["rodilla_izquierda", "rodilla_derecha", "tobillo_izquierdo", "tobillo_derecho"]) {
    assert.ok(zones.includes(key));
  }
});
