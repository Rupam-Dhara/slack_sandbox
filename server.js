require('dotenv').config();
const express = require('express');
const axios = require('axios');
const { WebClient } = require('@slack/web-api');

const app = express();
app.use(express.json());

// Slack Web API client
const web = new WebClient(process.env.SLACK_BOT_TOKEN);

const scopes = [
  'chat:write',
  'chat:write.public',
  'channels:read',
  'channels:history',
  'groups:history',
  'im:history',
  'mpim:history'
].join(',');

// 1. Install link
app.get('/install', (req, res) => {
  const url = `https://slack.com/oauth/v2/authorize?client_id=${process.env.SLACK_CLIENT_ID}&scope=${encodeURIComponent(scopes)}&redirect_uri=${encodeURIComponent(process.env.SLACK_REDIRECT_URI)}`;
  res.redirect(url);
});

// 2. OAuth callback
app.get('/slack/oauth/callback', async (req, res) => {
  const code = req.query.code;
  try {
    const params = new URLSearchParams();
    params.append('code', code);
    params.append('redirect_uri', process.env.SLACK_REDIRECT_URI);

    const response = await axios.post('https://slack.com/api/oauth.v2.access', params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      auth: {
        username: process.env.SLACK_CLIENT_ID,
        password: process.env.SLACK_CLIENT_SECRET
      }
    });

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

// Messaging routes
app.post('/send', async (req, res) => {
  try {
    const { channel, text } = req.body;
    const result = await web.chat.postMessage({ channel, text });
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/schedule', async (req, res) => {
  try {
    const { channel, text, post_at } = req.body;
    const result = await web.chat.scheduleMessage({ channel, text, post_at });
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/history', async (req, res) => {
  try {
    const { channel } = req.query;
    const result = await web.conversations.history({ channel, limit: 5 });
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/update', async (req, res) => {
  try {
    const { channel, ts, text } = req.body;
    const result = await web.chat.update({ channel, ts, text });
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/delete', async (req, res) => {
  try {
    const { channel, ts } = req.body;
    const result = await web.chat.delete({ channel, ts });
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
