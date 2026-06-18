"use client";

import {
  Bus,
  Route,
  Users,
  MapPin,
  Plus,
  Phone,
  Gauge,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";

const routes = [
  { id: "r1", name: "Route 1 — DHA → Model Town", vehicle: "LEA-2841", driver: "Akram Khan", stops: 8, students: 32, capacity: 40, fare: 4500 },
  { id: "r2", name: "Route 2 — Johar Town", vehicle: "LEB-1190", driver: "Rashid Ali", stops: 6, students: 28, capacity: 35, fare: 4000 },
  { id: "r3", name: "Route 3 — Gulberg → Cantt", vehicle: "LEC-7732", driver: "Saleem Ahmed", stops: 10, students: 38, capacity: 40, fare: 5000 },
  { id: "r4", name: "Route 4 — Bahria Town", vehicle: "LED-4408", driver: "Nadeem Iqbal", stops: 7, students: 24, capacity: 35, fare: 4200 },
];

export function TransportView() {
  const totalStudents = routes.reduce((s, r) => s + r.students, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Transport" description="Manage routes, vehicles, drivers, and student mapping.">
        <Button className="gap-2"><Plus className="h-4 w-4" /> Add Route</Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Routes" value={routes.length.toString()} icon={Route} intent="primary" />
        <StatCard label="Vehicles" value={routes.length.toString()} icon={Bus} intent="info" />
        <StatCard label="Students" value={totalStudents.toString()} icon={Users} intent="success" />
        <StatCard label="Avg Occupancy" value={`${Math.round((totalStudents / routes.reduce((s, r) => s + r.capacity, 0)) * 100)}%`} icon={Gauge} intent="warning" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {routes.map((r) => {
          const fill = Math.round((r.students / r.capacity) * 100);
          return (
            <Card key={r.id} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning/15 text-warning">
                    <Bus className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-semibold leading-tight">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.vehicle}</p>
                  </div>
                </div>
                <Badge variant="secondary">{r.stops} stops</Badge>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <Avatar className="h-7 w-7"><AvatarFallback className="text-[10px]">{getInitials(r.driver)}</AvatarFallback></Avatar>
                <span className="text-sm">{r.driver}</span>
                <Button variant="ghost" size="icon-sm" className="ml-auto"><Phone className="h-3.5 w-3.5" /></Button>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1 text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> Occupancy</span>
                  <span className="font-medium tabular-nums">{r.students}/{r.capacity}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-warning" style={{ width: `${fill}%` }} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
