const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST /users
router.post("/", async (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) return res.status(400).json({ error: "Name and Email are required" });

        const user = new User({ name, email });
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ error: "Email already exists" });
        res.status(500).json({ error: "Server error", details: err.message });
    }
});

module.exports = router;
