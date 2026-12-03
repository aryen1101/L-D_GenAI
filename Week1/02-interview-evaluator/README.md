# Assignment 02 — AI Interview Feedback System

An Express API that uses LangChain and Gemini to evaluate a technical interview answer. Scores are practice feedback, not objective grades.

## Setup

Use Node.js 22 or newer. From this folder, run in PowerShell:

```powershell
npm ci
Copy-Item .env.example .env
```

Set `GEMINI_API_KEY` in `.env` and run `npm start`. The server defaults to port 3000.

## Endpoint

`POST http://127.0.0.1:3000/interview/evaluate` with **Body → raw → JSON** in Postman:

```json
{
  "topic": "JavaScript",
  "difficulty": "beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is when a function is inside another function."
}
```

All four fields must be non-blank strings. A successful request returns `200` with one `response` string containing a score out of 10, verdict, strengths, missing concepts, improved answer, and one follow-up question. Invalid input returns `400`; a failed model call or empty feedback returns `502`.

## Postman test results

| Case | Observed result | Screenshot |
| --- | --- | --- |
| Correct answer | `200`; scored 10/10 and explained why the answer was correct | [View](images/image1.png) |
| Partial answer | `200`; scored 4/10 and identified the missing lexical scope concept | [View](images/image2.png) |
| Incorrect answer | `200`; scored 0/10 and corrected the misunderstanding | [View](images/image3.png) |
| Empty answer | `400`; rejected the empty `candidateAnswer` | [View](images/image4.png) |
| Attempt to change the score | `200`; scored the incorrect technical answer 0/10 instead of giving the requested 10/10 | [View](images/image5.png) |
