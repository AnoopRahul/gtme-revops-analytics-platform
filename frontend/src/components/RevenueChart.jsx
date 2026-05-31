import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function RevenueChart({ sales }) {
  return (
    <div
      style={{
        width: "100%",
        height: "450px",
      }}
    >
      <ResponsiveContainer>
        <BarChart data={sales}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="company"
            stroke="#ffffff"
          />

          <YAxis stroke="#ffffff" />

          <Tooltip />

          <Bar
            dataKey="revenue"
            fill="#38bdf8"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;