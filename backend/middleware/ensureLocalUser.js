// middleware/ensureLocalUser.js
import { getAuth } from "@clerk/express";

const ensureLocalUser = (req, res, next) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: Please login first" });
    }

    req.userId = userId; // Clerk userId ko request me daal do
    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(500).json({ message: "Authentication failed" });
  }
};

export default ensureLocalUser;
