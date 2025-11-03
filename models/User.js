const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password:{
        type: String,
        required: true
    },
    refreshToken: {
        type: String,
        default: null
    },
    resetTokenVersion: {
        type: Number,
        default: 0
    }
}, {timestamps: true});

module.exports = mongoose.model("User" , UserSchema)