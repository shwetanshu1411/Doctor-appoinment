import express from "express";
import { addDoctor, getDoctors, updateDoctor, deleteDoctor } from "../controllers/adminController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Get all doctors
router.get("/", getDoctors);

// Add a doctor (with photo upload)
router.post("/", upload.single("photo"), addDoctor);

// Update a doctor (with photo upload)
router.put("/:id", upload.single("photo"), updateDoctor);

// Delete a doctor
router.delete("/:id", deleteDoctor);

export default router;
// import express from "express";

// const router = express.Router();

// // Example route to get all doctors
// router.get("/", (req, res) => {
//   res.json({ message: "All doctors will be fetched here" });
// });

// // Example route to add a doctor
// router.post("/", (req, res) => {
//   res.json({ message: "Doctor added successfully" });
// });

// export default router;
