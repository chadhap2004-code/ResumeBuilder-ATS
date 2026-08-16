const express = require("express");
const router = express.Router();

const {getATSScore } = require("../controllers/atsController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/score" , authMiddleware , getATSScore);

module.exports = router;