import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import historyRoutes from "./routes/historyRoutes.js";
import standardRoutes from "./routes/standardRoutes.js";

const app = express();
const PORT = 3333;

app.use(cors());

app.use(express.json());

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/rice_inspection";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/standard", standardRoutes);
app.use("/api/history", historyRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
