import { useEffect, useState } from "react";

import API from "./services/api";
import DashboardCards from "./components/DashboardCards";
import RevenueChart from "./components/RevenueChart";

function App() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    const response = await API.get("/sales");
    setSales(response.data);
  };

  return (
    <div className="container">
      <h1>GTMe RevOps Analytics Dashboard</h1>

      <DashboardCards sales={sales} />

      <RevenueChart sales={sales} />
    </div>
  );
}

export default App;