# Assignment 03 — AI Career Research Assistant

An Express API that uses a LangChain agent, Gemini, and Tavily to research a target role and suggest a four-week learning plan.

## Setup

Use Node.js 22 or newer. From this folder, run `npm ci`, copy `.env.example` to `.env`, and set `GEMINI_API_KEY` and `TAVILY_API_KEY`. Run `npm start` with port 3000 available.

## Endpoint

**POST** `http://127.0.0.1:3000/career/analyze` with **Body → raw → JSON** in Postman:

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

The agent searches Tavily, compares the results with the supplied skills, and returns market requirements, strengths, skill gaps, a four-week roadmap, project ideas, and retrieved links in one `response` string. Invalid input returns `400`. If research fails or the sources cannot be verified, the API returns `502` instead of presenting unverified findings.

## Postman test results

| Case | Observed result | Screenshot |
| --- | --- | --- |
| Backend developer in India | `200`; returned backend requirements for India | [View](images/image1.png) |
| Frontend developer in India | `200`; returned frontend requirements and considered JavaScript and React skills | [View](images/image2.png) |
| AI engineer with no listed skills | `200`; accepted an empty skills array and returned entry-level AI requirements | [View](images/image3.png) |
| Backend developer in Canada | `200`; returned backend requirements for Canada | [View](images/image4.png) |
| Missing target role | `400`; the screenshot shows the status, but not the error body | [View](images/image5.png) |

The [terminal log](images/image.png) shows Tavily returned five search results.
