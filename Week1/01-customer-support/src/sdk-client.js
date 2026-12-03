import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) throw new Error('Set GEMINI_API_KEY in .env.');

export const ai = new GoogleGenAI({ apiKey });
export const model = 'gemini-3.5-flash-lite';
