function DashboardCards({ sales }) {
  const totalRevenue = sales.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  return (
    <div className="cards">
      <div className="card">
        <h3>Companies</h3>
        <h2>{sales.length}</h2>
      </div>

      <div className="card">
        <h3>Total Revenue</h3>
        <h2>${totalRevenue}</h2>
      </div>
    </div>
  );
}

export default DashboardCards;