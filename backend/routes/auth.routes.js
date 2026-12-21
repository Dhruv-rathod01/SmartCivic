const express = require("express");
const router = express.Router();

const {
    login,
    register,
    logout,
    forgot,
    updateprofile,
    updatepassword
} = require("../controllers/auth.controller");
const rateLimit = require("../middleware/rateLimit.middleware");
const isLoggedin = require("../middleware/auth.middleware");
const {
    sendRegistrationOTP
} = require("../controllers/otp.controller");
const verifyOTP = require("../middleware/otp.middleware");

router.post("/login",rateLimit,  login);
router.post("/register", rateLimit, verifyOTP, register);
router.post("/send-otp", rateLimit, sendRegistrationOTP);
router.get("/logout", logout);
router.post("/update-profile" , isLoggedin ,updateprofile);
router.post("/update-password" , isLoggedin ,updatepassword)


module.exports = router;