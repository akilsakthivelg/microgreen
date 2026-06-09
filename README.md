# MicroGreen — Franchise & Automation Management Platform

Production-grade frontend for microgreens franchise management, IoT grow monitoring, CRM, ERP, and subscription delivery.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Radix primitives)
- **Framer Motion**
- **Zustand** (state management)
- **TanStack React Query** (API-ready)
- **Recharts**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Live Demo

- **Production:** [https://microgreen-three.vercel.app](https://microgreen-three.vercel.app)
- **GitHub:** [https://github.com/akilsakthivelg/microgreen](https://github.com/akilsakthivelg/microgreen)

### Login Credentials

| Username | Password |
|----------|----------|
| `admin`  | `123`    |

## Features

- Fake authentication with local persistence
- Real-time simulated sensor updates (3s interval)
- Full dashboard with metrics, charts, rack monitoring
- Franchise, rack, leads, orders, inventory, finance modules
- Dark/light theme toggle
- Fully responsive (mobile, tablet, desktop)

## Project Structure

```
app/                 # Next.js App Router pages
components/          # UI, layout, charts, monitoring
hooks/               # Auth guard, realtime sensors
store/               # Zustand stores
mock-data/           # Static mock datasets
services/            # API service stubs (future backend)
types/               # TypeScript interfaces
lib/                 # Utilities
```

## Future Integration

Architecture is prepared for:

- Supabase / PostgreSQL
- MQTT / IoT sensors
- WebSockets
- Razorpay payments
- AI monitoring / camera feeds

Replace `mock-data/` and `services/` implementations with real API calls. React Query hooks can wrap service methods without UI changes.

## Scripts

| Command       | Description          |
|---------------|----------------------|
| `npm run dev` | Development server   |
| `npm run build` | Production build |
| `npm start`   | Production server    |
