import mongoose from "mongoose";

const SubStandardSchema = new mongoose.Schema({
  key: String,
  name: String, // ชื่อ subStandard
  minLength: Number,
  maxLength: Number,
  conditionMin: { type: String, enum: ["GE", "GT"] },
  conditionMax: { type: String, enum: ["LE", "LT"] },
  shape: [String], // ["wholegrain", "broken"]
});

const StandardSchema = new mongoose.Schema({
  name: String,
  createDate: Date,
  standardData: [SubStandardSchema],
});

const Standard = mongoose.model("Standard", StandardSchema);

export default Standard;
