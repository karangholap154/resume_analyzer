import express from "express";
import { uploadResume } from "../controllers/resumeController.js";

const router = express.Router();

router.post("/resumes", uploadResume);
router.get("/resumes", async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ uploadedAt: -1 });
    res.json({ success: true, data: resumes });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
