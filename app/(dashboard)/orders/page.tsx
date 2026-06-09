"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChartCard } from "@/components/charts/chart-card";
import { orders, subscriptions } from "@/mock-data/orders";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const orderStats = [
  { label: "Active", count: orders.filter((o) => ["Pending", "Processing", "Shipped"].includes(o.status)).length },
  { label: "Delivered", count: orders.filter((o) => o.status === "Delivered").length },
  { label: "Subscriptions", count: subscriptions.filter((s) => s.status === "active").length },
  { label: "Revenue", count: formatCurrency(orders.reduce((s, o) => s + o.total, 0)) },
];

const weeklyOrders = [
  { day: "Mon", count: 8 },
  { day: "Tue", count: 12 },
  { day: "Wed", count: 10 },
  { day: "Thu", count: 15 },
  { day: "Fri", count: 18 },
  { day: "Sat", count: 14 },
  { day: "Sun", count: 6 },
];

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders =
    statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders & Deliveries</h1>
        <p className="text-sm text-muted-foreground">Manage orders, subscriptions, and delivery tracking</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {orderStats.map((stat) => (
          <Card key={stat.label} className="border-white/10">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.count}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ChartCard title="Weekly Order Volume">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyOrders}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="day" stroke="rgba(255,255,255,0.3)" fontSize={11} />
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} />
            <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)" }} />
            <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <Tabs defaultValue="orders">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          </TabsList>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Processing">Processing</SelectItem>
              <SelectItem value="Shipped">Shipped</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="orders" className="mt-4 space-y-4">
          {filteredOrders.slice(0, 8).map((order) => (
            <Card key={order.id} className="border-white/10">
              <CardContent className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold">{order.id}</span>
                      <Badge variant="secondary">{order.type}</Badge>
                      <Badge>{order.status}</Badge>
                      <Badge variant={order.paymentStatus === "Paid" ? "default" : "warning"}>
                        {order.paymentStatus}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm">{order.customerName} · {order.franchiseName}</p>
                    <p className="text-xs text-muted-foreground">Delivery: {formatDate(order.deliveryDate)}</p>
                  </div>
                  <p className="text-lg font-bold text-emerald-400">{formatCurrency(order.total)}</p>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {order.trackingSteps.map((step, i) => (
                    <div key={step.label} className="flex items-center gap-2 flex-1">
                      <div
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full text-[10px]",
                          step.completed ? "bg-emerald-600 text-white" : "bg-white/10 text-muted-foreground"
                        )}
                      >
                        {step.completed ? <Check className="h-3 w-3" /> : i + 1}
                      </div>
                      <span className={cn("text-[10px] hidden sm:inline", step.completed ? "text-emerald-400" : "text-muted-foreground")}>
                        {step.label}
                      </span>
                      {i < order.trackingSteps.length - 1 && (
                        <div className={cn("h-px flex-1", step.completed ? "bg-emerald-500" : "bg-white/10")} />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="subscriptions" className="mt-4">
          <Card className="border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-3 text-left font-medium">ID</th>
                    <th className="p-3 text-left font-medium">Customer</th>
                    <th className="p-3 text-left font-medium">Plan</th>
                    <th className="p-3 text-left font-medium">Frequency</th>
                    <th className="p-3 text-left font-medium">Status</th>
                    <th className="p-3 text-left font-medium">Next Delivery</th>
                    <th className="p-3 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-3 font-mono">{sub.id}</td>
                      <td className="p-3">{sub.customerName}</td>
                      <td className="p-3">{sub.plan}</td>
                      <td className="p-3 capitalize">{sub.frequency}</td>
                      <td className="p-3"><Badge>{sub.status}</Badge></td>
                      <td className="p-3">{formatDate(sub.nextDelivery)}</td>
                      <td className="p-3 text-right">{formatCurrency(sub.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
