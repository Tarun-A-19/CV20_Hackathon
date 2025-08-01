const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Pickup = require('../models/Pickup');
const User = require('../models/User');

// @route   POST api/rewards/schedule
// @desc    Schedule a new waste pickup
// @access  Private
router.post('/schedule', authMiddleware, async (req, res) => {
    const { pickupDate } = req.body;
    if (!pickupDate) {
        return res.status(400).json({ msg: 'Please select a pickup date.' });
    }

    try {
        // Optional: Check if user already has a pickup scheduled this week
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const recentPickup = await Pickup.findOne({ user: req.user.id, createdAt: { $gte: oneWeekAgo } });

        if (recentPickup) {
            return res.status(400).json({ msg: 'You can only schedule one pickup per week.' });
        }

        const newPickup = new Pickup({
            user: req.user.id,
            pickupDate,
        });

        await newPickup.save();
        res.status(201).json(newPickup);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/rewards/history
// @desc    Get user's pickup history
// @access  Private
router.get('/history', authMiddleware, async (req, res) => {
    try {
        const pickups = await Pickup.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(pickups);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/rewards/complete/:id
// @desc    Mark a pickup as complete and award points (simulation)
// @access  Private
router.post('/complete/:id', authMiddleware, async (req, res) => {
    try {
        const pickup = await Pickup.findById(req.params.id);
        if (!pickup || pickup.user.toString() !== req.user.id) {
            return res.status(404).json({ msg: 'Pickup not found.' });
        }
        if (pickup.status === 'Completed') {
            return res.status(400).json({ msg: 'This pickup has already been completed.' });
        }

        const points = Math.floor(Math.random() * 50) + 10; // Random points between 10 and 60
        pickup.status = 'Completed';
        pickup.pointsAwarded = points;
        await pickup.save();

        const user = await User.findById(req.user.id);
        user.rewardPoints += points;
        await user.save();

        res.json({ pickup, userPoints: user.rewardPoints });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;