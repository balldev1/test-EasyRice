import React, { useEffect, useState } from "react";
import { getHistories, deleteHistory } from "../services/api";
import HistoryTable from "../components/HistoryTable";
import { useNavigate } from "react-router-dom";

const History: React.FC = () => {
  const [histories, setHistories] = useState<any[]>([]);
  const navigate = useNavigate();

  const fetchHistories = async (filters?: {
    id?: string;
    fromDate?: string;
    toDate?: string;
  }) => {
    try {
      const res = await getHistories(filters);
      setHistories(res.data.histories);
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleSearch = (filters: {
    id?: string;
    fromDate?: string;
    toDate?: string;
  }) => {
    fetchHistories(filters);
  };

  const handleDelete = async (ids: string | string[]) => {
    try {
      await deleteHistory(ids);
      fetchHistories();
    } catch (err: any) {
      alert("เกิดข้อผิดพลาด: " + (err.message || "Unknown error"));
    }
  };

  useEffect(() => {
    fetchHistories();
  }, []);

  return (
    <HistoryTable
      data={histories}
      onView={(id: string) => navigate(`/result/${id}`)}
      onSearch={handleSearch}
      onDelete={handleDelete}
    />
  );
};

export default History;
