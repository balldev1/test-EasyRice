import mongoose from "mongoose";

const HistorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    standardId: {
      type: String,
      required: true,
    },
    standardName: {
      type: String,
      required: true,
    },
    note: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      min: 0,
      max: 100000,
    },
    samplingPoint: {
      type: [String], // ["Front End", "Back End", "Other"]
      default: [],
    },
    samplingDateTime: {
      type: Date,
    },
    rawFile: {
      type: String,
    },
    imageURL: {
      type: String,
      default: null,
    },
    inspectionResult: {
      composition: [
        {
          name: String, // ข้าวเต็มเมล็ด, ข้าวหักใหญ่, ข้าวหักทั่วไป
          minLength: Number, // เพิ่ม
          maxLength: Number, // เพิ่ม
          actual: Number,
        },
      ],
      defect: [
        {
          name: String,
          actual: Number,
        },
      ],
      totalSample: Number,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const History = mongoose.model("History", HistorySchema);

export default History;
