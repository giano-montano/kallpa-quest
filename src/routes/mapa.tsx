import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { guideQuestions } from "@/lib/seed";

export const Route = createFileRoute("/mapa")({
  head: () => ({ meta: [{ title: "Mapa — KallpaQuest" }] }),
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
    <button onClick={onClick} className="flex flex-col items-center min-w-[110px]">
      <div className={`w-20 h-20 pixel-border pixel-shadow flex items-center justify-center text-4xl ${status === "done" ? "bg-[#10B981]" : status === "locked" ? "bg-[#6B7280]" : "bg-[#FCD34D]"}`}>
        {emoji}
      </div>
      <p className="font-pixel text-[8px] mt-2 text-center text-slate-900 w-24 leading-tight">{title}</p>
      <p className="text-[10px] text-center text-slate-700">{sub}</p>
      {status === "done" && <span className="text-xs text-[#10B981] font-bold mt-1">✅</span>}
      {status === "locked" && <span className="text-[8px] font-pixel mt-1">🔒 BLOQUEADO</span>}
      {status === "unlocked" && <span className="text-[8px] font-pixel mt-1 text-[#10B981]">★ NUEVO</span>}
    </button>
  );

  return (
    <KallpaShell>
      <div className="p-4 space-y-6">
        {/* Worlds row */}
        <div className="bg-white pixel-border pixel-shadow p-4">
          <h2 className="font-pixel text-[10px] mb-4 text-[#1E3A8A]">MAPA DE MUNDOS</h2>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <World
              emoji="🚪"
              title="MUNDO 1: EL ESPEJO"
              sub="(Autoconocimiento)"
              status={wp.mundo1Completed ? "done" : "open"}
              onClick={() => navigate({ to: "/mundo/1" })}
            />
            <span className="text-2xl text-slate-500 font-pixel">···</span>
            <World
              emoji="🚪"
              title="MUNDO 2: SALA DE CRISIS"
              sub="(Equipos)"
              status={wp.mundo2Completed ? "done" : wp.mundo2Unlocked ? "unlocked" : "locked"}
              onClick={() => {
                if (wp.mundo2Completed || wp.mundo2Unlocked) {
                  navigate({ to: "/mundo/2" });
                } else {
                  toast.error("Mundo 2 aún bloqueado");
                }
              }}
            />
            <span className="text-2xl text-slate-500 font-pixel">···</span>
            <World
              emoji="🏰"
              title="BOSS FINAL"
              sub="(Portales Corporativos)"
              status={wp.bossCompleted ? "done" : wp.bossUnlocked ? "unlocked" : "locked"}
              onClick={() => {
                if (wp.bossUnlocked) {
                  navigate({ to: "/mundo/3" });
                } else {
                  navigate({ to: "/boss-preview" });
                }
              }}
            />
          </div>
        </div>

        {/* Chat with guide */}
        {!wp.mundo1Completed && (
          <div>
            <div className="flex items-end gap-3 mb-3">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#1E3A8A] pixel-border flex items-center justify-center text-2xl">🤖</div>
                <p className="font-pixel text-[8px] mt-1">GUÍA IA</p>
              </div>
              <div className="bg-white pixel-border pixel-shadow p-3 text-sm flex-1">
                ¡HOLA HÉROE! Soy tu Guía IA. Vamos a mapear tu poder real.<br />
                Primero, <b>{guideQuestions[0]}</b>
              </div>
            </div>

            <div className="bg-[#FCE99A] pixel-border p-3">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Escribe tu respuesta..."
                rows={3}
                className="w-full bg-white pixel-border p-2 text-sm"
              />
              <div className="flex gap-2 mt-2">
                <button className="pixel-btn bg-white text-slate-900 px-3">🎤</button>
                <button onClick={sendFromHub} disabled={draft.trim().length < 5} className="pixel-btn bg-[#10B981] text-white flex-1">
                  Enviar Respuesta 🚀
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center pt-4">
          <Link to="/recruiter" className="text-xs underline text-slate-700">Vista Reclutador →</Link>
          <button
            onClick={() => { reset(); navigate({ to: "/onboarding" }); }}
            className="text-[10px] text-slate-500 underline"
          >
            Reset demo
          </button>
        </div>
      </div>
    </KallpaShell>
  );
}
