import multer from "multer";
import path from "path";
import multer from "multer";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "backend/uploads/"); // Save to backend/uploads
  },

    cb(null, Date.now() + "-" + file.originalname);
  },
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

export default upload;
