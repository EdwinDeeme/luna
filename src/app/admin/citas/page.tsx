import { prisma } from "@/lib/prisma";
import { formatDate, formatTime, formatPrice } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppointmentActions } from "./appointment-actions";
import { CitasFilter } from "./citas-filter";

const statusMap: Record<string, { label: string; variant: "default"|"success"|"warning"|"error"|"info" }> = {
  PENDING:   { label: "Pendiente",  variant: "warning" },
  CONFIRMED: { label: "Confirmada", variant: "success" },
  CANCELLED: { label: "Cancelada",  variant: "error"   },
  COMPLETED: { label: "Completada", variant: "info"    },
};

export default async function CitasPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;

  const appointments = await prisma.appointment.findMany({
    where: {
      ...(status && status !== "all" ? { status: status as never } : {}),
      ...(q ? {
        OR: [
          { client: { name: { contains: q, mode: "insensitive" } } },
          { client: { email: { contains: q, mode: "insensitive" } } },
          { service: { name: { contains: q, mode: "insensitive" } } },
        ],
      } : {}),
    },
    include: { client: true, service: true },
    orderBy: { startTime: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-sans text-3xl font-light text-luna-900">Citas</h1>
        <p className="text-luna-400 text-sm">{appointments.length} resultado{appointments.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Filters */}
      <CitasFilter defaultQ={q} defaultStatus={status} />

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-luna-50 border-b border-luna-100">
              <tr>
                {["Cliente", "Servicio", "Fecha", "Hora", "Precio", "Estado", "Acciones"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-luna-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-luna-50">
              {appointments.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-luna-300">No hay citas</td></tr>
              ) : appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-luna-50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-luna-900">{apt.client.name}</p>
                    <p className="text-xs text-luna-400">{apt.client.email}</p>
                  </td>
                  <td className="px-4 py-3 text-luna-700">{apt.service.name}</td>
                  <td className="px-4 py-3 text-luna-600 whitespace-nowrap">{formatDate(apt.startTime)}</td>
                  <td className="px-4 py-3 text-luna-600 whitespace-nowrap">{formatTime(apt.startTime)}</td>
                  <td className="px-4 py-3 text-luna-700 font-medium">{formatPrice(Number(apt.totalPrice))}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusMap[apt.status]?.variant ?? "default"}>
                      {statusMap[apt.status]?.label ?? apt.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <AppointmentActions id={apt.id} currentStatus={apt.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
