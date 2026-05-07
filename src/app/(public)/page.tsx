export const dynamic = "force-dynamic";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatDuration } from "@/lib/utils";
import { Clock, ArrowRight, MessageCircle, Quote } from "lucide-react";
import { RevealSection } from "@/components/ui/reveal-section";

async function getHomeData() {
  const [services, testimonials, settings] = await Promise.all([
    prisma.service.findMany({
      where: { active: true, featured: true },
      include: { category: true },
      orderBy: { createdAt: "asc" },
      take: 6,
    }),
    prisma.testimonial.findMany({
      where: { active: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.businessSettings.findFirst(),
  ]);
  return { services, testimonials, settings };
}

const faqs = [
  { q: "¿Con cuánta anticipación debo reservar?", a: "Recomendamos reservar con al menos 24 horas de anticipación. Para fines de semana, entre 48 y 72 horas." },
  { q: "¿Qué debo llevar a mi visita?", a: "Solo tú. Nosotros proporcionamos bata, toallas premium y todos los productos. Trae ropa cómoda." },
  { q: "¿Puedo cancelar o reagendar?", a: "Sí, con al menos 12 horas de anticipación sin costo alguno. Entendemos que los planes cambian." },
  { q: "¿Los tratamientos tienen contraindicaciones?", a: "Algunos tratamientos como radiofrecuencia o cavitación no se recomiendan en embarazo o con marcapasos. Siempre consultamos antes." },
  { q: "¿Tienen servicios para parejas?", a: "Sí. Contáctanos por WhatsApp para coordinar una sesión privada para dos." },
];

const pillars = [
  { num: "01", title: "Productos naturales",    body: "Solo ingredientes orgánicos y de origen natural, sin parabenos ni químicos agresivos." },
  { num: "02", title: "Atención personalizada", body: "Cada tratamiento se diseña según tus necesidades. No hay dos visitas iguales." },
  { num: "03", title: "Tecnología avanzada",    body: "Equipos de última generación para resultados visibles desde la primera sesión." },
  { num: "04", title: "Espacio privado",         body: "Ambiente íntimo, sin ruido, pensado exclusivamente para tu bienestar total." },
];

export default async function HomePage() {
  const { services, testimonials, settings } = await getHomeData();
  const wa = settings?.whatsappNumber ?? process.env.NEXT_PUBLIC_WHATSAPP ?? "50600000000";
  const list = services.length > 0 ? services : PLACEHOLDER_SERVICES;

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex flex-col bg-luna-50 pt-20">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% -5%, #f2d9c0 0%, transparent 55%)" }}
        />

        <div className="relative z-10 flex-1 flex items-center py-20">
          <div className="wrap text-center">
            <p className="animate-fade-in inline-flex items-center gap-3 font-body text-[11px] tracking-[0.32em] uppercase text-luna-500 mb-8">
              <span className="w-8 h-px bg-luna-300 inline-block" />
              Bienestar integral · Costa Rica
              <span className="w-8 h-px bg-luna-300 inline-block" />
            </p>

            <h1
              className="animate-fade-up font-sans font-light text-luna-900 tracking-[-0.03em] leading-[0.92] mb-8"
              style={{ fontSize: "clamp(3.5rem, 9.5vw, 8.5rem)" }}
            >
              Tu momento<br />
              <em className="text-luna-500 not-italic">de calma.</em>
            </h1>

            <p
              className="animate-fade-up delay-100 font-body text-luna-600 leading-[1.82] mb-12 mx-auto text-center"
              style={{ fontSize: "clamp(1rem, 1.6vw, 1.1rem)", maxWidth: "480px" }}
            >
              Tratamientos personalizados que restauran tu energía, cuidan tu piel y renuevan tu bienestar.
            </p>

            <div className="animate-fade-up delay-200 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservar"
                className="group inline-flex items-center gap-3 bg-luna-900 text-white font-body text-[12px] tracking-[0.16em] uppercase px-11 py-4 hover:bg-luna-700 transition-colors duration-300"
              >
                Reservar cita
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/#servicios"
                className="inline-flex items-center gap-2 font-body text-[12px] tracking-[0.16em] uppercase text-luna-600 hover:text-luna-900 transition-colors border-b border-luna-300 pb-px hover:border-luna-700"
              >
                Ver servicios
              </Link>
            </div>
          </div>
        </div>

        {/* stats bar */}
        <div className="relative z-10 border-t border-luna-200/50 bg-white/65 backdrop-blur-sm">
          <div className="wrap">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-luna-200/50">
              {[
                { n: "500+", label: "Clientas satisfechas" },
                { n: "10+",  label: "Tratamientos" },
                { n: "5 ★",  label: "Valoración promedio" },
                { n: "3+",   label: "Años de experiencia" },
              ].map(({ n, label }) => (
                <div key={label} className="py-10 px-4 text-center">
                  <div
                    className="font-sans font-light text-luna-700 leading-none mb-2"
                    style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
                  >
                    {n}
                  </div>
                  <div className="font-body text-[10px] tracking-[0.18em] uppercase text-luna-400">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section id="nosotros" className="section bg-luna-900">
        <RevealSection>
          <div className="wrap">
            <div className="text-center mb-16 md:mb-20">
              <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-500 mb-5">
                <span className="w-8 h-px bg-luna-700 inline-block" />
                ¿Por qué Luna?
                <span className="w-8 h-px bg-luna-700 inline-block" />
              </p>
              <h2
                className="font-sans font-light text-white mb-5"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                Una experiencia diferente
              </h2>
              <p
                className="font-body text-luna-400 leading-relaxed mx-auto"
                style={{ fontSize: "0.95rem", maxWidth: "440px" }}
              >
                Combinamos técnicas ancestrales con tecnología de punta en un ambiente diseñado para tu bienestar total.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-luna-800">
              {pillars.map(({ num, title, body }) => (
                <div
                  key={num}
                  className="bg-luna-900 p-10 group hover:bg-[#2d1509] transition-colors duration-300"
                >
                  <span
                    className="font-sans font-light text-luna-700 leading-none block mb-8 group-hover:text-luna-500 transition-colors"
                    style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
                  >
                    {num}
                  </span>
                  <h3 className="font-sans font-light text-white mb-3" style={{ fontSize: "1.15rem" }}>
                    {title}
                  </h3>
                  <p className="font-body text-luna-400 text-sm leading-[1.82]">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="section bg-white">
        <RevealSection>
          <div className="wrap">
            <div className="text-center mb-16 md:mb-20">
              <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-400 mb-5">
                <span className="w-8 h-px bg-luna-200 inline-block" />
                Tratamientos
                <span className="w-8 h-px bg-luna-200 inline-block" />
              </p>
              <h2
                className="font-sans font-light text-luna-900"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                Servicios destacados
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {list.map((s, i) => (
                <ServiceCard key={"id" in s ? s.id : i} service={s} />
              ))}
            </div>

            <div className="text-center mt-14">
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 font-body text-[12px] tracking-[0.15em] uppercase text-luna-500 hover:text-luna-900 transition-colors border-b border-luna-200 pb-px hover:border-luna-700"
              >
                Ver todos los servicios <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section id="testimonios" className="section bg-luna-50">
          <RevealSection>
            <div className="wrap">
              <div className="text-center mb-16 md:mb-20">
                <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-400 mb-5">
                  <span className="w-8 h-px bg-luna-200 inline-block" />
                  Testimonios
                  <span className="w-8 h-px bg-luna-200 inline-block" />
                </p>
                <h2
                  className="font-sans font-light text-luna-900"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                >
                  Lo que dicen ellas
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white border border-luna-100 p-8 md:p-10 flex flex-col gap-5"
                  >
                    <Quote size={22} className="text-luna-200" strokeWidth={1.5} />
                    <p className="font-body text-luna-600 text-[14px] leading-[1.95] flex-1 italic">
                      {t.comment}
                    </p>
                    <div className="border-t border-luna-100 pt-5">
                      <p className="font-sans font-light text-luna-900 text-[1.1rem]">{t.clientName}</p>
                      {t.service && (
                        <p className="font-body text-[10px] tracking-[0.18em] uppercase text-luna-400 mt-1">
                          {t.service}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>
      )}

      {/* FAQ */}
      <section className="section bg-white">
        <RevealSection>
          <div className="wrap-sm">
            <div className="text-center mb-14">
              <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-400 mb-5">
                <span className="w-8 h-px bg-luna-200 inline-block" />
                Preguntas
                <span className="w-8 h-px bg-luna-200 inline-block" />
              </p>
              <h2
                className="font-sans font-light text-luna-900"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                Frecuentes
              </h2>
            </div>

            <div className="divide-y divide-luna-100">
              {faqs.map((faq, i) => (
                <details key={i} className="group cursor-pointer">
                  <summary className="flex items-center justify-between gap-6 py-6 list-none [&::-webkit-details-marker]:hidden">
                    <span className="font-body text-luna-900 text-[15px] font-medium leading-snug">
                      {faq.q}
                    </span>
                    <span className="relative shrink-0 w-5 h-5 text-luna-400">
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-3 h-px bg-current block" />
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center group-open:opacity-0 transition-opacity">
                        <span className="w-px h-3 bg-current block" />
                      </span>
                    </span>
                  </summary>
                  <p className="font-body text-luna-500 text-sm leading-[1.88] pb-6 pr-8">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* CTA */}
      <section id="contacto" className="relative section bg-luna-900 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 65% 60% at 50% 50%, #6e3c26 0%, transparent 65%)" }}
        />
        <RevealSection>
          <div className="relative z-10 wrap-sm text-center">
            <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-500 mb-7">
              <span className="w-8 h-px bg-luna-700 inline-block" />
              Reserva tu cita
              <span className="w-8 h-px bg-luna-700 inline-block" />
            </p>

            <h2
              className="font-sans font-light text-white mb-7"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: "1.0" }}
            >
              ¿Lista para tu<br />momento Luna?
            </h2>

            <p className="font-body text-luna-400 leading-relaxed mb-14" style={{ fontSize: "0.95rem" }}>
              Regálate el descanso que mereces. Agenda en minutos, sin llamadas ni complicaciones.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservar"
                className="group inline-flex items-center justify-center gap-3 bg-white text-luna-900 font-body text-[12px] tracking-[0.16em] uppercase px-11 py-4 hover:bg-luna-100 transition-colors duration-300 w-full sm:w-auto"
              >
                Reservar en línea
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href={`https://wa.me/${wa}?text=Hola%2C%20me%20gustar%C3%ADa%20reservar%20una%20cita`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-luna-600 text-luna-300 font-body text-[12px] tracking-[0.16em] uppercase px-11 py-4 hover:border-luna-400 hover:text-white transition-colors duration-300 w-full sm:w-auto"
              >
                <MessageCircle size={13} strokeWidth={1.5} />
                WhatsApp
              </a>
            </div>

            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-luna-600 mt-12">
              Lunes – Sábado &nbsp;·&nbsp; 9 am – 6 pm &nbsp;·&nbsp; Costa Rica
            </p>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}

/* ── Service card ─────────────────────────────────────────────────────────── */

type ServiceData = {
  id: string | number;
  name: string;
  duration: number;
  price: import("@prisma/client").Prisma.Decimal | number;
  shortDescription: string | null;
  description: string;
  images: string[];
  category: { name: string };
};

const PLACEHOLDER_SERVICES: ServiceData[] = [
  { id: 1, name: "Masaje Relajante",    duration: 60, price: 25000, shortDescription: "Libera la tensión muscular con técnicas suaves y aceites esenciales.",    description: "", images: [], category: { name: "Masajes" } },
  { id: 2, name: "Limpieza Facial",     duration: 75, price: 30000, shortDescription: "Limpieza profunda que revitaliza y unifica el tono de tu piel.",           description: "", images: [], category: { name: "Facial" } },
  { id: 3, name: "Spa de Pies",         duration: 45, price: 18000, shortDescription: "Exfoliación y masaje para pies cansados que necesitan atención.",          description: "", images: [], category: { name: "Corporal" } },
  { id: 4, name: "Detox Energético",    duration: 90, price: 45000, shortDescription: "Ritual de desintoxicación integral que equilibra cuerpo y mente.",         description: "", images: [], category: { name: "Bienestar" } },
  { id: 5, name: "Radiofrecuencia",     duration: 60, price: 38000, shortDescription: "Firmeza y rejuvenecimiento con tecnología de última generación.",          description: "", images: [], category: { name: "Tecnología" } },
  { id: 6, name: "Maderoterapia",       duration: 60, price: 35000, shortDescription: "Técnica ancestral con instrumentos de madera para moldear tu figura.",     description: "", images: [], category: { name: "Corporal" } },
];

function ServiceCard({ service: s }: { service: ServiceData }) {
  const price = typeof s.price === "object" ? Number(s.price) : (s.price as number);
  const href  = typeof s.id === "string" && s.id.length > 5 ? `/reservar?service=${s.id}` : "/reservar";

  return (
    <Link
      href={href}
      className="group flex flex-col bg-white border border-luna-100 overflow-hidden hover:border-luna-300 hover:shadow-2xl hover:shadow-luna-100/40 transition-all duration-500"
    >
      <div className="h-[3px] bg-luna-200 group-hover:bg-luna-500 transition-colors duration-500" />

      <div className="flex flex-col flex-1 p-8">
        <p className="font-body text-[10px] tracking-[0.22em] uppercase text-luna-400 mb-3">
          {s.category.name}
        </p>
        <h3
          className="font-sans font-light text-luna-900 leading-snug mb-3"
          style={{ fontSize: "clamp(1.2rem, 2vw, 1.5rem)" }}
        >
          {s.name}
        </h3>
        <p className="font-body text-[13px] text-luna-500 leading-[1.85] line-clamp-3 flex-1 mb-7">
          {s.shortDescription ?? s.description}
        </p>
        <div className="flex items-center justify-between pt-5 border-t border-luna-100">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-body text-[11px] text-luna-400">
              <Clock size={11} strokeWidth={1.5} />
              {formatDuration(s.duration)}
            </span>
            <span className="font-sans font-light text-luna-700" style={{ fontSize: "1.1rem" }}>
              {formatPrice(price)}
            </span>
          </div>
          <span className="font-body text-[10px] tracking-[0.1em] uppercase text-luna-400 group-hover:text-luna-900 transition-colors flex items-center gap-1">
            Reservar <ArrowRight size={10} />
          </span>
        </div>
      </div>
    </Link>
  );
}
