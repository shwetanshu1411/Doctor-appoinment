// import Doctor from "../models/Doctor.js";

// // Add doctor
// export const addDoctor = async (req, res) => {
//   try {
//     const { name, specialization, experience, contact } = req.body;

//     if (!name || !specialization || !experience || !contact) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newDoctor = new Doctor({ name, specialization, experience, contact });
//     await newDoctor.save();

//     res.status(201).json(newDoctor);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // Get all doctors
// export const getDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find();
//     res.json(doctors);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // Delete doctor
// export const deleteDoctor = async (req, res) => {
//   try {
//     const doctor = await Doctor.findByIdAndDelete(req.params.id);
//     if (!doctor) return res.status(404).json({ message: "Doctor not found" });
//     res.json({ message: "Doctor deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


import Doctor from "../models/Doctor.js";

// Add doctor (with photo upload support)
export const addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, contact } = req.body;

    // Validation
    if (!name || !specialization || !experience || !contact) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create doctor object
    const newDoctor = new Doctor({
      name,
      specialization,
      experience,
      contact,
      photo: req.file ? `/uploads/${req.file.filename}` : null, // ✅ Save photo path if uploaded
    });

    await newDoctor.save();
    res.status(201).json(newDoctor);
  } catch (err) {
    console.error("❌ Error adding doctor:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    console.error("❌ Error fetching doctors:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update doctor
export const updateDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, contact } = req.body;
    const updateData = { name, specialization, experience, contact };

    if (req.file) {
      updateData.photo = `/uploads/${req.file.filename}`;
    }

    const doctor = await Doctor.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  } catch (err) {
    console.error("❌ Error updating doctor:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete doctor
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting doctor:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
