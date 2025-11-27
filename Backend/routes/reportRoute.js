// import express from "express";
// import multer from "multer";
// import { generateAuditReport } from "../controllers/reportController.js";

// const router = express.Router();

// // ⭐ Multer storage — images memory buffer me aayenge
// const upload = multer({ storage: multer.memoryStorage() });

// // ⭐ Route with multer fields
// router.post(
//   "/generate",
//   upload.fields([
//     { name: "sealImage", maxCount: 1 },
//     { name: "signImage", maxCount: 1 }
//   ]),
//   generateAuditReport
// );

// export default router;
import express from "express";
import multer from "multer";
import { generateAuditReport } from "../controllers/reportController.js";

const router = express.Router();

/* ==========================================================
   1️⃣ Multer Memory Storage — FAST + SAFE
   ========================================================== */
const storage = multer.memoryStorage();

/* ==========================================================
   2️⃣ File Validation — BLOCK unsafe uploads
   ========================================================== */
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];

  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only PDF, JPG, PNG allowed"), false);
  }
  cb(null, true);
};

/* ==========================================================
   3️⃣ Upload Limits — Prevent Server Overload
   ========================================================== */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 3 * 1024 * 1024, // 3 MB per file
  },
});

/* ==========================================================
   4️⃣ Route — Clean, Fast, Safe
   ========================================================== */
router.post(
  "/generate",
  upload.fields([
    { name: "sealImage", maxCount: 1 },
    { name: "signImage", maxCount: 1 },
  ]),

  // If multer fails → return clean JSON error
  (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ success: false, message: err.message });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    next();
  },

  generateAuditReport
);

export default router;
