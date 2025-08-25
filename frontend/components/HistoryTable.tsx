import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface Props {
  data: any[];
  onDelete?: (ids: string[]) => void;
  onSearch?: (filters: {
    id?: string;
    fromDate?: string;
    toDate?: string;
  }) => void;
  onView?: (id: string) => void | Promise<void>;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

const HistoryTable: React.FC<Props> = ({
  data,
  onDelete,
  onSearch,
  page = 1,
  totalPages = 1,
  onPageChange,
}) => {
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ id: searchId, fromDate, toDate });
      setSelectedIds([]);
    }
  };

  const handleFilterClear = () => {
    setSearchId("");
    setFromDate("");
    setToDate("");
    setSelectedIds([]);

    if (onSearch) onSearch({});
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleDeleteSelected = async () => {
    if (!onDelete || selectedIds.length === 0) return;

    // แสดง confirm dialog
    const confirmMessage =
      selectedIds.length === 1
        ? "คุณแน่ใจว่าจะลบรายการนี้หรือไม่?"
        : `คุณแน่ใจว่าจะลบ ${selectedIds.length} รายการนี้หรือไม่?`;

    if (!window.confirm(confirmMessage)) return;

    try {
      // ลบ
      if (selectedIds.length === 1) {
        await onDelete(selectedIds[0] as any);
      } else {
        await onDelete(selectedIds);
      }
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการลบ");
    }
  };

  return (
    <div className="flex flex-col gap-5 p-4 max-w-6xl mx-auto mt-10 ">
      {/* Search & Create */}
      <div className="flex flex-col bg-white p-5">
        <Link to="/create" className="my-5 flex justify-end">
          <button className="btn bg-green-700 border-none">
            + Create Inspection
          </button>
        </Link>
        <div className="flex gap-5 w-full">
          <input
            type="text"
            placeholder="Search ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input shadow shadow-gray-400 !text-white  w-full"
          />
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="input shadow shadow-gray-400 !text-white  w-full"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="input shadow shadow-gray-400 !text-white  w-full"
          />
        </div>
        <div className="mt-5 flex justify-between">
          <button
            className=" text-xs text-red-600 cursor-pointer "
            onClick={handleFilterClear}>
            filterclear
          </button>
          <button
            className="btn border-none bg-green-700"
            onClick={handleSearch}>
            🔍 Search
          </button>
        </div>
      </div>

      {/* Delete Selected */}
      {selectedIds.length > 0 && (
        <div className="flex justify-end my-2">
          <button
            className="btn bg-green-700 border-none"
            onClick={handleDeleteSelected}>
            Delete Selected ({selectedIds.length})
          </button>
        </div>
      )}

      {/* Table */}
      <table className="table w-full">
        <thead>
          <tr className="bg-green-700 text-white">
            <th>
              <input
                type="checkbox"
                checked={selectedIds.length === data.length && data.length > 0}
                onChange={(e) =>
                  setSelectedIds(
                    e.target.checked ? data.map((row) => row._id) : []
                  )
                }
              />
            </th>
            <th>Create Date</th>
            <th>Inspection ID</th>
            <th>Name</th>
            <th>Standard</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center text-gray-500 py-4">
                ไม่พบข้อมูล
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr
                key={row._id}
                className="cursor-pointer hover:bg-gray-100"
                onClick={() => navigate(`/result/${row._id}`)}>
                <td onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(row._id)}
                    onChange={() => toggleSelect(row._id)}
                  />
                </td>
                <td>{new Date(row.createdAt).toLocaleString()}</td>
                <td>{row._id}</td>
                <td>{row.name}</td>
                <td>{row.standardName || row.standardId}</td>
                <td>{row.note}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && onPageChange && (
        <div className="flex justify-center items-center gap-4 my-4">
          <button
            className="btn btn-sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}>
            Previous
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button
            className="btn btn-sm"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default HistoryTable;
