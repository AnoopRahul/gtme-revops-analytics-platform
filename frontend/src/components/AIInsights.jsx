function AIInsights({ sales }) {

  if (sales.length === 0) {
    return (
      <div>
        No data available
      </div>
    );
  }

  const totalRevenue =
    sales.reduce(
      (sum, item) =>
        sum + item.revenue,
      0
    );

  const topCompany =
    sales.reduce((a, b) =>
      a.revenue > b.revenue
        ? a
        : b
    );

  const avgRevenue =
    Math.round(
      totalRevenue /
      sales.length
    );

  return (
    <div>

      <h3>
        AI Business Insights
      </h3>

      <ul>

        <li>
          Highest revenue company:
          {" "}
          <strong>
            {topCompany.company}
          </strong>
        </li>

        <li>
          Total Revenue:
          {" "}
          <strong>
            $
            {totalRevenue.toLocaleString()}
          </strong>
        </li>

        <li>
          Average Revenue:
          {" "}
          <strong>
            $
            {avgRevenue.toLocaleString()}
          </strong>
        </li>

        <li>
          Revenue is currently
          concentrated around
          top-performing
          companies.
        </li>

      </ul>

    </div>
  );
}

export default AIInsights;