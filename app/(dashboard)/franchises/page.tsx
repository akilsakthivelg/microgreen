"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Building2, MapPin, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFranchiseStore } from "@/store/franchise-store";
import { formatCurrency } from "@/lib/utils";

const statusVariant: Record<string, "default" | "secondary" | "warning" | "destructive"> = {
  active: "default",
  pending: "warning",
  inactive: "secondary",
  suspended: "destructive",
};

export default function FranchisesPage() {
  const { searchQuery, statusFilter, setSearchQuery, setStatusFilter, getFiltered } = useFranchiseStore();
  const filtered = getFiltered();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Franchise Management</h1>
        <p className="text-sm text-muted-foreground">Manage all franchise locations and performance</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search franchises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((franchise, i) => (
          <motion.div
            key={franchise.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link href={`/franchises/${franchise.id}`}>
              <Card className="cursor-pointer transition-all hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                        <Building2 className="h-5 w-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="font-semibold">{franchise.name}</p>
                        <p className="text-xs text-muted-foreground">{franchise.owner}</p>
                      </div>
                    </div>
                    <Badge variant={statusVariant[franchise.status]}>{franchise.status}</Badge>
                  </div>

                  <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {franchise.city}
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-white/5 p-2">
                      <p className="text-lg font-bold">{franchise.activeRacks}</p>
                      <p className="text-[10px] text-muted-foreground">Racks</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-2">
                      <p className="text-lg font-bold">{franchise.totalSubscriptions}</p>
                      <p className="text-[10px] text-muted-foreground">Subs</p>
                    </div>
                    <div className="rounded-lg bg-white/5 p-2">
                      <p className="text-lg font-bold">{franchise.rackHealth}%</p>
                      <p className="text-[10px] text-muted-foreground">Health</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Monthly Revenue</p>
                      <p className="font-semibold text-emerald-400">{formatCurrency(franchise.monthlyRevenue)}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      {formatCurrency(franchise.totalEarnings)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
