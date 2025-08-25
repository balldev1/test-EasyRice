import History from "../models/historyModel.js";
import { processInspection } from "../services/inspectionService.js";
import path from "path";
import mongoose from "mongoose";

export const createInspection = async (req, res) => {
  try {
    const {
      name,
      standardId,
      note,
      price,
      samplingPoint,
      samplingDateTime,
      rawData,
    } = req.body;

    let filePath = null;
    if (req.file) {
      filePath = req.file.path;
    } else if (!rawData) {
      filePath = path.join("data", "raw.json");
    }

    const inspectionResult = processInspection(
      { filePath, rawData },
      standardId
    );

    const history = await History.create({
      name,
      standardId,
      standardName: inspectionResult.standardName,
      note,
      price,
      samplingPoint,
      samplingDateTime,
      rawFile: req.file
        ? req.file.originalname
        : rawData
        ? "uploadedViaAPI"
        : "raw.json",
      inspectionResult,
      imageURL: inspectionResult.imageURL,
    });

    res.status(201).json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getHistory = async (req, res) => {
  try {
    let { page = 1, limit = 10, id, fromDate, toDate } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const query = {};
    if (id) {
      if (mongoose.Types.ObjectId.isValid(id)) {
        query._id = id;
      } else {
        return res.json({ total: 0, page, limit, histories: [] });
      }
    }

    if (fromDate || toDate) {
      query.createdAt = {};
      if (fromDate) {
        const from = new Date(fromDate);
        from.setHours(0, 0, 0, 0);
        query.createdAt.$gte = from;
      }
      if (toDate) {
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999);
        query.createdAt.$lte = to;
      }
    }

    const histories = await History.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await History.countDocuments(query);

    res.json({ total, page, limit, histories });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getHistoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const history = await History.findById(id);

    if (!history)
      return res.status(404).json({ message: "Inspection not found" });

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateHistory = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedHistory = await History.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedHistory)
      return res.status(404).json({ message: "Inspection not found" });

    res.json(updatedHistory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteHistory = async (req, res) => {
  try {
    const { id } = req.params; // สำหรับ /history/:id
    if (id) {
      await History.findByIdAndDelete(id);
      return res
        .status(200)
        .json({ success: true, message: "Deleted 1 history" });
    }

    const { ids } = req.body;
    if (Array.isArray(ids)) {
      await History.deleteMany({ _id: { $in: ids } });
      return res
        .status(200)
        .json({ success: true, message: `Deleted ${ids.length} histories` });
    }

    res.status(400).json({ success: false, message: "No id(s) provided" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
