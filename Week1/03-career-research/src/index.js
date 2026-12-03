import express from 'express';
import { agent, search } from './sdk-client.js';

const app = express();
app.use(express.json());

app.post('/career/analyze', async (req, res) => {
  const { targetRole, currentSkills, experienceLevel, location } = req.body ?? {};

  for (const [field, value] of Object.entries({ targetRole, experienceLevel, location })) {
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ error: `${field} must be a non-empty string.` });
    }
  }
  if (!Array.isArray(currentSkills) || currentSkills.some((skill) => typeof skill !== 'string' || !skill.trim())) {
    return res.status(400).json({ error: 'currentSkills must be an array of non-empty strings. An empty array is allowed.' });
  }

  try {
    const profile = { targetRole, currentSkills, experienceLevel, location };
    const { messages } = await agent.invoke({
      messages: [{ role: 'user', content: JSON.stringify(profile) }],
    }, { recursionLimit: 10 });

    const sources = new Set();
    for (const message of messages) {
      if (message.type !== 'tool' || message.name !== search.name) continue;
      const result = JSON.parse(message.text || '{}');
      const results = result.results ?? [];
      console.log(`Tavily Search completed: ${results.length} result(s).`);
      for (const { url } of results) {
        if (typeof url === 'string') sources.add(url);
      }
    }

    const finalMessage = messages.at(-1);
    const response = finalMessage?.type === 'ai' ? finalMessage.text.trim() : '';
    const cited = response.match(/https?:\/\/[^\s<>\])]+/g) ?? [];
    if (!cited.length || cited.some((url) => !sources.has(url))) {
      return res.status(502).json({ error: 'Could not verify sources from Tavily. Please try again.' });
    }
    return res.json({ response });
  } catch {
    return res.status(502).json({ error: 'Career research failed. Please check Gemini and Tavily configuration and try again.' });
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
  console.log(`Career API listening at http://127.0.0.1:${port}`);
}).on('error', (error) => {
  console.error(`Could not start Career API on port ${port}: ${error.code ?? error.message}`);
  process.exitCode = 1;
});
