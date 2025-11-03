const User = require('../models/User');
const bcrypt = require('bcrypt');
const { isStrongPassword } = require('../utils/passwordValidator');
const { generateToken } = require('../utils/jwt');

const SALT_ROUNDS = 10;

async function register(req, res) {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'username, email and password are required' });
        }

        // password strength
        if (!isStrongPassword(password)) {
            return res.status(400).json({
                error: 'Weak password. Must be at least 8 chars and include a number and a special character.'
            });
        }

        // check duplicates
        const existing = await User.findOne({ $or: [{ email }, { username }] });
        if (existing) {
            if (existing.email === email) return res.status(409).json({ error: 'Email already exists' });
            if (existing.username === username) return res.status(409).json({ error: 'Username already exists' });
            return res.status(409).json({ error: 'User already exists' });
        }

        const hashed = await bcrypt.hash(password, SALT_ROUNDS);

        const user = new User({ username, email, password: hashed });
        await user.save();

        const token = generateToken(user);

        // return safe user object (no password)
        const userSafe = {
            _id: user._id,
            username: user.username,
            email: user.email,
            createdAt: user.createdAt
        };

        return res.status(201).json({ token, user: userSafe });
    } catch (err) {
        console.error('Register error:', err);
        // handle duplicate-key race condition gracefully
        if (err.code === 11000) {
            return res.status(409).json({ error: 'Duplicate field' });
        }
        return res.status(500).json({ error: 'Server error' });
    }
}

module.exports = { register };
