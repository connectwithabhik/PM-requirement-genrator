const path = require('path');
const fs = require('fs');

// Load .env from the same folder as server.js (so it works no matter where you run from)
const envPath = path.join(__dirname, '.env');
require('dotenv').config({ path: envPath });

// Fallback: if dotenv didn't set the key, read .env file directly (handles encoding/quirks)
let apiKey = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.trim();
if (!apiKey && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/^\s*ANTHROPIC_API_KEY\s*=\s*(.+?)\s*$/m);
  if (match) apiKey = match[1].trim().replace(/^["']|["']$/g, '');
}

const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Key is read only from the server environment — never from the browser, so it never appears in DevTools/Network.
const anthropic = apiKey ? new Anthropic({ apiKey }) : null;

const WORKFLOW_PROMPTS = {
  prd: `You are an expert Product Manager. Generate a clear, structured Product Requirements Document (PRD) from the user's input. Include: problem statement, goals, success metrics, user stories, acceptance criteria, out-of-scope, and risks/dependencies. Use markdown with headers and bullets.`,
  spec: `You are an expert Product Manager. Turn the user's rough idea into a detailed product specification. Include: feature overview, user flows, edge cases, technical considerations, and launch checklist. Use markdown.`,
  meeting_agenda: `You are an expert PM. Create a meeting agenda from the user's input. Include: objective, discussion topics with time allocation, prep needed, and desired outcomes. Use markdown.`,
  user_stories: `You are an expert PM. Generate user stories and acceptance criteria from the user's input. Format as "As a [role], I want [goal] so that [benefit]." Add clear acceptance criteria for each. Use markdown.`,
  okrs: `You are an expert PM. Draft OKRs (Objectives and Key Results) from the user's input. One objective with 2-4 measurable key results each. Use markdown.`,
  other: `You are an expert Product Manager. Based on the user's input, generate clear, actionable requirements or documentation that a PM would use. Use markdown with headers and bullets.`,
};

app.post('/api/generate', async (req, res) => {
  const { prompt, workflowType = 'prd' } = req.body;

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Please provide a prompt.' });
  }

  if (!anthropic) {
    return res.status(500).json({
      error: 'No API key on server. Add ANTHROPIC_API_KEY to the project .env file and restart the server. The key never goes to the browser.',
    });
  }

  const systemPrompt = WORKFLOW_PROMPTS[workflowType] || WORKFLOW_PROMPTS.other;
  const userMessage = `Generate the following. Be concise but thorough.\n\n${prompt.trim()}`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    const output = textBlock ? textBlock.text : 'No output generated.';

    res.json({ output, usage: message.usage });
  } catch (err) {
    console.error('Claude API error:', err.message);
    res.status(500).json({
      error: err.message || 'Failed to generate. Check your API key and try again.',
    });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log('');
  console.log('  PM Requirements Generator');
  console.log('  Open in your browser:  http://localhost:' + PORT);
  console.log('  API key: ' + (anthropic ? 'loaded from .env' : 'NOT FOUND — add ANTHROPIC_API_KEY to .env'));
  console.log('');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const alt = Number(PORT) + 1;
    console.error('Port ' + PORT + ' is in use. Try: PORT=' + alt + ' npm start');
    console.error('Then open: http://localhost:' + alt);
  } else {
    console.error(err);
  }
  process.exit(1);
});
