import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { PixelTopBar, PixelBottomNav } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { guideQuestions } from "@/lib/seed";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mapa")({
  head: () => ({ meta: [{ title: "Dashboard RPG — KallpaQuest" }] }),
  component: Mapa,
});

function Mapa() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  const reset = useKallpa((s) => s.reset);
  const pushChat = useKallpa((s) => s.pushChat);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!user) navigate({ to: "/onboarding", replace: true });
  }, [user, navigate]);

  if (!user) return null;

  const wp = user.worldsProgress;

  const sendFromHub = () => {
    if (draft.trim().length < 5) return;
    pushChat({ role: "guide", text: guideQuestions[0], ts: Date.now() });
    pushChat({ role: "user", text: draft.trim(), ts: Date.now() + 1 });
    navigate({ to: "/mundo/1" });
  };

  const World = ({ emoji, title, sub, status, onClick }: { emoji: string; title: string; sub: string; status: "done" | "locked" | "unlocked" | "open"; onClick?: () => void }) => (
    <button onClick={onClick} className="flex flex-col items-center min-w-[110px] group shrink-0">
      <div className={cn(
        "w-20 h-20 pixel-border pixel-shadow flex items-center justify-center text-4xl transition-transform group-hover:scale-105",
        status === "done" ? "bg-[#10B981]" : status === "locked" ? "bg-slate-800 opacity-50" : "bg-[#FCD34D]"
      )}>
        {status === "locked" ? "🔒" : emoji}
      </div>
      <p className={cn("font-pixel text-[8px] mt-2 text-center w-24 leading-tight", status === "locked" ? "text-slate-500" : "text-white")}>{title}</p>
      <p className="text-[9px] text-center text-slate-400">{sub}</p>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col font-body overflow-hidden">
      <PixelTopBar />
      
      {/* RPG Stats Header */}
      <div className="bg-[#1E3A8A]/30 border-b-2 border-[#1E3A8A] p-4 space-y-3 shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.username}`} alt="avatar" className="w-16 h-16 bg-[#0F172A] pixel-border border-[#FCD34D]" />
            <div className="absolute -bottom-2 -right-2 bg-[#FCD34D] text-[#0F172A] font-pixel text-[10px] w-6 h-6 flex items-center justify-center border-2 border-[#0F172A]">{user.level}</div>
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between items-end">
              <p className="font-pixel text-[10px] text-[#FCD34D]">{user.username}</p>
              <p className="font-pixel text-[8px] text-slate-400">CLASE: {user.heroClass}</p>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[7px] font-pixel text-slate-400">
                <span>XP: {user.xp % 1000} / 1000</span>
                <span>NV. {user.level}</span>
              </div>
              <div className="h-2 bg-white/5 border border-slate-700">
                <div className="h-full bg-[#10B981] transition-all duration-500" style={{ width: `${(user.xp % 1000) / 10}%` }} />
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/5 p-2 pixel-border text-center">
            <p className="text-[7px] font-pixel text-slate-500 uppercase">Reputación</p>
            <p className="font-pixel text-xs text-[#7C3AED]">{user.reputation}</p>
          </div>
          <div className="bg-white/5 p-2 pixel-border text-center">
            <p className="text-[7px] font-pixel text-slate-500 uppercase">Racha</p>
            <p className="font-pixel text-xs text-[#F97316]">{user.streak} DÍAS</p>
          </div>
          <div className="bg-white/5 p-2 pixel-border text-center">
            <p className="text-[7px] font-pixel text-slate-500 uppercase">Energía</p>
            <p className="font-pixel text-xs text-[#10B981]">100%</p>
          </div>
        </div>
      </div>

      <main className="flex-1 p-4 space-y-8 pb-20 overflow-y-auto no-scrollbar">
        {/* World Map Section */}
        <section className="space-y-4">
          <h2 className="font-pixel text-xs text-[#FCD34D]">REINO PROFESIONAL</h2>
          <div className="flex items-start gap-4 overflow-x-auto pb-4 no-scrollbar">
            <World
              emoji="🪞"
              title="EL ESPEJO"
              sub="Autoconocimiento"
              status={wp.mundo1Completed ? "done" : "open"}
              onClick={() => navigate({ to: "/mundo/1" })}
            />
            <div className="h-0.5 w-8 bg-slate-700 shrink-0 self-center" />
            <World
              emoji="🚨"
              title="SALA DE CRISIS"
              sub="Trabajo en Equipo"
              status={wp.mundo2Completed ? "done" : wp.mundo2Unlocked ? "unlocked" : "locked"}
              onClick={() => {
                if (wp.mundo2Completed || wp.mundo2Unlocked) navigate({ to: "/mundo/2" });
                else toast.error("Completa El Espejo primero");
              }}
            />
            <div className="h-0.5 w-8 bg-slate-700 shrink-0 self-center" />
            <World
              emoji="🏰"
              title="BOSS FINAL"
              sub="Portales BCP"
              status={wp.bossCompleted ? "done" : wp.bossUnlocked ? "unlocked" : "locked"}
              onClick={() => {
                if (wp.bossUnlocked) navigate({ to: "/mundo/3" });
                else navigate({ to: "/boss-preview" });
              }}
            />
          </div>
        </section>

        {/* Skill Tree / Professional Paths */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-pixel text-xs text-[#FCD34D]">SKILL TREE (RUTAS)</h2>
            <span className="text-[8px] font-pixel text-slate-500">PROGRESO: 12%</span>
          </div>
          <div className="bg-slate-900/50 pixel-border p-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pixel-weave.png')]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              <div className="space-y-3">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full border-2 border-[#10B981] flex items-center justify-center bg-[#10B981]/20 text-xl shadow-[0_0_15px_rgba(16,185,129,0.3)]">🛡️</div>
                  <p className="font-pixel text-[7px] text-[#10B981]">PRACTICANTE</p>
                  <p className="text-[6px] text-slate-500 uppercase">Nivel 1 Requerido</p>
                </div>
                <div className="h-8 w-0.5 bg-[#10B981] mx-auto" />
                <div className="flex flex-col items-center gap-2 opacity-40">
                  <div className="w-12 h-12 rounded-full border-2 border-slate-600 flex items-center justify-center bg-slate-800 text-xl">⚔️</div>
                  <p className="font-pixel text-[7px] text-slate-400">TRAINEE</p>
                  <p className="text-[6px] text-slate-500 uppercase">Nivel 5 Requerido</p>
                </div>
              </div>
              <div className="space-y-4 flex flex-col justify-center border-t sm:border-t-0 sm:border-l border-slate-700 pt-4 sm:pt-0 sm:pl-6 text-left">
                <div className="space-y-1">
                  <p className="font-pixel text-[8px] text-[#FCD34D]">SIGUIENTE QUEST:</p>
                  <p className="text-[9px] text-white leading-relaxed">Completa "El Espejo" para desbloquear el análisis de match corporativo y tu primer set de habilidades.</p>
                </div>
                <button className="pixel-btn bg-white/5 text-white text-[8px] w-full opacity-50 cursor-not-allowed">
                  VER RECOMPENSAS 💎
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* AI Guide Quick Chat */}
        {!wp.mundo1Completed && (
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1E3A8A] pixel-border flex items-center justify-center text-xl shrink-0">🤖</div>
              <div className="bg-white pixel-border pixel-shadow p-3 text-xs flex-1 text-slate-900">
                <p className="font-bold mb-1 uppercase text-[8px] text-[#1E3A8A]">Guía IA</p>
                ¡Bienvenido al reino, {user.name}! Tu aventura profesional comienza ahora. ¿Qué tipo de impacto quieres dejar en tu comunidad?
              </div>
            </div>
            <div className="bg-white/5 pixel-border p-3 flex gap-2">
              <input 
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Escribe tu propósito..."
                className="flex-1 bg-transparent text-xs outline-none"
              />
              <button onClick={sendFromHub} disabled={draft.trim().length < 5} className="pixel-btn bg-[#10B981] text-white px-4 py-2">🚀</button>
            </div>
          </section>
        )}

        <div className="pt-4 flex justify-between items-center">
           <button onClick={() => { reset(); navigate({ to: "/onboarding" }); }} className="text-[8px] font-pixel text-slate-600 underline">RESET DEMO</button>
           <Link to="/recruiter" className="text-[8px] font-pixel text-[#FCD34D] underline">MODO RECLUTADOR →</Link>
        </div>
      </main>

      <PixelBottomNav />
    </div>
  );
}
