import Link from "next/link";
import { MessageCircle } from "lucide-react";

const navLinks = [
  { href: "/#servicios",   label: "Servicios"   },
  { href: "/#nosotros",    label: "Nosotros"    },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/reservar",     label: "Reservar cita" },
];

export function Footer() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP ?? "50600000000";
  return (
    <footer className="bg-luna-900">
      <div className="mx-auto px-6 sm:px-12 lg:px-20 w-full">
        {/* Top */}
        <div className="py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 border-b border-luna-800/80">
          {/* Brand */}
          <div className="md:col-span-5 content-stack">
            <div>
              <p className="font-sans text-[2.2rem] font-light text-white leading-none">Luna</p>
              <p className="font-body text-[10px] tracking-[0.28em] uppercase text-luna-500 mt-1">Terapias &amp; Spa</p>
            </div>
            <p className="font-body text-luna-400 text-[0.92rem] leading-relaxed max-w-sm">
              Tu espacio de bienestar integral en Costa Rica. Donde cada visita es un ritual para ti.
            </p>

            <a
              href={`https://wa.me/${wa}?text=Hola, me gustaría reservar una cita`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-luna-900 px-5 py-2.5 text-[11px] tracking-[0.11em] uppercase font-body hover:bg-luna-100 transition-colors w-fit"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              WhatsApp directo
            </a>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-luna-600 mb-6">Navegación</p>
            <ul className="space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="font-body text-[0.9rem] text-luna-400 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="font-body text-[10px] tracking-[0.2em] uppercase text-luna-600 mb-6">Contacto</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${wa}?text=Hola, me gustaría reservar una cita`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-[0.9rem] text-luna-400 hover:text-white transition-colors"
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  WhatsApp
                </a>
              </li>
              <li><a href="#" className="font-body text-[0.9rem] text-luna-400 hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="font-body text-[0.9rem] text-luna-400 hover:text-white transition-colors">Facebook</a></li>
              <li className="pt-1">
                <p className="font-body text-[11px] tracking-widest uppercase text-luna-600">
                  Lun – Sáb &nbsp;·&nbsp; 9am – 6pm
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[11px] tracking-widest text-luna-600">
            © {new Date().getFullYear()} Luna Terapias &amp; Spa. Todos los derechos reservados.
          </p>
          <p className="font-body text-[11px] text-luna-700">Costa Rica</p>
        </div>
      </div>
    </footer>
  );
}
