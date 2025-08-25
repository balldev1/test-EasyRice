import React, { useEffect, useState } from "react";
import { createInspection, getStandards } from "../services/api";
import InspectionForm from "../components/InspectionForm";

const CreateInspection: React.FC = () => {
  const [standards, setStandards] = useState<any[]>([]);

  useEffect(() => {
    getStandards().then((res) => setStandards(res.data));
  }, []);

  const handleSubmit = async (formData: FormData) => {
    try {
      const res = await createInspection(formData);
      // console.log("Created:", res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return <InspectionForm standards={standards} onSubmit={handleSubmit} />;
};

export default CreateInspection;
