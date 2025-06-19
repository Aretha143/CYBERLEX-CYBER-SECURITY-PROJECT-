// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const messages = req.body.messages;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    res.json({ reply: response.data.choices[0].message.content });
  } catch (err) {
    console.error('❌ OpenAI API error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to get response from OpenAI.' });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 ChatGPT backend running at http://localhost:${PORT}`);
});
