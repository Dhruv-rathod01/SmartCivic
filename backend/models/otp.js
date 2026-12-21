const mongoose = require("mongoose");

const otpSchema = mongoose.Schema({

    email: {
        type: String,
        required: true
    },

    otp: {
        type: String,
        required: true
    },

    purpose: {
        type: String,
        enum: ["register", "login", "forgot-password"],
        required: true
    },

    challengeId: {
        type: String,
        required: true
    },

    attempts: {
        type: Number,
        default: 0
    },

    lastSent: {
        type: Date,
        default: Date.now
    },

    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }

});

otpSchema.index(
    { email: 1, purpose: 1 },
    { unique: true }
);

module.exports = mongoose.model("otp", otpSchema);