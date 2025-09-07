import path from "path";
import fs from "fs";
import multer from "multer";
import Resume from "../models/resumeModel.js"; // your Mongoose model

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const upload = multer({ storage: storage }).single("resume"); // <-- must match frontend

// Upload handler
export const uploadResume = (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(500).json({ error: "Multer error: " + err.message });
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    try {
      const newResume = new Resume({
        filename: req.file.originalname,
        filepath: req.file.path,
        uploadedAt: new Date(),
      });
      await newResume.save();
      res.json({ success: true, resume: newResume });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  });
};
