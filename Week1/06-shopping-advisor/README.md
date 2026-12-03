# Assignment 06 — AI Shopping Advisor and Market Comparison Agent

An Express API that uses a LangChain agent and Gemini to answer questions about a fictional store catalogue. Three custom tools handle product lookup, filtering, and stock checks. Tavily supplies external evidence for online comparisons. Store prices are in INR.

## Setup

Use Node.js 22 or newer. From this folder, run `npm ci`, copy `.env.example` to `.env`, and set `GEMINI_API_KEY` and `TAVILY_API_KEY`. Run `npm start` with port 3000 available.

## Endpoint

**POST** `http://127.0.0.1:3000/shopping/chat` with `Content-Type: application/json`:

```json
{"prompt":"Which in-stock laptop has at least 16GB RAM and costs at most INR 60,000?"}
```

The API returns a single `response` string. For the example above, the ASUS Vivobook is available at INR 55,000. External comparisons distinguish store and online prices, cite retrieved URLs, and disclose when exact configurations cannot be matched. Invalid input returns `400`; an upstream failure, empty reply, or unverifiable online sources return `502`.

## Postman test results

| Case | Observed result | Screenshot |
| --- | --- | --- |
| MacBook Air price | `200`; INR 90,000 and in stock | [View](images/image1.png) |
| Laptops at or below INR 60,000 | `200`; listed Lenovo, ASUS, and Dell, with Dell marked out of stock | [View](images/image2.png) |
| Dell Inspiron stock | `200`; out of stock | [View](images/image3.png) |
| In-stock 16GB laptop within INR 60,000 | `200`; ASUS Vivobook at INR 55,000 | [View](images/image4.png) |
| ASUS Vivobook online comparison | `200`; separated the store price from online price ranges, cited sources, and noted configuration differences | [View](images/image5.png) |

The [terminal log](images/image.png) shows catalogue tool executions and a Tavily search that returned five results.
