const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const INSTANCE_ID = process.env.INSTANCE_ID;
const TOKEN = process.env.TOKEN;
const GEMINI_KEY = process.env.GEMINI_KEY;

app.post('/webhook', async (req, res) => {
    const msg = req.body.data;
    if (msg && msg.body && msg.body.endsWith('؟')) {
        try {
            const response = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
                contents: [{ parts: [{ text: msg.body }] }]
            });
            const reply = response.data.candidates[0].content.parts[0].text;
            await axios.post(`https://api.ultramsg.com/${INSTANCE_ID}/messages/chat`, {
                token: TOKEN,
                to: msg.from,
                body: reply
            });
        } catch (e) { console.log("Error!"); }
    }
    res.sendStatus(200);
});

app.listen(3000, () => console.log('Bot is running!'));
