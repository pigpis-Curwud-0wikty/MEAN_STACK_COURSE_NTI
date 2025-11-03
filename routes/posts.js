const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const User = require("../models/User");
const fs = require("fs");
const path = require("path");

// POST /posts
router.post("/", async (req, res) => {
    try {
        const { title, content, author } = req.body;
        if (!title || !content || !author)
            return res.status(400).json({ error: "title, content, and author are required" });

        const userExists = await User.findById(author);
        if (!userExists) return res.status(404).json({ error: "Author not found" });

        const post = new Post({ title, content, author });
        const savedPost = await post.save();
        res.status(201).json(savedPost);
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
});

// GET /posts (with optional ?lean=true)
router.get("/", async (req, res) => {
    try {
        const useLean = req.query.lean === "true";
        let query = Post.find().populate("author", "name");
        if (useLean) query = query.lean();
        const posts = await query;
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: "Server error", details: err.message });
    }
});

// GET /posts/export
router.get("/export", async (req, res) => {
    try {
        const filePath = path.join(__dirname, "..", "posts.txt");
        const writeStream = fs.createWriteStream(filePath);
        const cursor = Post.find().populate("author", "name").cursor();

        for await (const post of cursor) {
            const line = `Title: ${post.title}, Author: ${post.author?.name || "Unknown"}\n`;
            writeStream.write(line);
        }

        writeStream.end();
        writeStream.on("finish", () => {
            res.send("Export finished, file saved as posts.txt");
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to export posts", details: err.message });
    }
});

module.exports = router;
