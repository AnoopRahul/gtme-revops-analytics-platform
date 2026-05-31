function CompanyTable({ sales }) {
  return (
    <div>

      <table className="sales-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Revenue</th>
            <th>Region</th>
          </tr>
        </thead>

        <tbody>

          {sales.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.company}</td>
              <td>${item.revenue}</td>
              <td>{item.region}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default CompanyTable;