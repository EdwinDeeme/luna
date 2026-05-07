"use client";
import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      const res = await signIn("credentials", { email, password, redirect: false });
      if (res?.error) { setError("Email o contraseña incorrectos"); return; }
      router.push("/admin");
      router.refresh();
    });
  }

  return (
    <div className="min-h-screen bg-luna-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-12">
          <p className="font-sans text-[2.8rem] font-light text-luna-900 leading-none">Luna</p>
          <p className="font-body text-[9px] tracking-[0.35em] uppercase text-luna-400 mt-1.5">Terapias &amp; Spa</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-luna-150 p-8 space-y-5">
          <p className="text-[10px] tracking-[0.25em] uppercase text-luna-400 font-body pb-4 border-b border-luna-100">
            Acceso al panel de administración
          </p>

          <div>
            <label className="block text-[11px] tracking-[0.15em] uppercase text-luna-500 font-body mb-2">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@luna.com"
              required
              autoComplete="email"
              className="rounded-none border-luna-200"
            />
          </div>

          <div>
            <label className="block text-[11px] tracking-[0.15em] uppercase text-luna-500 font-body mb-2">Contraseña</label>
            <div className="relative">
              <Input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
                className="pr-11 rounded-none border-luna-200"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-luna-400 hover:text-luna-600 transition-colors"
              >
                {showPw ? <EyeOff size={15} strokeWidth={1.5} /> : <Eye size={15} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-xs font-body bg-red-50 border border-red-100 px-4 py-2.5">{error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-luna-900 text-white py-3 text-sm tracking-[0.12em] uppercase font-body hover:bg-luna-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
          >
            {isPending && <Loader2 size={13} className="animate-spin" />}
            {isPending ? "Iniciando sesión..." : "Ingresar"}
          </button>
        </form>

        <p className="text-center text-[11px] text-luna-400 mt-8 font-body">
          Luna Terapias &amp; Spa © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
