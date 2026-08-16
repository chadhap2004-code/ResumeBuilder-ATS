const express = require("express");
const router = express.Router();
const {createResume, getResume, updateResume, deleteResume} = require("../controllers/resumeController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/create" , authMiddleware , createResume);
router.get("/my-resume" , authMiddleware , getResume);
router.put("/update" , authMiddleware , updateResume);
router.delete("/delete" , authMiddleware , deleteResume);
module.exports = router;