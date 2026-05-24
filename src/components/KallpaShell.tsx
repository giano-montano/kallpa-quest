import { Link } from "@tanstack/react-router";
import { useKallpa } from "@/lib/store";
import { Package, User, HelpCircle } from "lucide-react";

export function PixelTopBar({ showRecruiter = true }: { showRecruiter?: boolean }) {
  return (
    <header className="sticky top-0 z-40 h-12 bg-[#1E3A8A] border-b-2 border-slate-900 flex items-center justify-between px-3 text-white">
      <Link to="/mapa" className="font-pixel text-[10px] sm:text-xs tracking-wider">
        KALLPAQUEST
      </Link>
      <div className="flex items-center gap-2">
        {showRecruiter && (
          <Link
            to="/recruiter"
            className="font-body text-[10px] underline opacity-80 hover:opacity-100"
          >
            Soy reclutador
          </Link>
        )}
        <span className="font-pixel text-[10px] bg-[#FCD34D] text-slate-900 px-2 py-1 border-2 border-slate-900">
          &gt;BCP&gt;
        </span>
      </div>
    </header>
  );
}

export function PixelSubHeader() {
  const user = useKallpa((s) => s.user);
  if (!user) return null;
  return (
    <div className="bg-[#FCE99A] border-b-2 border-slate-900 px-3 py-2">
      <p className="font-pixel text-[8px] sm:text-[10px] text-slate-900">
        USUARIO: {user.username} | REGIÓN: {user.region}
      </p>
    </div>
  );
}

export function PixelBottomNav() {
  const items = [
    { label: "Inventario", Icon: Package },
    { label: "Perfil", Icon: User },
    { label: "Ayuda", Icon: HelpCircle },
  ];
  return (
    <nav className="sticky bottom-0 z-40 h-14 bg-[#1E3A8A] border-t-2 border-slate-900 flex items-center justify-around text-white">
      {items.map(({ label, Icon }) => (
        <button key={label} className="flex flex-col items-center gap-1 font-pixel text-[8px]">
          <Icon className="w-4 h-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}

export function KallpaShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCE99A] font-body text-slate-900">
      <PixelTopBar />
      <PixelSubHeader />
      <main className="flex-1">{children}</main>
      <PixelBottomNav />
    </div>
  );
}