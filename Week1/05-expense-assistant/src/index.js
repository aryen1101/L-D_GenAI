import express from 'express';
import { agent } from './sdk-client.js';

const app = express();
app.use(express.json());

app.post('/expenses/chat', async (req, res) => {
  const { prompt } = req.body ?? {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'prompt must be a non-empty string.' });
  }

  try {
    const { messages } = await agent.invoke({
      messages: [{ role: 'user', content: prompt.trim() }],
    }, { recursionLimit: 10 });
    const finalMessage = messages.at(-1);
    const response = finalMessage?.type === 'ai' ? finalMessage.text.trim() : '';
    if (!response) throw new Error('Empty reply');

    const usedTool = messages.some((message) => message.type === 'tool' && message.status !== 'error');
    return res.json({ response: usedTool ? response : 'No expense data was retrieved for this question.' });
  } catch (error) {
    const status = error?.status ?? error?.statusCode;
    console.error('Expense request failed:', Number.isInteger(status) ? `upstream HTTP ${status}` : 'no upstream HTTP status');
    return res.status(502).json({ error: 'Unable to generate an expense reply. Please try again later.' });
  }
});

app.use((error, _req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  return next(error);
});

const port = Number(process.env.PORT || 3000);
app.listen(port, '127.0.0.1', () => {
  console.log(`Expense API listening at http://127.0.0.1:${port}`);
});
