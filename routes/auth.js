const express = require('express');
const router = express.Router();
const { register } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /api/register
router.post('/register', register);

// GET /api/dashboard -> protected
router.get('/dashboard', authMiddleware, (req, res) => {
    const username = req.user?.username || 'User';
    res.json({ message: `Welcome to your dashboard, ${username}!` });
});

module.exports = router;
