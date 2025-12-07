// import express from "express";
// import dotenv from "dotenv";
// import { connectDB } from "./config/db.js";

// import AdminRoutes from "./routes/admin.routes.js";
// import { errorHandler } from "./middleware/errorHandler.js";

// dotenv.config();

// const app = express();
// app.use(express.json());

// // Health check


// // Routes
// app.use("/api/admin", AdminRoutes);
// // app.use("/api", doctorRoutes);
// // app.use("/api", bookingRoutes);

// // Error handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 8000;

// // ✅ Start server only after DB connects
// const startServer = async () => {
//   try {
//     await connectDB();
//     app.listen(PORT, () =>
//       console.log(`🚀 Server running on http://localhost:${PORT}`)
//     );
//   } catch (err) {
//     console.error("❌ Failed to start server:", err.message);
//     process.exit(1);
//   }
// };

// startServer();
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import adminRoutes from "./routes/adminRoutes.js";
import slotRoutes from "./routes/slotRoutes.js";
import process from "process";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// 🔹 Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Serve uploads folder as static
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/slots", slotRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
