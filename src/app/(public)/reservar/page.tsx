import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { BookingWizard } from "@/components/booking/booking-wizard";

export const metadata: Metadata = { title: "Reservar cita – Luna Terapias & Spa" };

export default async function ReservarPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service: serviceId } = await searchParams;

  const services = await prisma.service.findMany({
    where: { active: true },
    include: { category: true },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });

  const mapped = services.map((s) => ({
    id: s.id,
    name: s.name,
    duration: s.duration,
    price: Number(s.price),
    shortDescription: s.shortDescription,
    category: { name: s.category.name },
  }));

  return (
    <div className="min-h-screen bg-[#fdfaf5] pt-20">
      {/* Hero */}
      <div className="bg-luna-900 py-20 md:py-28 text-center">
        <div className="wrap-sm">
          <p className="inline-flex items-center gap-3 font-body text-[11px] tracking-[0.3em] uppercase text-luna-500 mb-5">
            <span className="w-8 h-px bg-luna-700 inline-block" />
            Reserva online
            <span className="w-8 h-px bg-luna-700 inline-block" />
          </p>
          <h1
            className="font-sans font-light text-white mb-4"
            style={{ fontSize: "clamp(2.5rem,6vw,5rem)", lineHeight: "1.0" }}
          >
            Agenda tu cita
          </h1>
          <p className="font-body text-luna-400 leading-relaxed" style={{ fontSize: "1rem" }}>
            Elige tu servicio, fecha y horario preferido. Confirmamos a la brevedad.
          </p>
        </div>
      </div>

      {/* Wizard */}
      <div className="wrap-sm py-20 md:py-28">
        <BookingWizard services={mapped} initialServiceId={serviceId} />
      </div>
    </div>
  );
}
