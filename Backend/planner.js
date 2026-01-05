import fs from "fs";

// Toggle this flag
const USE_MOCK = true;

export async function generatePlan() {
  // Simulated transcript segments (from A-roll)
  const transcriptSegments = [
    {
      start: 8,
      text: "Street food often looks tasty, but we rarely think about hygiene."
    },
    {
      start: 18,
      text: "Open food kept outside can easily collect dust and bacteria."
    },
    {
      start: 30,
      text: "Choosing clean kitchens and covered food is a healthier option."
    }
  ];

  // B-roll metadata (given in assignment)
  const brolls = [
    { id: "broll_1", desc: "Mumbai street food stalls" },
    { id: "broll_3", desc: "Uncovered food with hygiene concerns" },
    { id: "broll_4", desc: "Clean kitchen with fresh food" }
  ];

  const insertions = [];

  for (const segment of transcriptSegments) {
    let aiResult;

    if (USE_MOCK) {
      // Mocked LLM output
      aiResult = {
        broll_id: "broll_3",
        confidence: 0.85,
        reason: "Visual reinforces the hygiene concern mentioned by the speaker"
      };
    }

    insertions.push({
      start_sec: segment.start,
      duration_sec: 2,
      ...aiResult
    });
  }

  const plan = { insertions };

  // Write output file
  fs.writeFileSync(
    "../timeline_plan.json",
    JSON.stringify(plan, null, 2)
  );

  return plan;
}
