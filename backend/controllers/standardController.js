import fs from "fs";
import path from "path";

// ดึงมาตรฐาน rice
export const getStandards = (req, res) => {
  try {
    const standards = JSON.parse(
      // อ่าน data/standards.json
      fs.readFileSync(path.join("data", "standards.json"))
    );
    res.json(standards);
  } catch (err) {
    res.status(500).json({ message: "Error reading standards" });
  }
};
