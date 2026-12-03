import express from 'express';
import { agent, search } from './sdk-client.js';

const app = express();
app.use(express.json());

app.post('/shopping/chat', async (req, res) => {
  const { prompt } = req.body ?? {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'prompt must be a non-empty string.' });
  }

  try {
    const { messages } = await agent.invoke({
      messages: [{ role: 'user', content: prompt.trim() }],
    }, { recursionLimit: 12 });

    const sources = new Set();
    let searchedOnline = false;
    for (const message of messages) {
      if (message.type !== 'tool' || message.name !== search.name) continue;
      searchedOnline = true;
      const result = message.status === 'error' ? {} : JSON.parse(message.text || '{}');
      const results = result.results ?? [];
      console.log(`Tavily Search completed: ${results.length} result(s).`);
      for (const { url } of results) {
        if (typeof url === 'string') sources.add(url);
      }
    }

    const finalMessage = messages.at(-1);
    const response = finalMessage?.type === 'ai' ? finalMessage.text.trim() : '';
    if (!response) throw new Error('Empty reply');

    if (searchedOnline && !sources.size) {
      return res.status(502).json({ error: 'Tavily did not return verifiable online results. Please try again.' });
    }

    const cited = response.match(/https?:\/\/[^\s<>\])]+/g) ?? [];
    if (cited.some((url) => !sources.has(url)) || (sources.size && !cited.length)) {
      return res.status(502).json({ error: 'Could not verify the online sources. Please try again.' });
    }
    return res.json({ response });
  } catch (error) {
    const status = error?.status ?? error?.statusCode;
    console.error('Shopping request failed:', Number.isInteger(status) ? `upstream HTTP ${status}` : 'no upstream HTTP status');
    return res.status(502).json({ error: 'Unable to generate a shopping reply. Please try again later.' });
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
  console.log(`Shopping API listening at http://127.0.0.1:${port}`);
});
