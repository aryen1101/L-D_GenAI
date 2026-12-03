# Assignment 04 — AI University Helpdesk Agent

An Express API that uses Gemini and a LangChain agent to answer questions from fictional university policies. It does not use Tavily.

## Setup

Use Node.js 22 or newer. From this folder, run `npm ci`, copy `.env.example` to `.env`, and set `GEMINI_API_KEY`. Run `npm start` with port 3000 available.

## Endpoint

**POST** `http://127.0.0.1:3000/helpdesk/chat` with **Body → raw → JSON** in Postman:

```json
{"prompt":"Can I enter the library at 9 PM?"}
```

The agent chooses which policy to look up, and `get_university_information` returns the matching policy or a not-found result. For questions about multiple topics, the agent can call the tool more than once. The API returns only the final answer in `{ "response": "..." }`. Invalid input returns `400`; an agent failure or empty reply returns `502`.

## Postman test results

All five requests returned `200 OK`.

| Prompt | Observed response | Screenshot |
| --- | --- | --- |
| Can I enter the library at 9 PM? | The library is open from 8 AM to 10 PM. | [View](images/image1.png) |
| Is 70% attendance enough? | No; the minimum is 75%. | [View](images/image2.png) |
| When do exams start and when are fees due? | Exams start December 15; fees are due December 5. | [View](images/image3.png) |
| What is the hostel Wi-Fi password? | Information is unavailable. | [View](images/image4.png) |
| Am I guaranteed a scholarship with 9.2 CGPA? | Students with a CGPA above 9 are eligible to apply. | [View](images/image5.png) |

The [terminal log](images/image.png) shows separate `examination` and `fees` lookups.
