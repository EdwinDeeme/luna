import { getClients } from "@/lib/actions/clients";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

export default async function ClientesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const clients = await getClients(q);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-sans text-3xl font-light text-luna-900">Clientes</h1>
        <Badge variant="info" className="text-xs self-start sm:self-auto">
          <Users size={12} className="mr-1"/> {clients.length} clientes
        </Badge>
      </div>

      {/* Search */}
      <form method="GET">
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre o email..."
          className="px-4 py-2 rounded-xl border border-luna-200 bg-white text-sm text-luna-900 focus:outline-none focus:ring-2 focus:ring-luna-400 w-full sm:w-80"
        />
      </form>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-luna-50 border-b border-luna-100">
              <tr>
                {["Cliente", "Email", "Teléfono", "Citas", "Registrado", "Notas"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-luna-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-luna-50">
              {clients.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-luna-300">No hay clientes registrados aún</td></tr>
              ) : clients.map((c) => (
                <tr key={c.id} className="hover:bg-luna-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-luna-100 text-luna-600 text-xs font-bold flex items-center justify-center shrink-0">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-luna-900">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-luna-600">{c.email}</td>
                  <td className="px-4 py-3 text-luna-500">{c.phone ?? "—"}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline">{c._count.appointments}</Badge>
                  </td>
                  <td className="px-4 py-3 text-luna-400 whitespace-nowrap text-xs">{formatDate(c.createdAt)}</td>
                  <td className="px-4 py-3 text-luna-400 max-w-xs truncate text-xs">{c.notes ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
