const crypto = require("crypto");
const sendEmail = require("./sendEmail");

const OTP_EXPIRY = 5 * 60 * 1000;
const OTP_RESEND_DELAY = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

const generateOTP = () => {
    return crypto.randomInt(100000, 1000000).toString();
};

const hashOTP = (otp) => {
    return crypto
        .createHmac("sha256", process.env.OTP_SECRET)
        .update(otp)
        .digest("hex");
};

const sendOTP = async (email, otp) => {
    await sendEmail(
        email,
        "SmartCivic - Email Verification",
        `
        <h2>SmartCivic Email Verification</h2>

        <p>Your verification code is:</p>

        <h1>${otp}</h1>

        <p>This code is valid for 5 minutes.</p>

        <p>Please do not share this code with anyone.</p>

        <p>Regards,<br>SmartCivic Team</p>
        `
    );
};

module.exports = {
    generateOTP,
    hashOTP,
    sendOTP,
    OTP_EXPIRY,
    OTP_RESEND_DELAY,
    MAX_OTP_ATTEMPTS
};