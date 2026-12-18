// core.ts — Pilates mat routine planner. Pure, deterministic, zero deps.
export interface PlanInput { level?: string; focus?: string; minutes?: number; equipment?: string }
interface Exercise { name: string; cue: string; ring: string; band: string }

const CATALOG: Record<string, Exercise[]> = {
  core: [
    { name: "Hundred prep", cue: "Pump the arms, exhale fully, ribs heavy", ring: "Ring between the ankles, gentle squeeze", band: "Band around the feet, press out lightly" },
    { name: "Roll-up", cue: "Peel the spine off the mat one vertebra at a time", ring: "Hold the ring overhead and reach through it", band: "Band behind the feet to assist the roll" },
    { name: "Single-leg stretch", cue: "Switch legs without rocking the pelvis", ring: "Press the shin into the ring", band: "Band around the working foot" },
    { name: "Double-leg stretch", cue: "Reach long in both directions, low back anchored", ring: "Ring between the hands, squeeze on the return", band: "Band around both feet" },
    { name: "Criss-cross", cue: "Rotate the ribs, not the elbows", ring: "Ring between the knees to keep the pelvis quiet", band: "Band behind the shoulders for support" },
    { name: "Plank to pike", cue: "Press the floor away, lift the hips with control", ring: "Ring between the ankles", band: "Band around the wrists, keep tension" },
    { name: "Teaser prep", cue: "Roll up slowly; bend the knees if the back protests", ring: "Reach the ring toward the toes", band: "Band around the feet as a safety line" },
    { name: "Swimming", cue: "Long spine, small fast flutter, breathe sideways", ring: "Ring between the hands in front", band: "Band around the ankles" },
  ],
  glutes: [
    { name: "Bridge", cue: "Roll up through the spine, squeeze at the top", ring: "Ring between the knees, squeeze as you lift", band: "Band above the knees, press out" },
    { name: "Side-lying leg lift", cue: "Heel slightly behind the hip, no trunk roll", ring: "Ring around the top ankle", band: "Band above the knees" },
    { name: "Clamshell", cue: "Open from the hip, pelvis stacked and still", ring: "Ring between the knees", band: "Band above the knees for resistance" },
    { name: "Single-leg bridge", cue: "Hips level; the standing glute does the work", ring: "Ring between the knees", band: "Band above the knees" },
    { name: "Prone heel squeeze", cue: "Heels together, lift the thighs a whisper", ring: "Ring between the ankles, squeeze", band: "Band around the ankles" },
    { name: "Standing hip hinge", cue: "Hinge, do not squat; long flat back", ring: "Hold the ring at the chest", band: "Stand on the band, hold the ends" },
  ],
  posture: [
    { name: "Chest lift", cue: "Curl the ribs toward the pelvis, neck long", ring: "Ring between the hands, squeeze", band: "Band behind the head, gentle support" },
    { name: "Swan prep", cue: "Lengthen forward before you lift up", ring: "Ring under the palms", band: "Band under the hands" },
    { name: "Quadruped arm reach", cue: "Reach long without shifting the hips", ring: "Press one palm into the ring", band: "Band around the wrists" },
    { name: "Spine stretch forward", cue: "Round over an imaginary beach ball", ring: "Reach through the ring", band: "Band around the feet" },
    { name: "Shoulder bridge with arm arcs", cue: "Hips high, arms arc without rib flare", ring: "Ring between the hands overhead", band: "Band between the hands" },
    { name: "Wall roll-down", cue: "Articulate down the wall, stack back up", ring: "Ring between the knees", band: "Band around the thighs" },
  ],
  "full-body": [
    { name: "Hundred prep", cue: "Pump the arms, exhale fully", ring: "Ring between the ankles", band: "Band around the feet" },
    { name: "Bridge", cue: "Roll up and down with control", ring: "Ring between the knees", band: "Band above the knees" },
    { name: "Roll-up", cue: "One vertebra at a time", ring: "Reach through the ring", band: "Band behind the feet" },
    { name: "Side plank prep", cue: "Stack the shoulders, lift the waist", ring: "Ring under the top hand", band: "Band around the wrists" },
    { name: "Swimming", cue: "Long spine, steady flutter", ring: "Ring between the hands", band: "Band around the ankles" },
    { name: "Standing balance reach", cue: "Grow tall, reach the free leg long", ring: "Hold the ring at the chest", band: "Band under the standing foot" },
    { name: "Teaser prep", cue: "Slow roll, proud chest", ring: "Reach the ring to the toes", band: "Band around the feet" },
  ],
};
const REPS: Record<string, number> = { beginner: 6, intermediate: 10, advanced: 14 };

export function planRoutine(input: PlanInput) {
  const level = input.level ?? "beginner";
  const focus = input.focus ?? "core";
  const minutes = input.minutes ?? 20;
  const equipment = input.equipment ?? "none";
  if (!REPS[level]) throw new Error("level must be beginner, intermediate or advanced");
  if (!CATALOG[focus]) throw new Error("focus must be core, glutes, posture or full-body");
  if (!["none", "ring", "band"].includes(equipment)) throw new Error("equipment must be none, ring or band");
  if (!Number.isFinite(minutes) || minutes < 10 || minutes > 60) throw new Error("minutes must be between 10 and 60");
  const warm = 2, cool = 2, main = minutes - warm - cool;
  const catalog = CATALOG[focus];
  const count = Math.max(3, Math.min(catalog.length, Math.round(main / 4)));
  const per = Math.round((main / count) * 10) / 10;
  const blocks: object[] = [{ phase: "warm-up", exercise: "Breathing + pelvic tilts", minutes: warm, reps: REPS[level], cue: "Inhale wide into the ribs, exhale and soften the ribs down" }];
  for (let i = 0; i < count; i++) {
    const ex = catalog[i];
    const mins = i === count - 1 ? Math.round((main - per * (count - 1)) * 10) / 10 : per;
    blocks.push({ phase: "main", exercise: ex.name, minutes: mins, reps: REPS[level],
      cue: equipment === "ring" ? ex.ring : equipment === "band" ? ex.band : ex.cue });
  }
  blocks.push({ phase: "cool-down", exercise: "Mermaid stretch + rest position", minutes: cool, reps: 4, cue: "Breathe into the side ribs; let the spine decompress" });
  const total = Math.round(blocks.reduce((s: number, b: any) => s + b.minutes, 0) * 10) / 10;
  const progression = level === "advanced"
    ? "Add a second set of the two hardest blocks, or slow every rep to a 4-count exhale."
    : "When every block feels clean for two sessions, add 2 reps per block; then try the " +
      (level === "beginner" ? "intermediate" : "advanced") + " level.";
  return { agent: "ara1717", level, focus, equipment, totalMinutes: total, blocks, progression,
    weeklyNote: "Two to three sessions a week with a rest day between is a sustainable rhythm for most people.",
    caution: "Stop if you feel sharp pain, dizziness or numbness. This is general fitness planning, not medical advice." };
}
export function demoResult() { return planRoutine({ level: "intermediate", focus: "core", minutes: 30, equipment: "ring" }); }
