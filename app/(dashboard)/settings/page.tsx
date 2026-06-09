"use client";

import { User, Bell, Palette, Wifi, Cpu } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/store/auth-store";
import { useThemeStore } from "@/store/theme-store";

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and platform preferences</p>
      </div>

      <Card className="border-white/10">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <User className="h-4 w-4" /> Profile Settings
          </CardTitle>
          <CardDescription>Update your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue={user?.name} />
            </div>
            <div className="space-y-2">
              <Label>Username</Label>
              <Input defaultValue={user?.username} disabled />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="admin@microgreen.io" type="email" />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Input defaultValue={user?.role} disabled />
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card className="border-white/10">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-4 w-4" /> Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Temperature alerts", desc: "Notify when rack temperature exceeds threshold" },
            { label: "Harvest ready", desc: "Notify when trays are ready for harvest" },
            { label: "Low inventory", desc: "Notify when stock falls below minimum" },
            { label: "Payment pending", desc: "Notify on pending franchise settlements" },
            { label: "Device offline", desc: "Notify when IoT devices go offline" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-white/10">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Palette className="h-4 w-4" /> Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">Switch between dark and light mode</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
              >
                Dark
              </Button>
              <Button
                variant={theme === "light" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
              >
                Light
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 opacity-80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Wifi className="h-4 w-4" /> API Settings
          </CardTitle>
          <CardDescription>Placeholder for future Supabase / REST API integration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>API Base URL</Label>
            <Input placeholder="https://api.microgreen.io" disabled />
          </div>
          <div className="space-y-2">
            <Label>API Key</Label>
            <Input placeholder="••••••••••••••••" type="password" disabled />
          </div>
          <p className="text-xs text-muted-foreground">Connect your backend when ready. React Query is pre-configured.</p>
        </CardContent>
      </Card>

      <Card className="border-white/10 opacity-80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Cpu className="h-4 w-4" /> IoT & MQTT Settings
          </CardTitle>
          <CardDescription>Placeholder for future MQTT / sensor integration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>MQTT Broker URL</Label>
            <Input placeholder="mqtt://broker.microgreen.io:1883" disabled />
          </div>
          <div className="space-y-2">
            <Label>WebSocket URL</Label>
            <Input placeholder="wss://realtime.microgreen.io" disabled />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">AI Monitoring</p>
              <p className="text-xs text-muted-foreground">Computer vision grow analysis (coming soon)</p>
            </div>
            <Switch disabled />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
