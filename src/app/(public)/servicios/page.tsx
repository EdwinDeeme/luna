export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatDuration } from "@/lib/utils";
import { Clock, ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = { title: "Servicios – Luna Terapias & Spa" };

async function getServicesData() {
  const [categories, services] = await Promise.all([
    prisma.category.findMany({ orderBy: { order: "asc" } }),
    prisma.service.findMany({ where: { active: true }, include: { category: true }, orderBy: [{ featured: "desc" }, { name: "asc" }] }),
  ]);
  return { categories, services };
}

export default async function ServiciosPage() {
  const { categories, services } = await getServicesData();

  return (
    <div className="min-h-screen bg-[#fdfaf5] pt-20">

      {/* hero */}
      <div className="bg-luna-900 py-20 md:py-28">
        <div className="wrap">
          <p className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.35em] uppercase text-luna-500 mb-6">
            <span className="w-8 h-px bg-luna-700" />
            Catálogo completo
            <span className="w-8 h-px bg-luna-700" />
          </p>
          <h1
            className="font-sans font-light text-white leading-none tracking-[-0.02em]"
            style={{ fontSize: "clamp(3rem,7vw,6rem)" }}
          >
            Nuestros servicios
          </h1>
          <p className="font-body text-luna-400 mt-5 max-w-xl leading-relaxed"
             style={{ fontSize: "clamp(0.875rem,1.5vw,1rem)" }}>
            Cada tratamiento está pensado para devolverte la energía, la calma y el bienestar que mereces.
          </p>
        </div>
      </div>

      <div className="wrap py-20 md:py-28 space-y-16 md:space-y-20">
        {categories.map((cat) => {
          const catServices = services.filter((s) => s.categoryId === cat.id);
          if (catServices.length === 0) return null;

          return (
            <section key={cat.id}>
              {/* Category divider */}
              <div className="flex items-center gap-6 mb-8 md:mb-10">
                <h2
                  className="font-sans font-light text-luna-900 whitespace-nowrap"
                  style={{ fontSize: "clamp(1.6rem,3.5vw,2.5rem)" }}
                >
                  {cat.name}
                </h2>
                <div className="flex-1 h-px bg-luna-100" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 md:gap-8">
                {catServices.map((s) => (
                  <div
                    key={s.id}
                    className="group flex flex-col border border-luna-100 bg-white overflow-hidden hover:border-luna-300 hover:shadow-xl hover:shadow-luna-100/50 transition-all duration-500"
                  >
                    {/* Top accent */}
                    <div className="h-0.75 bg-luna-200 group-hover:bg-luna-500 transition-colors duration-500" />

                    <div className="flex flex-col flex-1 p-6 md:p-7">
                      {/* Featured badge */}
                      {s.featured && (
                        <span className="inline-block self-start font-body text-[10px] tracking-[0.2em] uppercase bg-luna-100 text-luna-600 px-3 py-1 mb-4">
                          Destacado
                        </span>
                      )}

                      {/* Name */}
                      <h3
                        className="font-sans font-light text-luna-900 leading-snug mb-3"
                        style={{ fontSize: "clamp(1.2rem,2.5vw,1.5rem)" }}
                      >
                        {s.name}
                      </h3>

                      {/* Description */}
                      <p className="font-body text-[0.8125rem] text-luna-500 leading-[1.8] mb-6 line-clamp-3 flex-1">
                        {s.description}
                      </p>

                      {/* Benefits */}
                      {s.benefits.length > 0 && (
                        <ul className="space-y-2 mb-6">
                          {s.benefits.slice(0, 3).map((b) => (
                            <li key={b} className="flex items-center gap-2.5">
                              <CheckCircle size={11} className="text-luna-400 shrink-0" strokeWidth={2} />
                              <span className="font-body text-[12px] text-luna-600">{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-5 border-t border-luna-100 mt-auto">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5 font-body text-[12px] text-luna-400">
                            <Clock size={11} strokeWidth={1.5} />
                            {formatDuration(s.duration)}
                          </span>
                          <span
                            className="font-sans font-light text-luna-700"
                            style={{ fontSize: "1.1rem" }}
                          >
                            {formatPrice(Number(s.price))}
                          </span>
                        </div>
                        <Link
                          href={`/reservar?service=${s.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-luna-300 px-4 py-2 font-body text-[10px] tracking-[0.12em] uppercase text-luna-500 hover:text-luna-900 transition-colors hover:border-luna-700"
                        >
                          Reservar <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {services.length === 0 && (
          <div className="text-center py-32">
            <p className="font-sans text-[2rem] font-light text-luna-300">Próximamente</p>
          </div>
        )}
      </div>
    </div>
  );
}
