import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const loadJSON = (filePath) => {
  if (!fs.existsSync(filePath)) throw new Error(`${filePath} not found`);
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

const checkLength = (length, min, max, conditionMin, conditionMax) => {
  let validMin = true;
  let validMax = true;

  if (conditionMin === "GE") validMin = length >= min;
  if (conditionMin === "GT") validMin = length > min;

  if (conditionMax === "LE") validMax = length <= max;
  if (conditionMax === "LT") validMax = length < max;

  return validMin && validMax;
};

const calculateComposition = (rawData, standard) => {
  const composition = {
    ข้าวเต็มเมล็ด: 0,
    ข้าวหักใหญ่: 0,
    ข้าวหักทั่วไป: 0,
  };

  rawData.forEach((grain) => {
    standard.standardData.forEach((sub) => {
      if (
        sub.shape.includes(grain.shape) &&
        checkLength(
          grain.length,
          sub.minLength,
          sub.maxLength,
          sub.conditionMin,
          sub.conditionMax
        )
      ) {
        if (grain.shape === "wholegrain") composition["ข้าวเต็มเมล็ด"] += 1;
        else if (
          grain.shape === "broken" &&
          grain.length >= sub.maxLength * 0.7
        )
          composition["ข้าวหักใหญ่"] += 1;
        else composition["ข้าวหักทั่วไป"] += 1;
      }
    });
  });

  const stdMap = {};
  standard.standardData.forEach((sub) => {
    stdMap[sub.name] = {
      minLength: sub.minLength,
      maxLength: sub.maxLength,
    };
  });
  const total = rawData.length;
  return Object.keys(composition).map((name) => ({
    name,
    minLength: stdMap[name]?.minLength || null,
    maxLength: stdMap[name]?.maxLength || null,
    actual: ((composition[name] / total) * 100).toFixed(2),
  }));
};

// แยก Defect (Type-based)
const calculateDefect = (rawData) => {
  const defectTypes = [
    "yellow",
    "red",
    "damage",
    "paddy",
    "chalky",
    "glutinous",
  ];
  const defect = {};

  defectTypes.forEach((type) => (defect[type] = 0));

  rawData.forEach((grain) => {
    if (defectTypes.includes(grain.type)) defect[grain.type] += 1;
  });

  const total = rawData.length;
  const totalForeign = Object.values(defect).reduce((a, b) => a + b, 0);
  defect["ปลอมปนทั้งหมด"] = totalForeign;

  return Object.keys(defect).map((name) => ({
    name,
    actual: ((defect[name] / total) * 100).toFixed(2),
  }));
};

// main service
export const processInspection = (rawInput, standardId) => {
  let rawData;
  let imageURL = null;

  if (rawInput.rawData) {
    rawData = rawInput.rawData;
  } else {
    const filePath =
      typeof rawInput === "string"
        ? rawInput
        : rawInput.filePath || path.join(__dirname, "..", "data", "raw.json");
    const rawJSON = loadJSON(filePath);
    rawData = rawJSON.grains;
    imageURL = rawJSON.imageURL || null;
  }

  if (!Array.isArray(rawData))
    throw new Error("rawData.grains is not an array");

  const standards = loadJSON(
    path.join(__dirname, "..", "data", "standards.json")
  );
  const standard = standards.find((s) => s.id === standardId);
  if (!standard) throw new Error("Standard not found");

  const composition = calculateComposition(rawData, standard);
  const defect = calculateDefect(rawData);

  return {
    composition,
    defect,
    totalSample: rawData.length,
    imageURL,
    standardName: standard.name,
  };
};
