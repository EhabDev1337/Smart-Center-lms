"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "يناير", revenue: 12000 },
  { month: "فبراير", revenue: 18000 },
  { month: "مارس", revenue: 22000 },
  { month: "أبريل", revenue: 27000 },
  { month: "مايو", revenue: 33000 },
  { month: "يونيو", revenue: 41000 },
];

export default function RevenueChart() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm border">

      <h2 className="mb-6 text-2xl font-bold">
        الإيرادات الشهرية
      </h2>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              fill="#93c5fd"
            />

          </AreaChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}