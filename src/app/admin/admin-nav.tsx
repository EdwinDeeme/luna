"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/admin",           label: "Dashboard", icon: LayoutDashboard, exact: true  },
  { href: "/admin/citas",     label: "Citas",     icon: CalendarDays,    exact: false },
  { href: "/admin/servicios", label: "Servicios", icon: Sparkles,        exact: false },
  { href: "/admin/clientes",  label: "Clientes",  icon: Users,           exact: false },
];

export function AdminNav({ variant }: { variant: "sidebar" | "mobile" }) {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  if (variant === "sidebar") {
    return (
      <nav className="flex-1 p-3 space-y-0.5">
        {navLinks.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors",
              isActive(href, exact)
                ? "bg-luna-800 text-white"
                : "text-luna-300 hover:text-white hover:bg-luna-800/60"
            )}
          >
            <Icon size={16} strokeWidth={isActive(href, exact) ? 2 : 1.5} />
            {label}
          </Link>
        ))}
      </nav>
    );
  }

  // mobile — row of icon + label
  return (
    <div className="flex items-center gap-1">
      {navLinks.map(({ href, label, icon: Icon, exact }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg text-[9px] tracking-wide uppercase transition-colors",
            isActive(href, exact)
              ? "text-white"
              : "text-luna-400 hover:text-white"
          )}
        >
          <Icon size={17} strokeWidth={isActive(href, exact) ? 2 : 1.5} />
          {label}
        </Link>
      ))}
    </div>
  );
}
