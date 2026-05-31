function DashboardCards({
  totalCompanies,
  totalRevenue,
  averageRevenue,
  topCompany,
  totalRegions,
}) {
  return (
    <div className="cards-grid">

      <div className="card">
        <h3>Total Companies</h3>
        <h1>{totalCompanies}</h1>
      </div>

      <div className="card">
        <h3>Total Revenue</h3>
        <h1>${totalRevenue.toLocaleString()}</h1>
      </div>

      <div className="card">
        <h3>Average Revenue</h3>
        <h1>${averageRevenue.toLocaleString()}</h1>
      </div>

      <div className="card">
        <h3>Top Company</h3>
        <h1>{topCompany}</h1>
      </div>

      <div className="card">
        <h3>Total Regions</h3>
        <h1>{totalRegions}</h1>
      </div>

    </div>
  );
}

export default DashboardCards;