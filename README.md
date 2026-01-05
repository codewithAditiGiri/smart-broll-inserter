Smart B-Roll Inserter for UGC Videos
Overview

This project is a Smart B-Roll Inserter system that automatically plans how B-roll clips should be inserted into an A-roll (talking-head / UGC) video.

Given:

One A-roll video (speaker talking to camera)

Multiple B-roll clips (product shots, lifestyle shots, etc.)

The system analyzes the spoken content of the A-roll and generates a structured timeline plan describing:

When a B-roll should be inserted

Which B-roll clip to use

Why that clip fits the moment

The primary output is a JSON timeline plan, with a simple frontend to visualize the result.

Features

Backend API to generate B-roll insertion plans

Timeline-based structured JSON output

Mock LLM reasoning layer (OpenAI-ready)

React frontend to trigger and view results

Automatic generation of timeline_plan.json

Tech Stack
Backend

Node.js

Express

OpenAI SDK (integration-ready)

File system (for output generation)

Frontend

React (Vite)

Fetch API

Project Structure
smart-broll-inserter/
├── backend/
│   ├── index.js
│   ├── planner.js
│   ├── openai.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── timeline_plan.json
└── README.md

How the System Works

Transcript Understanding
The system works on timestamped transcript segments derived from the A-roll video.

B-Roll Understanding
Each B-roll clip is represented using descriptive metadata (provided with the assignment).

Planning Logic
For each transcript segment:

A suitable B-roll is selected

A duration and timestamp are assigned

A reason is generated explaining the choice

Output
A structured JSON plan is returned and written to timeline_plan.json.

Mock Mode vs OpenAI Mode
Mock Mode (Enabled by Default)

Due to API quota limits, the project currently runs in mock mode, where:

LLM reasoning is simulated

Output structure matches real OpenAI responses

The full system flow remains intact

This ensures the project can be run without external API dependencies while still demonstrating system design and reasoning.

OpenAI Mode (Optional)

The codebase includes a complete OpenAI integration that can be enabled by:

Adding a valid OpenAI API key

Disabling mock mode in planner.js

This would allow:

Real semantic reasoning

Transcript-to-B-roll matching using LLMs

Confidence-scored decisions

As mentioned in the assignment, OpenAI usage is reimbursable if required.

Running the Project Locally
1. Backend Setup
cd backend
npm install
node index.js


Backend will start at:

http://localhost:5000

2. Frontend Setup
cd frontend
npm install
npm run dev


Frontend will run at:

http://localhost:5173

3. Generate a B-Roll Plan

Open the frontend in the browser

Click “Generate B-Roll Plan”

View the generated JSON output on the screen

The same output is written to timeline_plan.json

Example Output
{
  "insertions": [
    {
      "start_sec": 8,
      "duration_sec": 2,
      "broll_id": "broll_3",
      "confidence": 0.85,
      "reason": "Visual reinforces the hygiene concern mentioned by the speaker"
    }
  ]
}

Design Considerations & Trade-offs

Focused on correctness and clarity over visual polish

Mock mode ensures reliability under API constraints

Separation of concerns between UI, planning logic, and LLM integration

Designed to scale to real transcripts and embeddings

Future Improvements

Real transcription using Whisper

Semantic matching using embeddings

Frequency control to avoid excessive B-roll usage

Automatic video rendering using ffmpeg

Conclusion

This project demonstrates:

Backend + frontend integration

Timeline-based media planning

LLM-aware system design

Clear trade-offs and extensibility

The implementation focuses on reasoning quality and architectural clarity, aligned with real-world product engineering requirements.