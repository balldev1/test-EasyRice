import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHistoryById } from "../services/api";
import ResultView from "../components/ResultView";

const Result: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getHistoryById(id)
        .then((res) => setData(res.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  if (!data) return <div>Loading...</div>;

  return <ResultView data={data} onEdit={() => navigate(`/edit/${id}`)} />;
};

export default Result;
