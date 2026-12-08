const express = require("express");

const router = express.Router();

const { chatbot } = require("../controllers/chatbot.controller");

const isLoggedin = require("../middleware/auth.middleware");

router.post("/chatbot", isLoggedin, chatbot);

module.exports = router;