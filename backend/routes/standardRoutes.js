import express from "express";
import { getStandards } from "../controllers/standardController.js";

const router = express.Router();

// ดึงมาตรฐาน rice
router.get("/", getStandards);

export default router;
