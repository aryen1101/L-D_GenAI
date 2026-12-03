import 'dotenv/config';
import { ChatGoogle } from '@langchain/google';

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) throw new Error('Set GEMINI_API_KEY in .env.');

export const llm = new ChatGoogle({
  apiKey,
  model: process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
});
