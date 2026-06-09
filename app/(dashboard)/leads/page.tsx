"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { leads } from "@/mock-data/leads";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { LeadStatus } from "@/types";

const kanbanColumns: LeadStatus[] = ["New", "Contacted", "Interested", "Converted", "Closed"];

const statusColors: Record<LeadStatus, "default" | "secondary" | "warning" | "success" | "outline"> = {
  New: "secondary",
  Contacted: "outline",
  Interested: "warning",
  Converted: "success",
  Closed: "default",
};

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = leads.filter((l) => {
    const matchSearch =
      !search ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || l.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leads Management</h1>
        <p className="text-sm text-muted-foreground">Track franchise, customer, and inquiry leads</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="franchise">Franchise</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="inquiry">Inquiry</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="kanban">
        <TabsList>
          <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban" className="mt-4">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {kanbanColumns.map((status) => {
              const columnLeads = filtered.filter((l) => l.status === status);
              return (
                <div key={status} className="min-w-[260px] flex-shrink-0">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">{status}</h3>
                    <Badge variant="secondary">{columnLeads.length}</Badge>
                  </div>
                  <div className="space-y-2">
                    {columnLeads.map((lead, i) => (
                      <motion.div
                        key={lead.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <Card className="border-white/10 cursor-grab">
                          <CardContent className="p-3">
                            <p className="font-medium text-sm">{lead.name}</p>
                            <p className="text-xs text-muted-foreground capitalize">{lead.type}</p>
                            {lead.franchiseName && (
                              <p className="mt-1 text-xs text-emerald-400">{lead.franchiseName}</p>
                            )}
                            <div className="mt-2 flex items-center justify-between">
                              <span className="text-xs font-semibold">{formatCurrency(lead.value)}</span>
                              <span className="text-[10px] text-muted-foreground">{formatDate(lead.followUpAt)}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="table" className="mt-4">
          <Card className="border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-3 text-left font-medium">Name</th>
                    <th className="p-3 text-left font-medium">Type</th>
                    <th className="p-3 text-left font-medium">Status</th>
                    <th className="p-3 text-left font-medium">Franchise</th>
                    <th className="p-3 text-left font-medium">Assigned</th>
                    <th className="p-3 text-left font-medium">Follow-up</th>
                    <th className="p-3 text-right font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-3">
                        <p className="font-medium">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.email}</p>
                      </td>
                      <td className="p-3 capitalize">{lead.type}</td>
                      <td className="p-3"><Badge variant={statusColors[lead.status]}>{lead.status}</Badge></td>
                      <td className="p-3 text-xs">{lead.franchiseName ?? "—"}</td>
                      <td className="p-3">{lead.assignedTo}</td>
                      <td className="p-3 text-xs">{formatDate(lead.followUpAt)}</td>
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
