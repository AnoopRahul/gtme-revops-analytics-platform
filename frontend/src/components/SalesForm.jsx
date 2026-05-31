import { useState } from "react";
import API from "../services/api";

function SalesForm({ onSuccess }) {
  const [company, setCompany] = useState("");
  const [revenue, setRevenue] = useState("");
  const [region, setRegion] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/sales", {
        company: company,
        revenue: Number(revenue),
        region: region,
      });

      setCompany("");
      setRevenue("");
      setRegion("");

      if (typeof onSuccess === "function") {
        onSuccess();
      }

      alert("Company Added Successfully");
    } catch (error) {
      console.error("Error adding company:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Revenue"
        value={revenue}
        onChange={(e) => setRevenue(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Region"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        required
      />

      <button type="submit">
        Add Company
      </button>
    </form>
  );
}

export default SalesForm;