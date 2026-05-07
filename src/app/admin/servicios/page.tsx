import { getServices, getCategories } from "@/lib/actions/services";
import { formatPrice, formatDuration } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle, Star } from "lucide-react";
import { ServiceFormDialog } from "./service-form-dialog";
import { ServiceDeleteButton } from "./service-delete-button";

export default async function ServiciosAdminPage() {
  const [services, categories] = await Promise.all([getServices(), getCategories()]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-sans text-3xl font-light text-luna-900">Servicios</h1>
        <ServiceFormDialog categories={categories} />
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-luna-50 border-b border-luna-100">
              <tr>
                {["Servicio", "Categoría", "Duración", "Precio", "Estado", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-luna-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-luna-50">
              {services.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-luna-300">No hay servicios. ¡Crea el primero!</td></tr>
              ) : services.map((s) => (
                <tr key={s.id} className="hover:bg-luna-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {s.featured && <Star size={12} className="text-luna-400 fill-luna-400 shrink-0" />}
                      <div>
                        <p className="font-medium text-luna-900">{s.name}</p>
                        <p className="text-xs text-luna-400 line-clamp-1 max-w-xs">{s.shortDescription ?? s.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge variant="info">{s.category.name}</Badge></td>
                  <td className="px-4 py-3 text-luna-600 whitespace-nowrap"><Clock size={12} className="inline mr-1"/>{formatDuration(s.duration)}</td>
                  <td className="px-4 py-3 font-medium text-luna-700">{formatPrice(Number(s.price))}</td>
                  <td className="px-4 py-3">
                    {s.active
                      ? <span className="flex items-center gap-1 text-sage-600 text-xs"><CheckCircle size={13}/>Activo</span>
                      : <span className="flex items-center gap-1 text-luna-400 text-xs"><XCircle size={13}/>Inactivo</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <ServiceFormDialog service={{ ...s, price: Number(s.price) }} categories={categories} />
                      <ServiceDeleteButton id={s.id} name={s.name} />
                    </div>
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
