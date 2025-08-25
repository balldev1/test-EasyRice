import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

interface Props {
  standards: { id: string; name: string }[];
  onSubmit: (data: FormData) => void;
}

const InspectionForm: React.FC<Props> = ({ standards, onSubmit }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [standardId, setStandardId] = useState("");
  const [note, setNote] = useState("");
  const [price, setPrice] = useState("");
  const [samplingPoint, setSamplingPoint] = useState<string[]>([]);
  const [samplingDateTime, setSamplingDateTime] = useState("");
  const [rawFile, setRawFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const isFormValid =
    name.trim() !== "" && standardId !== "" && note.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!standardId) newErrors.standardId = "Standard is required";
    if (!note.trim()) newErrors.note = "Note is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      alert("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("standardId", standardId);
    formData.append("note", note);
    if (price !== "") formData.append("price", price.toString());
    formData.append("samplingPoint", JSON.stringify(samplingPoint));
    formData.append("samplingDateTime", samplingDateTime);
    if (rawFile) formData.append("rawFile", rawFile);

    try {
      await onSubmit(formData);
      alert("สร้าง Inspection สำเร็จ!");
      navigate("/");
    } catch (err: any) {
      alert("เกิดข้อผิดพลาด: " + (err.message || "Unknown error"));
    }
  };

  const toggleSamplingPoint = (point: string) => {
    if (samplingPoint.includes(point)) {
      setSamplingPoint(samplingPoint.filter((p) => p !== point));
    } else {
      setSamplingPoint([...samplingPoint, point]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-lg mx-auto space-y-4">
      <h2 className=" text-4xl text-center">Create Inspection</h2>
      {/* Name */}
      <div>
        <label>Name*</label>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`input input-bordered w-full !text-white${
            errors.name ? "input-error" : ""
          }`}
          required
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      {/* Standard */}
      <div>
        <label>Standard*</label>
        <select
          value={standardId}
          onChange={(e) => setStandardId(e.target.value)}
          className={`select select-bordered w-full !text-white${
            errors.standardId ? "select-error" : ""
          }`}
          required>
          <option value="">Select Standard</option>
          {standards.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {errors.standardId && (
          <p className="text-red-500 text-sm">{errors.standardId}</p>
        )}
      </div>

      {/* Upload */}
      <div>
        <label>Upload File*</label>
        <input
          type="file"
          accept=".json"
          onChange={(e) => setRawFile(e.target.files?.[0] || null)}
          className="file-input file-input-bordered w-full !text-white"
        />
      </div>

      {/* Note */}
      <div>
        <label>Note</label>
        <textarea
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={`textarea textarea-bordered w-full !text-white ${
            errors.note ? "textarea-error" : ""
          }`}
          required
        />
        {errors.note && <p className="text-red-500 text-sm">{errors.note}</p>}
      </div>

      {/* Price */}
      <div>
        <label>Price*</label>
        <input
          type="number"
          placeholder="Price"
          min={0}
          max={100000}
          step={0.01}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="input input-bordered w-full !text-white"
        />
      </div>

      {/* Sampling Point */}
      <div className="flex flex-col space-x-4 ">
        <label className="mr-2">Sampling Point</label>
        <div className="flex flex-row space-x-4 items-center">
          {["Front End", "Back End", "Other"].map((point) => (
            <label key={point} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={samplingPoint.includes(point)}
                onChange={() => toggleSamplingPoint(point)}
                className="checkbox checkbox-primary  !text-white"
              />
              <span>{point}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date/Time of Sampling */}
      <div>
        <label className="mr-2">Date/Time of Sampling</label>
        <input
          type="datetime-local"
          value={samplingDateTime}
          onChange={(e) => setSamplingDateTime(e.target.value)}
          className="input input-bordered w-full !text-white"
        />
      </div>
      <div className="flex items-center justify-end gap-5">
        <Link to="/">
          <button className="btn bg-white text-green-600 border-green-600">
            Cancel
          </button>
        </Link>
        <button
          type="submit"
          className={`btn !bg-green-600 !text-white ${
            !isFormValid ? " cursor-not-allowed" : " "
          }`}
          disabled={!isFormValid}>
          Submit
        </button>
      </div>
    </form>
  );
};

export default InspectionForm;
