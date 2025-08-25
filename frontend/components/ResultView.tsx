import React from "react";
import { Link } from "react-router-dom";

interface Props {
  data: any;
  onEdit: () => void;
}

const ResultView: React.FC<Props> = ({ data, onEdit }) => {
  const {
    inspectionResult,
    note,
    createdAt,
    updatedAt,
    _id,
    imageURL,
    standardName,
  } = data;

  return (
    <div className="flex flex-col gap-5 mt-5 max-w-6xl mx-auto">
      <h2 className="text-4xl text-center">Inspection</h2>
      <div className="flex w-full gap-5">
        <div className="w-1/3 flex gap-5 flex-col ">
          <div>
            {imageURL ? (
              <img
                src={imageURL}
                alt="Inspection"
                className=" h-auto rounded-md shadow-md"
              />
            ) : (
              <p>No image available</p>
            )}
          </div>
          <div className="flex items-center justify-end gap-5">
            <Link to="/">
              <button className="btn bg-white text-green-600 border-green-600">
                Cancel
              </button>
            </Link>
            <button onClick={onEdit} className="btn bg-green-700 border-none">
              Edit
            </button>
          </div>
        </div>
        <div className=" w-full flex flex-col gap-5 text-black">
          <div className="card grid grid-cols-2 bg-white shadow p-4 space-y-2">
            <div className="flex flex-col">
              <label>Create Date - Time</label>
              {createdAt}
            </div>
            <div className="flex flex-col">
              <label>Inspection ID:</label>
              {_id}
            </div>
            <div className="flex flex-col">
              <label>Standard:</label>
              {standardName}
            </div>
            <div className="flex flex-col">
              <label>Total Sample:</label>
              {inspectionResult.totalSample}
            </div>
            <div className="flex flex-col">
              <label>Update Date - Time:</label>
              {updatedAt}
            </div>
          </div>

          <div className=" w-full flex flex-col gap-5 text-black">
            <div className="card grid grid-cols-2 bg-white shadow p-4 space-y-2">
              <div className="flex flex-col">
                <label>Note</label>
                {note}
              </div>
            </div>
          </div>

          <div className="card bg-white shadow p-4 space-y-2">
            <h2 className="text-xl font-bold">Composition</h2>
            <table className="table w-full">
              <thead>
                <tr className="text-black">
                  <th>Name</th>
                  <th>Length</th>
                  <th>Actual (%)</th>
                </tr>
              </thead>
              <tbody>
                {inspectionResult.composition.map((c: any, idx: number) => (
                  <tr key={idx}>
                    <td>{c.name}</td>
                    <td>
                      {c.minLength !== null && c.maxLength !== null
                        ? `${c.minLength} - ${c.maxLength}`
                        : c.maxLength ?? "-"}{" "}
                    </td>
                    <td>{c.actual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card bg-white shadow p-4 space-y-2">
            <h2 className="text-xl font-bold">Defect Rice</h2>
            <table className="table w-full">
              <thead>
                <tr className="text-black">
                  <th>Name</th>
                  <th>Actual (%)</th>
                </tr>
              </thead>
              <tbody>
                {inspectionResult.defect.map((d: any, idx: number) => (
                  <tr key={idx}>
                    <td>{d.name}</td>
                    <td>{d.actual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
