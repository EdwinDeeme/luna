"use client";
import { useTransition } from "react";
import { deleteService } from "@/lib/actions/services";
import { Trash2 } from "lucide-react";

export function ServiceDeleteButton({ id, name }: { id: string; name: string }) {
  const [isPending, startTransition] = useTransition();
  function handleDelete() {
    if (!confirm(`¿Eliminar "${name}"? Esta acción no se puede deshacer.`)) return;
    startTransition(async () => { await deleteService(id); });
  }
  return (
    <button onClick={handleDelete} disabled={isPending} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50">
      <Trash2 size={14} />
    </button>
  );
}
