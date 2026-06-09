"use client";

import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChartCard } from "@/components/charts/chart-card";
import { transactions, financeSummary } from "@/mock-data/finance";
import { formatCurrency, formatDate } from "@/lib/utils";

const revenueData = [
  { month: "Jan", revenue: 2100000, expenses: 380000 },
  { month: "Feb", revenue: 2250000, expenses: 395000 },
  { month: "Mar", revenue: 2400000, expenses: 410000 },
  { month: "Apr", revenue: 2580000, expenses: 420000 },
  { month: "May", revenue: 2847500, expenses: 456800 },
];

const pieData = [
  { name: "Subscriptions", value: 45 },
  { name: "Direct Sales", value: 30 },
  { name: "Bulk Orders", value: 15 },
  { name: "Franchise Fees", value: 10 },
];

const COLORS = ["#10b981", "#06b6d4", "#8b5cf6", "#f59e0b"];

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Finance</h1>
        <p className="text-sm text-muted-foreground">Revenue, settlements, and transaction tracking</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {[
          { label: "Total Revenue", value: formatCurrency(financeSummary.totalRevenue) },
          { label: "Profit Share", value: formatCurrency(financeSummary.franchiseProfitShare) },
          { label: "Expenditures", value: formatCurrency(financeSummary.expenditures) },
          { label: "Pending Settlements", value: formatCurrency(financeSummary.pendingSettlements) },
          { label: "Active Subscriptions", value: financeSummary.activeSubscriptions },
          { label: "Online Payments", value: formatCurrency(financeSummary.onlinePayments) },
        ].map((stat) => (
          <Card key={stat.label} className="border-white/10">
            <CardContent className="p-4">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <p className="mt-1 text-lg font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Revenue vs Expenses">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={11} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} tickFormatter={(v) => `₹${(v / 1000000).toFixed(1)}M`} />
              <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)" }} formatter={(v) => formatCurrency(Number(v))} />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#revGrad)" />
              <Area type="monotone" dataKey="expenses" stroke="#ef4444" fill="transparent" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Breakdown">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <Card className="border-white/10 overflow-hidden">
        <div className="border-b border-white/10 p-4">
          <h2 className="font-semibold">Transaction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-3 text-left font-medium">ID</th>
                <th className="p-3 text-left font-medium">Type</th>
                <th className="p-3 text-left font-medium">Description</th>
                <th className="p-3 text-left font-medium">Franchise</th>
                <th className="p-3 text-left font-medium">Status</th>
                <th className="p-3 text-left font-medium">Date</th>
                <th className="p-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-3 font-mono text-xs">{txn.id}</td>
                  <td className="p-3 capitalize"><Badge variant="secondary">{txn.type}</Badge></td>
                  <td className="p-3">{txn.description}</td>
                  <td className="p-3 text-xs">{txn.franchiseName ?? "—"}</td>
                  <td className="p-3"><Badge variant={txn.status === "Paid" ? "default" : "warning"}>{txn.status}</Badge></td>
                  <td className="p-3 text-xs">{formatDate(txn.date)}</td>
                  <td className={`p-3 text-right font-semibold ${txn.type === "expense" ? "text-red-400" : "text-emerald-400"}`}>
                    {txn.type === "expense" ? "-" : "+"}{formatCurrency(txn.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
