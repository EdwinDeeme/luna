"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#servicios",   label: "Servicios"   },
  { href: "/#nosotros",    label: "Nosotros"    },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/#contacto",   label: "Contacto"    },
];

export function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition-all duration-500",
      scrolled
        ? "bg-cream/92 backdrop-blur-xl border-b border-luna-100/70 shadow-[0_12px_35px_rgba(58,31,16,0.08)]"
        : "bg-transparent"
    )}>
      <nav className="wrap h-20 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className={cn(
            "font-sans text-[1.65rem] font-light tracking-[0.04em] transition-colors duration-300",
            scrolled ? "text-luna-900" : "text-luna-900"
          )}>
            Luna
          </span>
          <span className="text-[9px] tracking-[0.28em] uppercase text-luna-400 -mt-0.5 font-body">
            Terapias &amp; Spa
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2 rounded-full border border-luna-200/80 bg-white/70 px-3 py-2 backdrop-blur-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[11px] tracking-widest uppercase text-luna-600 hover:bg-luna-100/80 hover:text-luna-900 transition-colors duration-200 font-body"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/reservar"
            className="inline-flex items-center gap-2.5 rounded-full bg-luna-900 text-white text-[12px] tracking-[0.08em] uppercase px-7 py-4 leading-none hover:bg-luna-700 transition-colors duration-300 font-body shadow-[0_10px_25px_rgba(58,31,16,0.18)]"
          >
            Reservar cita
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-luna-800"
          aria-label="Menú"
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={cn(
        "md:hidden bg-cream/98 backdrop-blur border-t border-luna-100 overflow-hidden transition-all duration-400",
        open ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-6 sm:px-12 py-7 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[12px] tracking-[0.11em] uppercase text-luna-700 hover:text-luna-900 transition-colors font-body px-2 py-2"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/reservar"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-luna-900 text-white text-[12px] tracking-[0.08em] uppercase px-7 py-4 leading-none hover:bg-luna-700 transition-colors font-body"
          >
            Reservar cita
          </Link>
        </div>
      </div>
    </header>
  );
}
