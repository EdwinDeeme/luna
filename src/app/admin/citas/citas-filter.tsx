"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

export function CitasFilter({ defaultQ, defaultStatus }: { defaultQ?: string; defaultStatus?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  function submit() {
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    const q = (data.get("q") as string) ?? "";
    const status = (data.get("status") as string) ?? "all";
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status && status !== "all") params.set("status", status);
    router.push(`/admin/citas${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e) => { e.preventDefault(); submit(); }}
      className="flex flex-wrap gap-3"
    >
      <input
        name="q"
        defaultValue={defaultQ}
        placeholder="Buscar cliente o servicio..."
        onKeyDown={(e) => e.key === "Enter" && submit()}
        className="px-4 py-2 rounded-xl border border-luna-200 bg-white text-sm text-luna-900 focus:outline-none focus:ring-2 focus:ring-luna-400 w-full sm:w-64"
      />
      <select
        name="status"
        defaultValue={defaultStatus ?? "all"}
        onChange={submit}
        className="px-4 py-2 rounded-xl border border-luna-200 bg-white text-sm text-luna-900 focus:outline-none focus:ring-2 focus:ring-luna-400"
      >
        <option value="all">Todos los estados</option>
        <option value="PENDING">Pendiente</option>
        <option value="CONFIRMED">Confirmada</option>
        <option value="COMPLETED">Completada</option>
        <option value="CANCELLED">Cancelada</option>
      </select>
      <button
        type="submit"
        className="px-5 py-2 bg-luna-900 text-white rounded-xl text-sm hover:bg-luna-700 transition-colors"
      >
        Buscar
      </button>
    </form>
  );
}
