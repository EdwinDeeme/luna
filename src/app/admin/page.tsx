import { getDashboardStats, getAppointmentsForCalendar } from "@/lib/actions/appointments";
import { formatPrice, formatTime, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, TrendingUp, Clock, Sparkles } from "lucide-react";
import Link from "next/link";

const statusMap: Record<string, { label: string; variant: "default"|"success"|"warning"|"error"|"info" }> = {
  PENDING:   { label: "Pendiente",  variant: "warning" },
  CONFIRMED: { label: "Confirmada", variant: "success" },
  CANCELLED: { label: "Cancelada",  variant: "error"   },
  COMPLETED: { label: "Completada", variant: "info"    },
};

export default async function AdminDashboardPage() {
  const now   = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const end   = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 23, 59).toISOString();

  const [stats, upcoming] = await Promise.all([
    getDashboardStats(),
    getAppointmentsForCalendar(start, end),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-sans text-3xl font-light text-luna-900">Dashboard</h1>
        <p className="text-luna-400 text-sm font-body mt-1">
          {now.toLocaleDateString("es-CR", { weekday:"long", year:"numeric", month:"long", day:"numeric" })}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Citas hoy",       value: String(stats.todayCount),         icon: CalendarDays, color: "text-luna-500",     bg: "bg-luna-100"     },
          { label: "Pendientes",       value: String(stats.pendingCount),        icon: Clock,        color: "text-amber-500",    bg: "bg-amber-100"    },
          { label: "Ingresos totales", value: formatPrice(stats.totalRevenue),   icon: TrendingUp,   color: "text-sage-500",     bg: "bg-sage-100"     },
          { label: "Top servicio",     value: stats.popular[0]?.service ?? "—",  icon: Sparkles,     color: "text-lavender-500", bg: "bg-lavender-100" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-luna-400 uppercase tracking-wide">{label}</p>
                <div className={`w-8 h-8 rounded-full ${bg} flex items-center justify-center`}>
                  <Icon size={15} className={color} />
                </div>
              </div>
              <p className="font-sans text-2xl font-light text-luna-900 truncate">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming + Popular */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-light">Próximas citas (7 días)</CardTitle>
            <Link href="/admin/citas" className="text-xs text-luna-500 hover:text-luna-700">Ver todas →</Link>
          </CardHeader>
          <CardContent className="p-0">
            {upcoming.length === 0 ? (
              <p className="px-6 py-10 text-center text-luna-300 text-sm">No hay citas próximas</p>
            ) : (
              <ul className="divide-y divide-luna-50">
                {upcoming.slice(0, 8).map((apt) => (
                  <li key={apt.id} className="px-6 py-3 flex items-center gap-3 hover:bg-luna-50 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-luna-100 text-luna-600 text-xs font-bold flex items-center justify-center shrink-0">
                      {apt.client.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-luna-900 truncate">{apt.client.name}</p>
                      <p className="text-xs text-luna-400 truncate">{apt.service.name}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-luna-600 font-medium">{formatDate(apt.startTime)}</p>
                      <p className="text-xs text-luna-400">{formatTime(apt.startTime)}</p>
                    </div>
                    <Badge variant={statusMap[apt.status]?.variant ?? "default"}>
                      {statusMap[apt.status]?.label ?? apt.status}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-light">Servicios populares</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.popular.length === 0 ? (
              <p className="text-luna-300 text-sm text-center py-4">Sin datos aún</p>
            ) : (
              <ul className="space-y-3">
                {stats.popular.map((p, i) => (
                  <li key={p.service} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-luna-100 text-luna-600 text-xs flex items-center justify-center font-bold">{i+1}</span>
                    <span className="flex-1 text-sm text-luna-700 truncate">{p.service}</span>
                    <span className="text-xs text-luna-400">{p.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
