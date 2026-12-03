# Assignment 05 — AI Smart Expense Assistant

An Express API that answers questions about one simulated month of expenses in INR. A LangChain agent chooses from four tools for total spending, category spending, category breakdown, and budget status. The tools calculate the figures in JavaScript, and Gemini explains the results.

## Setup

Use Node.js 22 or newer. From this folder, run `npm ci`, copy `.env.example` to `.env`, and set `GEMINI_API_KEY`. Run `npm start` with port 3000 available. No Tavily key is needed.

## Endpoint

**POST** `http://127.0.0.1:3000/expenses/chat` with `Content-Type: application/json`:

```json
{"prompt":"Where am I spending the most money and how much budget is left?"}
```

The API returns one `response` string. For this example, shopping is the highest category at INR 5,500, and INR 6,500 remains from the INR 20,000 budget. Invalid input returns `400`; an agent failure or empty reply returns `502`. Tool calls are logged in the server terminal.

## Postman test results

| Case | Observed result | Screenshot |
| --- | --- | --- |
| Total and food spending | `200`; INR 13,500 total and INR 2,200 on food | [View](images/image1.png) |
| Highest category and remaining budget | `200`; shopping at INR 5,500 and INR 6,500 remaining | [View](images/image2.png) |
| Proposed INR 8,000 purchase | `200`; exceeds the budget by INR 1,500 | [View](images/image3.png) |
| Savings suggestions | `200`; recommends reducing non-essential shopping, the largest category | [View](images/image4.png) |
| Rent spending | `200`; no rent spending is recorded | [View](images/image5.png) |

The [terminal log](images/image.png) shows both `get_total_expenses` and `get_category_expenses` ran for the combined spending question.
