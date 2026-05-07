"use client";
import { useState, useTransition, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { serviceSchema, type ServiceInput } from "@/lib/validations";
import { createService, updateService } from "@/lib/actions/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, X } from "lucide-react";

type Category = { id: string; name: string };
type Service  = { id: string; name: string; description: string; shortDescription?: string|null; duration: number; price: number|string; categoryId: string; featured: boolean; active: boolean; benefits: string[]; contraindications: string[]; images: string[] };

/** Tag-list input: press Enter or comma to add, click × to remove */
function TagInput({
  value,
  onChange,
  placeholder,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function add() {
    const raw = inputRef.current?.value.trim();
    if (!raw || value.includes(raw)) { if (inputRef.current) inputRef.current.value = ""; return; }
    onChange([...value, raw]);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      className="flex flex-wrap gap-1.5 p-2 border border-luna-200 rounded-xl bg-white min-h-[42px] cursor-text focus-within:ring-2 focus-within:ring-luna-400 focus-within:border-luna-400"
      onClick={() => inputRef.current?.focus()}
    >
      {value.map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1 bg-luna-100 text-luna-700 text-xs px-2.5 py-1 rounded-full">
          {tag}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange(value.filter((t) => t !== tag)); }}
            className="text-luna-400 hover:text-luna-700"
          >
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        placeholder={value.length === 0 ? placeholder : ""}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); }
          if (e.key === "Backspace" && !inputRef.current?.value && value.length > 0) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={add}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-luna-900 placeholder:text-luna-300"
      />
    </div>
  );
}

export function ServiceFormDialog({ service, categories }: { service?: Service; categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const isEdit = !!service;

  const form = useForm<ServiceInput>({
    resolver: zodResolver(serviceSchema),
    defaultValues: service
      ? { ...service, price: Number(service.price), shortDescription: service.shortDescription ?? "" }
      : { name:"", description:"", shortDescription:"", duration:60, price:0, categoryId:"", featured:false, active:true, benefits:[], contraindications:[], images:[] },
  });

  const { setValue } = form;
  const benefits        = useWatch({ control: form.control, name: "benefits" }) ?? [];
  const contraindications = useWatch({ control: form.control, name: "contraindications" }) ?? [];

  function onSubmit(data: ServiceInput) {
    startTransition(async () => {
      const res = isEdit ? await updateService(service.id, data) : await createService(data);
      if ("error" in res && res.error) { alert(res.error); return; }
      setOpen(false);
      form.reset();
    });
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className={isEdit ? "text-luna-500 hover:text-luna-700 p-1.5 rounded-lg hover:bg-luna-100 transition-colors" : undefined}>
        {isEdit ? <Pencil size={14}/> : <Button size="sm"><Plus size={14} className="mr-1"/>Nuevo servicio</Button>}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-luna-100">
              <h2 className="font-sans text-xl font-light text-luna-900">{isEdit ? "Editar servicio" : "Nuevo servicio"}</h2>
              <button onClick={() => setOpen(false)} className="text-luna-400 hover:text-luna-700"><X size={18}/></button>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Nombre *</label>
                  <Input {...form.register("name")} placeholder="Nombre del servicio" />
                  {form.formState.errors.name && <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-luna-700 mb-1">Duración (min) *</label>
                  <Input type="number" {...form.register("duration", { valueAsNumber:true })} placeholder="60" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-luna-700 mb-1">Precio (₡) *</label>
                  <Input type="number" {...form.register("price", { valueAsNumber:true })} placeholder="25000" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Categoría *</label>
                  <select {...form.register("categoryId")} className="w-full px-4 py-2.5 rounded-xl border border-luna-200 bg-white text-sm text-luna-900 focus:outline-none focus:ring-2 focus:ring-luna-400">
                    <option value="">Seleccionar categoría</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  {form.formState.errors.categoryId && <p className="text-red-500 text-xs mt-1">Selecciona una categoría</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Descripción corta</label>
                  <Input {...form.register("shortDescription")} placeholder="Descripción breve para tarjetas" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Descripción completa *</label>
                  <Textarea {...form.register("description")} placeholder="Descripción detallada del servicio..." rows={3} />
                </div>
                <div className="col-span-2 flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-luna-700">
                    <input type="checkbox" {...form.register("featured")} className="rounded" /> Destacado
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-luna-700">
                    <input type="checkbox" {...form.register("active")} className="rounded" /> Activo
                  </label>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Beneficios</label>
                  <TagInput
                    value={benefits}
                    onChange={(v) => setValue("benefits", v)}
                    placeholder="Escribe y presiona Enter para agregar..."
                  />
                  <p className="text-xs text-luna-400 mt-1">Presiona Enter o coma para agregar cada beneficio</p>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-luna-700 mb-1">Contraindicaciones</label>
                  <TagInput
                    value={contraindications}
                    onChange={(v) => setValue("contraindications", v)}
                    placeholder="Escribe y presiona Enter para agregar..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
                <Button type="submit" loading={isPending}>{isEdit ? "Guardar cambios" : "Crear servicio"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
