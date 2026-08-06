"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", students: 45 },
  { month: "Feb", students: 72 },
  { month: "Mar", students: 95 },
  { month: "Apr", students: 80 },
  { month: "May", students: 110 },
];

export default function StudentChart() {
  return (
    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <BarChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar
          dataKey="students"
          fill="#2563eb"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}