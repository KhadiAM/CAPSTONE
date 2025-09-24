import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

/* ProgressChart receives `history` optional prop or uses mock internally */
export default function ProgressChart({ history }) {
  const data = history ?? [
    { date: "2025-09-01", score: 70 },
    { date: "2025-09-02", score: 75 },
    { date: "2025-09-03", score: 80 },
    { date: "2025-09-04", score: 85 },
    { date: "2025-09-05", score: 90 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis dataKey="date" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip />
          <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
