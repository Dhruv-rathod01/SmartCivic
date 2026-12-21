const crypto = require("crypto");
const otpModel = require("../models/otp");

const {
    hashOTP,
    MAX_OTP_ATTEMPTS
} = require("../utils/otp");

const verifyOTP = async (req, res, next) => {

    try {

        let { username, name, email, password, otp, challengeId } = req.body;

        if (
            ![username, name, email, password, otp, challengeId]
                .every(value => typeof value === "string" && value.trim()) ||
            !/^\d{6}$/.test(otp)
        ) {
            return res.status(400).json({
                message: "Valid registration details and OTP are required"
            });
        }

        email = email.trim().toLowerCase();

        const record = await otpModel.findOne({
            email,
            challengeId,
            purpose: "register"
        });

        if (!record || record.expiresAt <= new Date()) {
            return res.status(400).json({
                message: "OTP expired or not found"
            });
        }

        if (record.attempts >= MAX_OTP_ATTEMPTS) {
            return res.status(429).json({
                message: "Maximum OTP attempts exceeded"
            });
        }

        const hashedOTP = hashOTP(otp);

        const isMatch = crypto.timingSafeEqual(
            Buffer.from(hashedOTP, "hex"),
            Buffer.from(record.otp, "hex")
        );

        if (!isMatch) {

            await otpModel.updateOne(
                {
                    _id: record._id,
                    challengeId,
                    attempts: { $lt: MAX_OTP_ATTEMPTS }
                },
                {
                    $inc: { attempts: 1 }
                }
            );

            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        const verified = await otpModel.findOneAndDelete({
            _id: record._id,
            otp: hashedOTP,
            challengeId,
            purpose: "register",
            expiresAt: { $gt: new Date() },
            attempts: { $lt: MAX_OTP_ATTEMPTS }
        });

        if (!verified) {
            return res.status(400).json({
                message: "OTP is no longer valid"
            });
        }

        req.body.email = verified.email;

        next();

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "OTP verification failed"
        });

    }
};

module.exports = verifyOTP;