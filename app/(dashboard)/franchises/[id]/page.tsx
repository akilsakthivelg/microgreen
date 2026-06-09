"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, MapPin, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RackCard } from "@/components/dashboard/rack-card";
import { Gauge } from "@/components/monitoring/gauge";
import { getFranchiseById } from "@/mock-data/franchises";
import { getRacksByFranchise } from "@/mock-data/racks";
import { orders } from "@/mock-data/orders";
import { leads } from "@/mock-data/leads";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function FranchiseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const franchise = getFranchiseById(id);
  if (!franchise) notFound();

  const franchiseRacks = getRacksByFranchise(id);
  const franchiseOrders = orders.filter((o) => o.franchiseId === id);
  const franchiseLeads = leads.filter((l) => l.franchiseId === id);
  const avgTemp =
    franchiseRacks.length > 0
      ? franchiseRacks.reduce((s, r) => s + r.temperature, 0) / franchiseRacks.length
      : 0;
  const avgHumidity =
    franchiseRacks.length > 0
      ? franchiseRacks.reduce((s, r) => s + r.humidity, 0) / franchiseRacks.length
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/franchises">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{franchise.name}</h1>
            <Badge>{franchise.status}</Badge>
            {franchise.isAdmin && <Badge variant="secondary">Admin HQ</Badge>}
          </div>
          <p className="text-sm text-muted-foreground">Owner: {franchise.owner}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Monthly Revenue", value: formatCurrency(franchise.monthlyRevenue) },
          { label: "Subscriptions", value: franchise.totalSubscriptions },
          { label: "Rack Health", value: `${franchise.rackHealth}%` },
          { label: "Active Alerts", value: franchise.activeAlerts },
        ].map((stat) => (
          <Card key={stat.label} className="border-white/10">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-xl font-bold mt-1">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Franchise Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" />{franchise.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" />{franchise.phone}</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" />{franchise.address}, {franchise.city}</div>
            <p className="text-muted-foreground">Joined: {formatDate(franchise.joinedDate)}</p>
            <p className="text-muted-foreground">Total Earnings: {formatCurrency(franchise.totalEarnings)}</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Current Environmental Data</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-around gap-4">
            <Gauge value={avgTemp} max={35} label="Avg Temperature" unit="°C" color="#f97316" />
            <Gauge value={avgHumidity} max={100} label="Avg Humidity" unit="%" color="#3b82f6" />
            <Gauge value={franchise.rackHealth} max={100} label="Rack Health" unit="%" color="#10b981" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="racks">
        <TabsList>
          <TabsTrigger value="racks">Racks ({franchiseRacks.length})</TabsTrigger>
          <TabsTrigger value="orders">Orders ({franchiseOrders.length})</TabsTrigger>
          <TabsTrigger value="leads">Leads ({franchiseLeads.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="racks" className="mt-4">
          {franchise.activeAlerts > 0 && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-400">
              <AlertTriangle className="h-4 w-4" />
              {franchise.activeAlerts} active alert(s) require attention
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseRacks.map((rack, i) => (
              <RackCard key={rack.id} rack={rack} index={i} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orders" className="mt-4">
          <Card className="border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-3 text-left font-medium">Order ID</th>
                    <th className="p-3 text-left font-medium">Customer</th>
                    <th className="p-3 text-left font-medium">Status</th>
                    <th className="p-3 text-left font-medium">Payment</th>
                    <th className="p-3 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {franchiseOrders.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-3 font-mono">{order.id}</td>
                      <td className="p-3">{order.customerName}</td>
                      <td className="p-3"><Badge variant="secondary">{order.status}</Badge></td>
                      <td className="p-3"><Badge>{order.paymentStatus}</Badge></td>
                      <td className="p-3 text-right">{formatCurrency(order.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="leads" className="mt-4">
          <Card className="border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-3 text-left font-medium">Name</th>
                    <th className="p-3 text-left font-medium">Type</th>
                    <th className="p-3 text-left font-medium">Status</th>
                    <th className="p-3 text-left font-medium">Assigned</th>
                    <th className="p-3 text-right font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {franchiseLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-3">{lead.name}</td>
                      <td className="p-3 capitalize">{lead.type}</td>
                      <td className="p-3"><Badge>{lead.status}</Badge></td>
                      <td className="p-3">{lead.assignedTo}</td>
                      <td className="p-3 text-right">{formatCurrency(lead.value)}</td>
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
