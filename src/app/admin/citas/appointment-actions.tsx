"use client";
import { useTransition } from "react";
import { updateAppointmentStatus } from "@/lib/actions/appointments";

const transitions: Record<string, { next: string; label: string; cls: string }[]> = {
  PENDING:   [{ next:"CONFIRMED", label:"Confirmar", cls:"text-green-600 hover:bg-green-50" }, { next:"CANCELLED", label:"Cancelar", cls:"text-red-500 hover:bg-red-50" }],
  CONFIRMED: [{ next:"COMPLETED", label:"Completar", cls:"text-blue-600 hover:bg-blue-50"  }, { next:"CANCELLED", label:"Cancelar", cls:"text-red-500 hover:bg-red-50"  }],
  COMPLETED: [],
  CANCELLED: [],
};

export function AppointmentActions({ id, currentStatus }: { id: string; currentStatus: string }) {
  const [isPending, startTransition] = useTransition();
  const actions = transitions[currentStatus] ?? [];
  if (actions.length === 0) return <span className="text-luna-300 text-xs">—</span>;

  return (
    <div className="flex gap-2">
      {actions.map(({ next, label, cls }) => (
        <button
          key={next}
          disabled={isPending}
          onClick={() => startTransition(async () => { await updateAppointmentStatus(id, { status: next }); })}
          className={`text-xs px-2.5 py-1 rounded-lg transition-colors disabled:opacity-50 ${cls}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
