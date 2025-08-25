import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHistoryById, updateHistory } from "../services/api";
import EditResult from "../components/EditResult";

const EditResultPage: React.FC = () => {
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

  const handleUpdate = async (updateData: any) => {
    if (!id) return;
    await updateHistory(id, updateData);
    navigate(`/result/${id}`);
  };

  if (!data) return <div>Loading...</div>;

  return <EditResult data={data} onSubmit={handleUpdate} />;
};

export default EditResultPage;
