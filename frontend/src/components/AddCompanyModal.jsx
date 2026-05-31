import { useState } from "react";
import API from "../services/api";

function AddCompanyModal({ isOpen, onClose, onSuccess }) {
  const [company, setCompany] = useState("");
  const [revenue, setRevenue] = useState("");
  const [region, setRegion] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/sales", {
        company,
        revenue: Number(revenue),
        region,
      });

      setCompany("");
      setRevenue("");
      setRegion("");

      onSuccess();
      onClose();

      alert("Company Added Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Add New Company</h2>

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

          <div className="modal-buttons">
            <button type="submit">
              Save
            </button>

            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

export default AddCompanyModal;