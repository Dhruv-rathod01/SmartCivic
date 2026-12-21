const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (email, subject, html) => {
    return await transporter.sendMail({
        from: `"SmartCivic" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: subject,
        html: html
    });
};

module.exports = sendEmail;