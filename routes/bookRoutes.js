const express = require("express");
const Book = require("../models/Book");
const router = express.Router();

//  Route 1: Create Book
router.post("/", async (req, res) => {
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();
        res.status(201).json(savedBook);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//  Route 2: Get All Books
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//  Route 3: Get Book by ID
router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: "Book not found." });
        res.json(book);
    } catch (err) {
        res.status(400).json({ error: "Invalid ID format." });
    }
});

// Route 4: Update Book by ID
router.put("/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedBook) return res.status(404).json({ message: "Book not found." });
        res.json(updatedBook);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

//  Route 5: Delete Book by ID
router.delete("/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return res.status(404).json({ message: "Book not found." });
        res.json({ message: `Deleted book: ${deletedBook.title}` });
    } catch (err) {
        res.status(400).json({ error: "Invalid ID format." });
    }
});

//  Route 6: Find Books by Genre
router.get("/genre/:genre", async (req, res) => {
    try {
        const books = await Book.findByGenre(req.params.genre);
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
