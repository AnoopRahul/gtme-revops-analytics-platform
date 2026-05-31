import { useEffect, useState } from "react";
import axios from "axios";

import DashboardCards from "./components/DashboardCards";
import RevenueChart from "./components/RevenueChart";
import CompanyTable from "./components/CompanyTable";
import RegionPieChart from "./components/RegionPieChart";
import TopCompanies from "./components/TopCompanies";
import AIInsights from "./components/AIInsights";
import AddCompanyModal from "./components/AddCompanyModal";

import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
const [sales, setSales] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [showModal, setShowModal] = useState(false);

const fetchSales = async () => {
try {
const response = await axios.get(`${API_URL}/sales`);
setSales(response.data);
} catch (error) {
console.error("Error fetching sales:", error);
}
};

useEffect(() => {
fetchSales();
}, []);

const filteredSales = sales.filter((item) =>
item.company
.toLowerCase()
.includes(searchTerm.toLowerCase())
);

const totalRevenue = sales.reduce(
(sum, item) => sum + Number(item.revenue),
0
);

const totalCompanies = sales.length;

const averageRevenue =
totalCompanies > 0
? Math.round(totalRevenue / totalCompanies)
: 0;

const topCompany =
sales.length > 0
? sales.reduce((a, b) =>
a.revenue > b.revenue ? a : b
)
: null;

const totalRegions = new Set(
sales.map((item) => item.region)
).size;

return ( <div className="container">

```
  <div className="hero-section">
    <h1 className="title">
      GTMe RevOps Analytics Platform
    </h1>

    <p className="subtitle">
      Revenue Operations Intelligence Dashboard
    </p>
  </div>

  <DashboardCards
    totalCompanies={totalCompanies}
    totalRevenue={totalRevenue}
    averageRevenue={averageRevenue}
    topCompany={topCompany?.company || "N/A"}
    totalRegions={totalRegions}
  />

  <div className="section">

    <h2>Company Management</h2>

    <button
      className="add-btn"
      onClick={() => setShowModal(true)}
    >
      + Add Company
    </button>

  </div>

  <AddCompanyModal
    isOpen={showModal}
    onClose={() => setShowModal(false)}
    onSuccess={fetchSales}
  />

  <div className="section">
    <h2>Search Companies</h2>

    <input
      type="text"
      placeholder="Search company..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />
  </div>

  <div className="section">
    <h2>Company Database</h2>

    <CompanyTable sales={filteredSales} />
  </div>

  <div className="section">
    <h2>Revenue By Company</h2>

    <RevenueChart sales={filteredSales} />
  </div>

  <div className="section">
    <h2>Revenue By Region</h2>

    <RegionPieChart sales={filteredSales} />
  </div>

  <div className="section">
    <TopCompanies sales={filteredSales} />
  </div>

  <div className="section">
    <AIInsights sales={filteredSales} />
  </div>

</div>


);
}

export default App;
