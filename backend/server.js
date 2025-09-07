import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import resumeRoutes from "./routes/resumeRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // to serve uploaded files

app.use("/api", resumeRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/resumeDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
