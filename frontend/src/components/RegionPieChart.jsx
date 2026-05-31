import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#38bdf8",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

function RegionPieChart({ sales }) {

  const regionData = Object.values(
    sales.reduce((acc, item) => {

      if (!acc[item.region]) {
        acc[item.region] = {
          name: item.region,
          value: 0,
        };
      }

      acc[item.region].value += item.revenue;

      return acc;

    }, {})
  );

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
      }}
    >
      <ResponsiveContainer>

        <PieChart>

          <Pie
            data={regionData}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >

            {regionData.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />
            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>
    </div>
  );
}

export default RegionPieChart;