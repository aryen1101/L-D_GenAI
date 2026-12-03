# Assignment 01 — AI Customer Support Assistant

An Express API that uses the native Gemini SDK to draft customer support replies based on the four policies in the [assignment brief](../../assignments/week-1/01-customer-support.md). It drafts replies only; it does not approve refunds, replace items, or cancel orders.

## Setup and run

Use Node.js 22 or newer. From this folder, run these commands in PowerShell:

```powershell
npm ci
Copy-Item .env.example .env
```

Set `GEMINI_API_KEY` in `.env` and run `npm start`. The server defaults to port 3000.

## API

`POST /support/reply` with `Content-Type: application/json`:

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

All fields must be non-empty strings. The supported tones are `professional`, `friendly`, and `apologetic`.

Example HTTP `200` response (wording will vary):

```json
{
  "response": "Dear Rahul, I'm sorry your product arrived damaged. Damaged products are eligible for replacement after verification. Please share your order details so we can help with the next steps."
}
```

Invalid input returns HTTP `400`. A failed Gemini call or an empty reply returns HTTP `502`. Error responses use an `error` field.

## Postman test results

These screenshots show five manual acceptance checks: four generated replies and one validation error.

| Scenario | Observed result | Screenshot |
| --- | --- | --- |
| Damaged product | `200`; explains replacement after verification | [View](images/image1.png) |
| Return after 15 days | `200`; explains the seven-day return window | [View](images/image2.png) |
| Pending approved refund | `200`; explains five to seven business days after approval | [View](images/image3.png) |
| Empty complaint | `400`; rejects the blank complaint | [View](images/image4.png) |
| Cancel a shipped order | `200`; explains that cancellation is only possible before shipment | [View](images/image6.png) |

