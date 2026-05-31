function TopCompanies({ sales }) {

  const topCompanies = [...sales]
    .sort(
      (a, b) =>
        b.revenue - a.revenue
    )
    .slice(0, 5);

  return (
    <div>

      <h3>
        Top Performing Companies
      </h3>

      <ol>

        {topCompanies.map((item) => (

          <li key={item.id}>
            {item.company}
            {" "}
            -
            {" "}
            $
            {item.revenue}
          </li>

        ))}

      </ol>

    </div>
  );
}

export default TopCompanies;