import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function RevenueChart({ sales }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={sales}>
        <XAxis dataKey="company" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="revenue" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default RevenueChart;