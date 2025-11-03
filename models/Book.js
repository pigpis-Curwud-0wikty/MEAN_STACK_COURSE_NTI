const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    author: {
        type: String,
        required: [true, "Author is required"],
        trim: true,
    },
    publishedYear: {
        type: Number,
        min: [1900, "Year must be >= 1900"],
        max: [new Date().getFullYear(), "Year cannot be in the future"],
    },
    genres: {
        type: [String],
        default: [],
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
});


bookSchema.methods.getBookInfo = function () {
    return `The book '${this.title}' is written by ${this.author}.`;
};


bookSchema.statics.findByGenre = function (genre) {
    return this.find({ genres: genre });
};


bookSchema.pre("save", function (next) {
    console.log(`Saving book: ${this.title}`);
    next();
});

bookSchema.post("save", function (doc, next) {
    console.log(`Saved book: ${doc.title}`);
    next();
});

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
