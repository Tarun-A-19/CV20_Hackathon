const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// @route   POST api/chat
// @desc    Handle chat completions with Groq AI
// @access  Public (can be protected with authMiddleware if needed)
router.post('/', async (req, res) => {
    const { messages } = req.body;

    if (!messages) {
        return res.status(400).json({ error: 'Messages are required.' });
    }

    try {
        const stream = await groq.chat.completions.create({
            messages,
            model: "llama3-8b-8192", // A fast and capable model
            stream: true,
        });

        // Set headers for streaming
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || "";
            res.write(content);
        }
        res.end();

    } catch (error) {
        console.error('Error with Groq API:', error);
        res.status(500).send('An error occurred with the AI service.');
    }
});

module.exports = router;