// backend/middleware/adminOnly.js
import { clerkClient } from "@clerk/express";

const adminOnly = async (req, res, next) => {
  try {
    const { userId } = req.auth;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await clerkClient.users.getUser(userId);
    const email = user.primaryEmailAddress?.emailAddress;

    if (email !== "shwetanshuthakur149@gmail.com") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    next();
  } catch (err) {
    console.error("Admin check error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export default adminOnly;
