const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Event = require('../models/Event');
const User = require('../models/User');

// @route   GET api/events
// @desc    Get all cleanup events
// @access  Public
router.get('/', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 }); // Sort by upcoming date
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/events/register/:id
// @desc    Register the logged-in user for an event
// @access  Private
router.post('/register/:id', authMiddleware, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found.' });
        }

        // Check if user is already registered
        if (event.registrants.some(r => r.user.toString() === req.user.id)) {
            return res.status(400).json({ msg: 'You are already registered for this event.' });
        }

        event.registrants.unshift({ user: req.user.id });
        await event.save();

        // We send back the whole event so the frontend can update the registrant count
        res.json(event);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// --- Optional: Route to add a new event (for admins) ---
// This is a simple version. In a real app, you'd have admin-level authorization.
router.post('/create', authMiddleware, async (req, res) => {
    const { title, description, location, date, organizer } = req.body;
    try {
        const newEvent = new Event({ title, description, location, date, organizer });
        const event = await newEvent.save();
        res.status(201).json(event);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;