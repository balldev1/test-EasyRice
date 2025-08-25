import express from "express";
import multer from "multer";
import {
  createInspection,
  getHistory,
  getHistoryById,
  updateHistory,
  deleteHistory,
} from "../controllers/historyController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/", upload.single("rawFile"), createInspection);
router.get("/", getHistory);
router.get("/:id", getHistoryById);
router.put("/:id", updateHistory);
router.delete("/", deleteHistory);
router.delete("/:id", deleteHistory);

export default router;
