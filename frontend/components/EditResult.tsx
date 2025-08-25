import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Props {
  data: any;
  onSubmit: (updateData: any) => void;
}

const parseDateTimeLocal = (isoString: string) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

const EditResult: React.FC<Props> = ({ data, onSubmit }) => {
  const [note, setNote] = useState(data.note || "");
  const [price, setPrice] = useState(data.price?.toString() || "");
  const [samplingPoint, setSamplingPoint] = useState<string[]>(
    data.samplingPoint || []
  );
  const [samplingDateTime, setSamplingDateTime] = useState(
    parseDateTimeLocal(data.samplingDateTime)
  );

  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setIsDirty(
      note !== (data.note || "") ||
        price !== (data.price?.toString() || "") ||
        samplingDateTime !== parseDateTimeLocal(data.samplingDateTime) ||
        JSON.stringify(samplingPoint) !==
          JSON.stringify(data.samplingPoint || [])
    );
  }, [note, price, samplingPoint, samplingDateTime, data]);

  const toggleSamplingPoint = (point: string) => {
    const updated = samplingPoint.includes(point)
      ? samplingPoint.filter((p) => p !== point)
      : [...samplingPoint, point];
    setSamplingPoint(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      note,
      price: price === "" ? null : price,
      samplingPoint,
      samplingDateTime,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-lg mx-auto space-y-4">
      <div>
        <label>Note</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="textarea textarea-bordered w-full text-white"
        />
      </div>

      <div>
        <label>Price</label>
        <input
          type="number"
          placeholder="Price"
          min={0}
          max={100000}
          step={0.01}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="input input-bordered w-full text-white"
        />
      </div>

      <div className="flex flex-col space-x-4">
        <label>Sampling Point</label>
        <div className="flex flex-row space-x-4 items-center">
          {["Front End", "Back End", "Other"].map((point) => (
            <label key={point} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={samplingPoint.includes(point)}
                onChange={() => toggleSamplingPoint(point)}
                className="checkbox checkbox-primary text-white"
              />
              <span>{point}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label>Date/Time of Sampling</label>
        <input
          type="datetime-local"
          value={samplingDateTime}
          onChange={(e) => setSamplingDateTime(e.target.value)}
          className="input input-bordered w-full text-white"
        />
      </div>

      {/* Submit */}
      <div className="flex items-center justify-end gap-5">
        <Link to="/">
          <button className="btn bg-white text-green-600 border-green-600">
            Cancel
          </button>
        </Link>
        <button
          type="submit"
          className={`btn !bg-green-700 !text-white  !border-none ${
            !isDirty ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!isDirty}>
          Submit
        </button>
      </div>
    </form>
  );
};

export default EditResult;
