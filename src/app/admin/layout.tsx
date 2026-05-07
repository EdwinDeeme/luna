import { auth, signOut } from "@/lib/auth";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { AdminNav } from "./admin-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-luna-50 flex">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col w-56 bg-luna-900 text-white shrink-0">
        <div className="p-5 border-b border-luna-800">
          <p className="font-sans text-2xl font-light">Luna</p>
          <p className="text-luna-400 text-xs mt-0.5">Panel Admin</p>
        </div>
        <AdminNav variant="sidebar" />
        <div className="p-3 border-t border-luna-800">
          <p className="px-3 py-1 text-xs text-luna-500 truncate mb-1">{session?.user?.email}</p>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/admin/login" }); }}>
            <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-luna-400 hover:text-white hover:bg-luna-800 transition-colors text-sm">
              <LogOut size={16} /> Cerrar sesión
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top nav */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden bg-luna-900 text-white px-4 h-14 flex items-center justify-between shrink-0">
          <Link href="/admin" className="font-sans text-xl font-light">Luna Admin</Link>
          <AdminNav variant="mobile" />
        </header>
        <main className="flex-1 p-4 sm:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
