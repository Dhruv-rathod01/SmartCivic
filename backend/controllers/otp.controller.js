const crypto = require("crypto");
const otpModel = require("../models/otp");
const userModel = require("../models/user");

const {
    generateOTP,
    hashOTP,
    sendOTP,
    OTP_EXPIRY,
    OTP_RESEND_DELAY
} = require("../utils/otp");

const sendRegistrationOTP = async (req, res) => {

    try {

        let { email } = req.body;

        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                message: "Valid email is required"
            });
        }

        email = email.trim().toLowerCase();

        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const otp = generateOTP();

        const challengeId = crypto.randomBytes(32).toString("hex");

        const now = new Date();

        await otpModel.findOneAndUpdate(
            {
                email,
                purpose: "register",
                lastSent: {
                    $lte: new Date(Date.now() - OTP_RESEND_DELAY)
                }
            },
            {
                $set: {
                    email,
                    otp: hashOTP(otp),
                    purpose: "register",
                    challengeId,
                    attempts: 0,
                    lastSent: now,
                    expiresAt: new Date(Date.now() + OTP_EXPIRY)
                }
            },
            {
                upsert: true,
                new: true
            }
        );

        await sendOTP(email, otp);

        return res.status(200).json({
            success: true,
            challengeId,
            message: "OTP sent successfully"
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(429).json({
                message: "Please wait before requesting another OTP"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to send OTP"
        });

    }
};

module.exports = {
    sendRegistrationOTP
};