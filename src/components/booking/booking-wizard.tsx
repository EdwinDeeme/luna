"use client";
import { useState, useEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingInput } from "@/lib/validations";
import { getAvailableSlots, createAppointment } from "@/lib/actions/appointments";
import { formatDuration, formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle, Clock, ChevronRight, ChevronLeft,
  Loader2, CalendarDays, User, Mail, Phone, MessageSquare, Check,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  duration: number;
  price: number | string;
  shortDescription?: string | null;
  category: { name: string };
};

const STEPS = ["Servicios", "Fecha & Hora", "Datos", "Confirmar"];

function StepIndicator({ step }: { step: number }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center">
          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-8 h-8 flex items-center justify-center text-xs font-medium tracking-widest transition-all duration-300 ${
                i < step
                  ? "bg-luna-900 text-white"
                  : i === step
                  ? "bg-luna-500 text-white"
                  : "bg-transparent text-luna-300 border border-luna-200"
              }`}
            >
              {i < step ? <CheckCircle size={14} /> : i + 1}
            </div>
            <span
              className={`hidden sm:block text-[10px] tracking-[0.15em] uppercase font-body transition-colors ${
                i <= step ? "text-luna-700" : "text-luna-300"
              }`}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`w-10 sm:w-16 h-px mx-2 mb-5 transition-colors ${
                i < step ? "bg-luna-500" : "bg-luna-100"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function NavButtons({
  onBack,
  onNext,
  nextLabel = "Continuar",
  loading = false,
  isSubmit = false,
}: {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  loading?: boolean;
  isSubmit?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-luna-100">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 font-body text-sm text-luna-400 hover:text-luna-700 tracking-[0.06em] uppercase transition-colors"
        >
          <ChevronLeft size={14} /> Atrás
        </button>
      ) : (
        <div />
      )}
      <button
        type={isSubmit ? "submit" : "button"}
        onClick={isSubmit ? undefined : onNext}
        disabled={loading}
        className="flex items-center gap-2 rounded-full bg-luna-900 text-white px-8 py-3.5 text-[12px] tracking-[0.1em] uppercase font-body hover:bg-luna-700 transition-colors disabled:opacity-50"
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : null}
        {nextLabel}
        {!loading && !isSubmit && <ChevronRight size={14} />}
      </button>
    </div>
  );
}

export function BookingWizard({
  services,
  initialServiceId,
}: {
  services: Service[];
  initialServiceId?: string;
}) {
  const [step, setStep] = useState(initialServiceId ? 1 : 0);
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceIds: initialServiceId ? [initialServiceId] : [],
      date: "",
      time: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
    },
  });

  const { watch, setValue, formState: { errors } } = form;
  const serviceIds = watch("serviceIds") ?? [];
  const date = watch("date");
  const today = new Date().toISOString().split("T")[0];

  const selectedServices = services.filter((s) => serviceIds.includes(s.id));
  const totalDuration = selectedServices.reduce((acc, s) => acc + s.duration, 0);
  const totalPrice = selectedServices.reduce((acc, s) => acc + Number(s.price), 0);

  useEffect(() => {
    if (serviceIds.length === 0 || !date) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    getAvailableSlots(serviceIds, date).then(({ slots }) => {
      setSlots(slots);
      setLoadingSlots(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(serviceIds), date]);

  function toggleService(id: string) {
    const next = serviceIds.includes(id)
      ? serviceIds.filter((sid) => sid !== id)
      : [...serviceIds, id];
    setValue("serviceIds", next, { shouldValidate: true });
    // Reset date/time when services change
    setValue("date", "");
    setValue("time", "");
    setSlots([]);
  }

  function next() { setStep((s) => s + 1); }
  function prev() { setStep((s) => s - 1); }

  function onSubmit(data: BookingInput) {
    startTransition(async () => {
      const res = await createAppointment(data);
      if (res.error) { alert(res.error); return; }
      setSuccess(true);
    });
  }

  if (success) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-16 h-16 bg-luna-100 flex items-center justify-center mx-auto mb-8">
          <CheckCircle size={28} className="text-luna-500" strokeWidth={1.5} />
        </div>
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-luna-400 mb-4">
          Reserva recibida
        </p>
        <h2 className="font-sans text-4xl font-light text-luna-900 mb-4">¡Hasta pronto!</h2>
        <p className="font-body text-luna-500 mb-2 max-w-sm mx-auto leading-relaxed">
          Hemos recibido tu solicitud y te contactaremos a la brevedad para confirmar tu cita.
        </p>
        <p className="font-body text-luna-400 text-sm mb-12">
          Confirmación a:{" "}
          <span className="text-luna-700">{form.getValues("email")}</span>
        </p>
        <button
          onClick={() => { form.reset(); setStep(0); setSuccess(false); }}
          className="border border-luna-300 text-luna-700 px-8 py-3.5 text-sm tracking-widest uppercase font-body hover:bg-luna-50 transition-colors"
        >
          Hacer otra reserva
        </button>
      </div>
    );
  }

  return (
    <div>
      <StepIndicator step={step} />

      {/* ── Step 0: Multi-select services ─────────────────────── */}
      {step === 0 && (
        <div className="animate-fade-in">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-luna-400 text-center mb-3">
            Paso 1
          </p>
          <h2 className="font-sans text-3xl font-light text-luna-900 text-center mb-2">
            ¿Qué servicios deseas?
          </h2>
          <p className="font-body text-sm text-luna-400 text-center mb-8">
            Puedes seleccionar uno o varios servicios.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {services.map((s) => {
              const selected = serviceIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggleService(s.id)}
                  className={`w-full text-left p-5 border transition-all duration-200 relative ${
                    selected
                      ? "border-luna-900 bg-luna-900"
                      : "border-luna-100 bg-white hover:border-luna-400"
                  }`}
                >
                  {/* check badge */}
                  <span
                    className={`absolute top-4 right-4 w-5 h-5 flex items-center justify-center border transition-all duration-200 ${
                      selected
                        ? "bg-white border-white"
                        : "border-luna-200"
                    }`}
                  >
                    {selected && <Check size={11} className="text-luna-900" strokeWidth={2.5} />}
                  </span>

                  <div className="pr-8">
                    <p
                      className={`font-body font-medium text-[15px] mb-0.5 ${
                        selected ? "text-white" : "text-luna-900"
                      }`}
                    >
                      {s.name}
                    </p>
                    <p
                      className={`font-body text-[10px] tracking-widest uppercase mb-2 ${
                        selected ? "text-luna-300" : "text-luna-400"
                      }`}
                    >
                      {s.category.name}
                    </p>
                    {s.shortDescription && (
                      <p
                        className={`font-body text-sm leading-relaxed mb-3 ${
                          selected ? "text-luna-200" : "text-luna-500"
                        }`}
                      >
                        {s.shortDescription}
                      </p>
                    )}
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex items-center gap-1.5 font-body text-xs ${
                          selected ? "text-luna-300" : "text-luna-400"
                        }`}
                      >
                        <Clock size={11} strokeWidth={1.5} />
                        {formatDuration(s.duration)}
                      </span>
                      <span
                        className={`font-sans font-light text-[1rem] ${
                          selected ? "text-white" : "text-luna-700"
                        }`}
                      >
                        {formatPrice(Number(s.price))}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {errors.serviceIds && (
            <p className="text-red-500 text-sm mt-3 font-body">{errors.serviceIds.message}</p>
          )}

          {/* Summary bar */}
          {selectedServices.length > 0 && (
            <div className="mt-5 px-5 py-4 bg-luna-50 border border-luna-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 font-body text-sm text-luna-600">
                <span>
                  <strong className="font-medium text-luna-900">{selectedServices.length}</strong>{" "}
                  {selectedServices.length === 1 ? "servicio" : "servicios"}
                </span>
                <span className="text-luna-300">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={11} strokeWidth={1.5} className="text-luna-400" />
                  {formatDuration(totalDuration)}
                </span>
                <span className="text-luna-300">·</span>
                <span className="font-sans font-light text-luna-700 text-base">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>
          )}

          <NavButtons
            onNext={() => {
              if (serviceIds.length === 0) {
                form.setError("serviceIds", { message: "Selecciona al menos un servicio" });
                return;
              }
              next();
            }}
          />
        </div>
      )}

      {/* ── Step 1: Date & Time ────────────────────────────────── */}
      {step === 1 && (
        <div className="animate-fade-in">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-luna-400 text-center mb-3">
            Paso 2
          </p>
          <h2 className="font-sans text-3xl font-light text-luna-900 text-center mb-3">
            Elige fecha y hora
          </h2>

          {/* Selected services summary */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            {selectedServices.map((s) => (
              <span
                key={s.id}
                className="inline-block bg-luna-100 text-luna-700 font-body text-[11px] tracking-wide px-3 py-1.5"
              >
                {s.name}
              </span>
            ))}
            <span className="font-body text-[11px] text-luna-400">
              · {formatDuration(totalDuration)} · {formatPrice(totalPrice)}
            </span>
          </div>

          <div className="border border-luna-100 bg-white p-5 mb-3">
            <label className="flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-3">
              <CalendarDays size={13} strokeWidth={1.5} /> Fecha
            </label>
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => {
                setValue("date", e.target.value);
                setValue("time", "");
              }}
              className="w-full px-4 py-3 border border-luna-200 bg-luna-50/50 text-luna-900 font-body text-sm focus:outline-none focus:ring-1 focus:ring-luna-400 focus:border-luna-400"
            />
          </div>

          {date && (
            <div className="border border-luna-100 bg-white p-5">
              <p className="font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-5">
                Horarios disponibles
              </p>
              {loadingSlots ? (
                <div className="flex items-center justify-center py-10 text-luna-400 font-body text-sm gap-2">
                  <Loader2 className="animate-spin" size={16} strokeWidth={1.5} /> Cargando horarios...
                </div>
              ) : slots.length === 0 ? (
                <p className="text-center text-luna-400 py-10 font-body text-sm">
                  No hay horarios disponibles para esta fecha.
                  <br />
                  Por favor elige otro día.
                </p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2">
                  {slots.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setValue("time", t)}
                      className={`py-2.5 text-sm font-body tracking-wide transition-all duration-150 ${
                        watch("time") === t
                          ? "bg-luna-900 text-white"
                          : "border border-luna-100 text-luna-700 hover:border-luna-400 hover:bg-luna-50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
              {errors.time && (
                <p className="text-red-500 text-sm mt-3 font-body">{errors.time.message}</p>
              )}
            </div>
          )}

          <NavButtons
            onBack={prev}
            onNext={() => {
              if (!date || !watch("time")) {
                alert("Selecciona fecha y hora");
                return;
              }
              next();
            }}
          />
        </div>
      )}

      {/* ── Step 2: Contact info ──────────────────────────────── */}
      {step === 2 && (
        <div className="animate-fade-in">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-luna-400 text-center mb-3">
            Paso 3
          </p>
          <h2 className="font-sans text-3xl font-light text-luna-900 text-center mb-8">
            Tus datos
          </h2>

          <div className="border border-luna-100 bg-white p-6 space-y-5">
            <div>
              <label className="flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-2">
                <User size={12} strokeWidth={1.5} /> Nombre completo *
              </label>
              <Input
                {...form.register("name")}
                placeholder="Tu nombre completo"
                className="rounded-none border-luna-200 focus:ring-luna-400"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1 font-body">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-2">
                <Mail size={12} strokeWidth={1.5} /> Email *
              </label>
              <Input
                {...form.register("email")}
                type="email"
                placeholder="tu@email.com"
                className="rounded-none border-luna-200 focus:ring-luna-400"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-body">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-2">
                <Phone size={12} strokeWidth={1.5} /> Teléfono
              </label>
              <Input
                {...form.register("phone")}
                type="tel"
                placeholder="+506 0000-0000"
                className="rounded-none border-luna-200 focus:ring-luna-400"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 font-body text-[11px] tracking-[0.15em] uppercase text-luna-500 mb-2">
                <MessageSquare size={12} strokeWidth={1.5} /> Notas adicionales
              </label>
              <Textarea
                {...form.register("notes")}
                placeholder="Alergias, preferencias o cualquier información útil..."
                rows={3}
                className="rounded-none border-luna-200 focus:ring-luna-400 resize-none"
              />
            </div>
          </div>

          <NavButtons
            onBack={prev}
            onNext={async () => {
              const ok = await form.trigger(["name", "email"]);
              if (ok) next();
            }}
          />
        </div>
      )}

      {/* ── Step 3: Confirm ───────────────────────────────────── */}
      {step === 3 && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="animate-fade-in">
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-luna-400 text-center mb-3">
            Paso 4
          </p>
          <h2 className="font-sans text-3xl font-light text-luna-900 text-center mb-8">
            Confirmar reserva
          </h2>

          <div className="border border-luna-100 overflow-hidden">
            {/* Services header */}
            <div className="bg-luna-900 px-6 py-5">
              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-luna-500 mb-3">
                {selectedServices.length === 1 ? "Servicio seleccionado" : "Servicios seleccionados"}
              </p>
              <div className="space-y-2">
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-4">
                    <p className="font-sans font-light text-white text-[1rem]">{s.name}</p>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-body text-luna-400 text-xs">
                        {formatDuration(s.duration)}
                      </span>
                      <span className="font-body text-luna-300 text-sm">
                        {formatPrice(Number(s.price))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {selectedServices.length > 1 && (
                <div className="mt-3 pt-3 border-t border-luna-800 flex items-center justify-between">
                  <span className="font-body text-[10px] tracking-[0.15em] uppercase text-luna-500">
                    Total
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-body text-luna-400 text-xs">
                      {formatDuration(totalDuration)}
                    </span>
                    <span className="font-sans font-light text-luna-200 text-base">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="divide-y divide-luna-100 bg-white">
              {[
                { label: "Fecha", value: watch("date") },
                { label: "Hora", value: watch("time") },
                { label: "Nombre", value: watch("name") },
                { label: "Email", value: watch("email") },
                ...(watch("phone") ? [{ label: "Teléfono", value: watch("phone") }] : []),
                ...(watch("notes") ? [{ label: "Notas", value: watch("notes") }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center px-6 py-3.5">
                  <span className="font-body text-[11px] tracking-[0.12em] uppercase text-luna-400">
                    {label}
                  </span>
                  <span className="font-body text-luna-800 text-sm text-right max-w-[60%]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="font-body text-xs text-luna-400 text-center mt-6 leading-relaxed">
            Al confirmar aceptas nuestros términos de servicio.
            <br />
            Te contactaremos para confirmar la cita.
          </p>

          <NavButtons
            onBack={prev}
            nextLabel={isPending ? "Enviando..." : "Confirmar cita"}
            loading={isPending}
            isSubmit
          />
        </form>
      )}
    </div>
  );
}
