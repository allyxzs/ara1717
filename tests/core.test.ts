import { test } from "node:test";
import assert from "node:assert/strict";
import { planRoutine, demoResult } from "../src/core.ts";

test("demo routine totals 30 minutes with ring cues", () => {
  const d: any = demoResult();
  assert.equal(d.totalMinutes, 30);
  assert.equal(d.blocks[0].phase, "warm-up");
  assert.equal(d.blocks[d.blocks.length - 1].phase, "cool-down");
  assert.ok(d.blocks.some((b: any) => /ring/i.test(b.cue)));
});
test("level scales reps", () => {
  const b: any = planRoutine({ level: "beginner", minutes: 20 });
  const a: any = planRoutine({ level: "advanced", minutes: 20 });
  assert.ok(a.blocks[1].reps > b.blocks[1].reps);
});
test("short session still has warm-up, main and cool-down", () => {
  const d: any = planRoutine({ minutes: 10, focus: "glutes" });
  assert.equal(d.totalMinutes, 10);
  assert.ok(d.blocks.length >= 5);
});
test("focus changes the catalog", () => {
  const d: any = planRoutine({ focus: "posture", minutes: 25 });
  assert.ok(d.blocks.some((b: any) => b.exercise.includes("Swan")));
});
test("band equipment changes cues", () => {
  const d: any = planRoutine({ equipment: "band", minutes: 20 });
  assert.ok(d.blocks.some((b: any) => /band/i.test(b.cue)));
});
test("progression is honest per level", () => {
  assert.match((planRoutine({ level: "beginner" }) as any).progression, /intermediate/);
  assert.match((planRoutine({ level: "advanced" }) as any).progression, /second set/);
});
test("validation rejects bad input", () => {
  assert.throws(() => planRoutine({ level: "pro" }));
  assert.throws(() => planRoutine({ focus: "arms" }));
  assert.throws(() => planRoutine({ minutes: 5 }));
  assert.throws(() => planRoutine({ equipment: "reformer" }));
});
test("demo is deterministic", () => {
  assert.deepEqual(demoResult(), demoResult());
});
