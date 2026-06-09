"use client";

import { AlertTriangle, Package, Warehouse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { inventory } from "@/mock-data/inventory";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

const categories = ["all", "seeds", "medium", "trays", "devices", "packaging"] as const;

export default function InventoryPage() {
  const lowStock = inventory.filter((i) => i.quantity <= i.minStock);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inventory Management</h1>
        <p className="text-sm text-muted-foreground">Track seeds, supplies, devices, and packaging</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-white/10">
          <CardContent className="flex items-center gap-4 p-4">
            <Package className="h-8 w-8 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold">{inventory.length}</p>
              <p className="text-xs text-muted-foreground">Total SKUs</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardContent className="flex items-center gap-4 p-4">
            <AlertTriangle className="h-8 w-8 text-amber-400" />
            <div>
              <p className="text-2xl font-bold">{lowStock.length}</p>
              <p className="text-xs text-muted-foreground">Low Stock Alerts</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-white/10">
          <CardContent className="flex items-center gap-4 p-4">
            <Warehouse className="h-8 w-8 text-blue-400" />
            <div>
              <p className="text-2xl font-bold">4</p>
              <p className="text-xs text-muted-foreground">Warehouses</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {lowStock.length > 0 && (
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2 text-amber-400">
              <AlertTriangle className="h-4 w-4" /> Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowStock.map((item) => (
                <Badge key={item.id} variant="warning">
                  {item.name}: {item.quantity} {item.unit} (min: {item.minStock})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="all">
        <TabsList>
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="capitalize">
              {cat === "all" ? "All Items" : cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {inventory
                .filter((i) => cat === "all" || i.category === cat)
                .map((item) => {
                  const stockPct = Math.min(100, (item.quantity / (item.minStock * 2)) * 100);
                  const isLow = item.quantity <= item.minStock;
                  return (
                    <Card key={item.id} className={cn("border-white/10", isLow && "border-amber-500/30")}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-muted-foreground font-mono">{item.sku}</p>
                          </div>
                          <Badge variant="secondary" className="capitalize">{item.category}</Badge>
                        </div>
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>{item.quantity} {item.unit}</span>
                            <span className="text-muted-foreground">Min: {item.minStock}</span>
                          </div>
                          <Progress value={stockPct} className={isLow ? "[&>div]:bg-amber-500" : ""} />
                        </div>
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                          <span>{item.location}</span>
                          <span>Restocked {formatDate(item.lastRestocked)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
