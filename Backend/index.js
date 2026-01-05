import express from "express";
import cors from "cors";
import { generatePlan } from "./planner.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Smart B-Roll Inserter backend is running");
});

app.post("/generate-plan", async (req, res) => {
  const plan = await generatePlan();
  res.json(plan);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
