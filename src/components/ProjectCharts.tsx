"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ProjectChartConfig } from "@/types/portfolio";

// All datasets below are copied directly from verified repository READMEs.
const FINANCE_TREND_DATA = [
  { year: "FY21", revenue: 47028, ocf: 9163 },
  { year: "FY22", revenue: 52446, ocf: 9048 },
  { year: "FY23", revenue: 60580, ocf: 9991 },
  { year: "FY24", revenue: 61896, ocf: 15469 },
  { year: "FY25", revenue: 63121, ocf: 11886 },
];

const ECOMMERCE_STATE_DATA = [
  { state: "AL", latePct: 23.9, fill: "#F58AB6" },
  { state: "MA", latePct: 19.7, fill: "#F58AB6" },
  { state: "PI", latePct: 16.0, fill: "#E8BA7A" },
  { state: "RJ", latePct: 13.5, fill: "#4FD8E8" },
  { state: "SP", latePct: 5.9, fill: "#171B2B" },
];

const RETAIL_CANCEL_DATA = [
  { label: "Headline (incl. 2 bulk reversals)", rate: 3.65, amountK: 716.4, fill: "#F58AB6" },
  { label: "Adjusted (excl. 12–16 min reversals)", rate: 2.43, amountK: 470.8, fill: "#4FD8E8" },
];

const HOSPITAL_CAPACITY_DATA = [
  { capacity: "Top 10%", recall: 22.9, random: 10 },
  { capacity: "Top 20%", recall: 37.9, random: 20 },
  { capacity: "Top 30%", recall: 50.5, random: 30 },
  { capacity: "Top 40%", recall: 60.9, random: 40 },
];

export function ProjectChart({ config }: { config: ProjectChartConfig }) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
      <div className="mb-5">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Verified Data Visual
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
          {config.title}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{config.subtitle}</p>
      </div>

      <div className="h-[290px] w-full sm:h-[320px]">
        {config.type === "finance-trend" && (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={FINANCE_TREND_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1B2640" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={{ stroke: "#D2D0C8" }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                tick={{ fill: "#8AA0FF", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1226",
                  border: "1px solid #2B3A5E",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
                formatter={(value: number, name: string) => [
                  `₹${value.toLocaleString("en-IN")} Cr`,
                  name,
                ]}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "#A9B4CF" }} />
              <Bar
                yAxisId="left"
                dataKey="revenue"
                name="Revenue (₹ Cr)"
                fill="#8AA0FF"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="ocf"
                name="Operating Cash Flow (₹ Cr)"
                stroke="#F58AB6"
                strokeWidth={3}
                dot={{ r: 5, fill: "#F58AB6", stroke: "#FDFCF8", strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}

        {config.type === "ecommerce-reviews" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ECOMMERCE_STATE_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1B2640" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="state"
                tick={{ fill: "#8B96B1", fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: "#D2D0C8" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={44}
                domain={[0, 28]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1226",
                  border: "1px solid #2B3A5E",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
                formatter={(value: number) => [`${value}% late orders`, "Late-Delivery Rate"]}
              />
              <Bar dataKey="latePct" radius={[6, 6, 0, 0]} maxBarSize={56}>
                {ECOMMERCE_STATE_DATA.map((entry) => (
                  <Cell key={entry.state} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}

        {config.type === "retail-cancellations" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={RETAIL_CANCEL_DATA}
              layout="vertical"
              margin={{ top: 12, right: 24, left: 12, bottom: 12 }}
            >
              <CartesianGrid stroke="#1B2640" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                type="number"
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={{ stroke: "#D2D0C8" }}
                tickLine={false}
                domain={[0, 4.5]}
              />
              <YAxis
                type="category"
                dataKey="label"
                width={150}
                tick={{ fill: "#8B96B1", fontSize: 11.5 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1226",
                  border: "1px solid #2B3A5E",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
                formatter={(value: number, _name, item) => [
                  `${value}% (£${item.payload.amountK}K)`,
                  "Cancellation Rate",
                ]}
              />
              <Bar dataKey="rate" radius={[0, 6, 6, 0]} maxBarSize={44}>
                {RETAIL_CANCEL_DATA.map((entry) => (
                  <Cell key={entry.label} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}

        {config.type === "hospital-capacity" && (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={HOSPITAL_CAPACITY_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1B2640" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="capacity"
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={{ stroke: "#D2D0C8" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: "#8B96B1", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={44}
                domain={[0, 70]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B1226",
                  border: "1px solid #2B3A5E",
                  borderRadius: "10px",
                  fontSize: "12px",
                }}
                formatter={(value: number, name: string) => [`${value}%`, name]}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "#A9B4CF" }} />
              <Bar
                dataKey="recall"
                name="Prioritized Queue Recall (%)"
                fill="#4FD8E8"
                radius={[6, 6, 0, 0]}
                maxBarSize={52}
              />
              <Line
                type="monotone"
                dataKey="random"
                name="Random Calling Baseline (%)"
                stroke="#8AA0FF"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={{ r: 4, fill: "#8AA0FF" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>

      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-soft">{config.sourceNote}</p>
    </div>
  );
}
