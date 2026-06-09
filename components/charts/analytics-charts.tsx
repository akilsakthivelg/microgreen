"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ChartCard } from "./chart-card";
import {
  growthAnalytics,
  orderAnalytics,
  franchiseRevenue,
  sensorAnalytics,
  deviceUptime,
  deliveryPerformance,
} from "@/mock-data/charts";

const chartProps = {
  axis: { stroke: "rgba(255,255,255,0.2)", fontSize: 11 },
  grid: { strokeDasharray: "3 3", stroke: "rgba(255,255,255,0.06)" },
  tooltip: {
    contentStyle: {
      background: "rgba(8,11,15,0.95)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "8px",
    },
  },
};

export function AnalyticsCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
      <ChartCard title="Growth Analytics" className="xl:col-span-1">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={growthAnalytics}>
            <defs>
              <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...chartProps.grid} />
            <XAxis dataKey="month" {...chartProps.axis} />
            <YAxis {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Area type="monotone" dataKey="yield" stroke="#10b981" fill="url(#yieldGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Order Analytics">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={orderAnalytics}>
            <CartesianGrid {...chartProps.grid} />
            <XAxis dataKey="day" {...chartProps.axis} />
            <YAxis {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Legend />
            <Bar dataKey="orders" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="subscriptions" fill="#06b6d4" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Franchise Revenue">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={franchiseRevenue} layout="vertical">
            <CartesianGrid {...chartProps.grid} />
            <XAxis type="number" {...chartProps.axis} />
            <YAxis dataKey="name" type="category" width={80} {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Bar dataKey="revenue" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Sensor Analytics">
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={sensorAnalytics}>
            <CartesianGrid {...chartProps.grid} />
            <XAxis dataKey="time" {...chartProps.axis} />
            <YAxis {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Legend />
            <Line type="monotone" dataKey="temp" stroke="#f97316" dot={false} strokeWidth={2} />
            <Line type="monotone" dataKey="humidity" stroke="#3b82f6" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Device Uptime">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={deviceUptime}>
            <CartesianGrid {...chartProps.grid} />
            <XAxis dataKey="device" {...chartProps.axis} />
            <YAxis domain={[90, 100]} {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Bar dataKey="uptime" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Delivery Performance">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={deliveryPerformance}>
            <CartesianGrid {...chartProps.grid} />
            <XAxis dataKey="week" {...chartProps.axis} />
            <YAxis {...chartProps.axis} />
            <Tooltip {...chartProps.tooltip} />
            <Legend />
            <Bar dataKey="onTime" stackId="a" fill="#10b981" />
            <Bar dataKey="delayed" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
