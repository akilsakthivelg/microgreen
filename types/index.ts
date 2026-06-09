export type RackPhase =
  | "Seeding"
  | "Blackout"
  | "Light Phase"
  | "Harvest Ready"
  | "Issue Detected";

export type TrayStage =
  | "Seeding"
  | "Germination"
  | "Blackout"
  | "Light Phase"
  | "Harvest Ready"
  | "Harvested"
  | "Issue";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Interested"
  | "Converted"
  | "Closed";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";

export type AlertSeverity = "info" | "warning" | "critical" | "success";

export type FranchiseStatus = "active" | "inactive" | "pending" | "suspended";

export type DeviceStatus = "online" | "offline" | "degraded";

export interface SensorReading {
  temperature: number;
  humidity: number;
  moisture: number;
  lightIntensity: number;
  timestamp: string;
}

export interface DeviceControl {
  humidifier: boolean;
  lights: boolean;
  fans: boolean;
  watering: boolean;
  exhaust: boolean;
}

export interface Tray {
  id: string;
  rackId: string;
  position: number;
  variety: string;
  stage: TrayStage;
  health: number;
  expectedHarvest: string;
  sownAt: string;
  alerts: string[];
}

export interface Rack {
  id: string;
  franchiseId: string;
  franchiseName: string;
  name: string;
  phase: RackPhase;
  trayCount: number;
  temperature: number;
  humidity: number;
  moisture: number;
  deviceStatus: DeviceStatus;
  progress: number;
  alerts: string[];
  lightStatus: boolean;
  wateringStatus: boolean;
  sowingTimestamp: string;
  blackoutEnd: string;
  harvestEstimate: string;
  devices: DeviceControl;
}

export interface Franchise {
  id: string;
  name: string;
  owner: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  joinedDate: string;
  status: FranchiseStatus;
  activeRacks: number;
  totalSubscriptions: number;
  monthlyRevenue: number;
  totalEarnings: number;
  rackHealth: number;
  activeAlerts: number;
  isAdmin?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: "franchise" | "customer" | "inquiry";
  status: LeadStatus;
  franchiseId?: string;
  franchiseName?: string;
  assignedTo: string;
  source: string;
  notes: string;
  createdAt: string;
  followUpAt: string;
  value: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  franchiseId: string;
  franchiseName: string;
  type: "subscription" | "direct" | "bulk";
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  deliveryDate: string;
  createdAt: string;
  trackingSteps: { label: string; completed: boolean; timestamp?: string }[];
}

export interface Subscription {
  id: string;
  customerName: string;
  franchiseId: string;
  plan: string;
  frequency: "weekly" | "biweekly" | "monthly";
  status: "active" | "paused" | "cancelled";
  nextDelivery: string;
  amount: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "seeds" | "medium" | "trays" | "devices" | "packaging";
  sku: string;
  quantity: number;
  minStock: number;
  unit: string;
  location: string;
  lastRestocked: string;
}

export interface Alert {
  id: string;
  type: string;
  message: string;
  severity: AlertSeverity;
  rackId?: string;
  franchiseId?: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface Transaction {
  id: string;
  type: "revenue" | "expense" | "settlement" | "subscription";
  description: string;
  amount: number;
  franchiseId?: string;
  franchiseName?: string;
  status: PaymentStatus;
  date: string;
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: "admin" | "franchise_owner" | "operator";
  franchiseId?: string;
  avatar?: string;
}

export interface DashboardMetrics {
  totalFranchises: number;
  activeRacks: number;
  currentOrders: number;
  activeSubscriptions: number;
  currentRevenue: number;
  devicesOnline: number;
  temperatureAlerts: number;
  pendingDeliveries: number;
}
