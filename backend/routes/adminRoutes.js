


import express from "express";
import multer from "multer";
import path from "path";
import { addDoctor, getDoctors, deleteDoctor } from "../controllers/adminController.js";

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// Routes
router.post("/doctors", upload.single("photo"), addDoctor);
router.get("/doctors", getDoctors);
router.delete("/doctors/:id", deleteDoctor);

export default router;
