import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { PIE_COLORS } from "@/lib/seed";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/canvas")({
  head: () => ({ meta: [{ title: "Canvas de Héroe — KallpaQuest" }] }),
  component: Canvas,
});

function Canvas() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  const setWorlds = useKallpa((s) => s.setWorlds);
  const [showSecond, setShowSecond] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) { navigate({ to: "/onboarding", replace: true }); return; }
    setWorlds({ mundo2Unlocked: true });
    const t = setTimeout(() => setShowSecond(true), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!user) return null;
  const data = user.canvasFoda;

  return (
    <KallpaShell>
      <div className="p-4 space-y-4">
        <h1 className="font-pixel text-sm text-center text-[#1E3A8A] leading-snug">
          TU CANVAS DE HÉROE<br/>(FODA)
        </h1>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="bg-white pixel-border pixel-shadow p-4">
            <div className="h-56">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={data} dataKey="score" nameKey="skill" outerRadius={80} stroke="#0F172A" strokeWidth={2}>
                    {data.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-3">
              {data.map((s, i) => (
                <div key={s.skill}>
                  <div className="flex justify-between text-[10px] font-pixel">
                    <span className="flex items-center gap-1">
                      {s.skill}
                      {["LIDERAZGO DE EQUIPO", "NEGOCIACIÓN", "RESOLUCIÓN DE CONFLICTOS"].includes(s.skill) && (
                        <span className="text-[7px] text-[#7C3AED]">✨ M2</span>
                      )}
                    </span>
                    <span>{s.score}%</span>
                  </div>
                  <div className="h-3 bg-[#FCE99A] pixel-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.score}%` }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                      className="h-full"
                      style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2">
              <div className="w-10 h-10 bg-[#1E3A8A] pixel-border flex items-center justify-center text-lg shrink-0">🤖</div>
              <div className="bg-white pixel-border pixel-shadow p-3 text-sm">
                {user.worldsProgress.mundo2Completed ? (
                  <>Tu Canvas ahora tiene <b>9 dimensiones</b>. Has demostrado habilidades de liderazgo y gestión de crisis. ¡Estás listo para el Boss Final!</>
                ) : (
                  <>¡IMPRESIONANTE, <b>{user.username}</b>! Tu Canvas de Héroe revela tus superpoderes ocultos. Eres fuerte en <b>RESILIENCIA</b> y <b>AUTORREGULACIÓN</b>. Tu área de mayor crecimiento es <b>GESTIÓN DEL TIEMPO</b>.</>
                )}
              </div>
            </motion.div>
            {showSecond && !user.worldsProgress.mundo2Completed && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2">
                <div className="w-10 h-10 bg-[#1E3A8A] pixel-border flex items-center justify-center text-lg shrink-0">🤖</div>
                <div className="bg-[#FCD34D] pixel-border pixel-shadow p-3 text-sm">
                  Módulo de Autorregulación: <b>Completado 🏆</b>. ¡Mundo 2 Desbloqueado! Prepárate para la Sala de Crisis...
                </div>
              </motion.div>
            )}

            <div className="flex justify-center items-center gap-4 py-3">
              <span className="text-4xl">🛡️</span>
              <span className="text-3xl">→</span>
              <span className="text-4xl">{user.worldsProgress.mundo2Completed ? "🏰" : "🚪"}</span>
              <span className="text-[#10B981] text-2xl">✅</span>
            </div>

            <button 
              onClick={() => {
                if (user.worldsProgress.mundo2Completed) {
                  navigate({ to: "/mundo/3" });
                } else if (user.worldsProgress.mundo2Unlocked) {
                  navigate({ to: "/mundo/2" });
                } else {
                  setOpen(true);
                }
              }} 
              className="pixel-btn bg-[#FCD34D] text-slate-900 w-full"
            >
              {user.worldsProgress.mundo2Completed ? "Avanzar al Boss Final 🔒" : "Avanzar al Módulo 2 🔒"}
            </button>

            {/* Recommended Courses Block */}
            <div className="bg-white pixel-border pixel-shadow p-3 mt-4 space-y-3">
              <div className="text-center sm:text-left">
                <h3 className="font-pixel text-[10px] text-[#1E3A8A]">CURSOS RECOMENDADOS</h3>
                <p className="text-[8px] text-slate-600 mt-1 uppercase leading-tight">
                  Basado en tu FODA y en lo que buscan perfiles como los de BCP
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    p: "Coursera", i: "⏱️", 
                    t: "Work Smarter, Not Harder: Time Management for Productivity",
                    u: "https://www.coursera.org/learn/work-smarter-not-harder",
                    m: "Priorización y productividad personal."
                  },
                  {
                    p: "LinkedIn Learning", i: "💬", 
                    t: "Time Management Fundamentals",
                    u: "https://www.linkedin.com/learning/time-management-fundamentals-14548057",
                    m: "Organiza tareas y reduce fricción al postular."
                  },
                  {
                    p: "edX", i: "📚", 
                    t: "Time Management and Productivity for Effective Goals",
                    u: "https://www.edx.org/learn/business-management/state-bank-of-india-time-management-and-productivity-for-effective-goal-execution",
                    m: "Productividad para ejecutar metas y plazos."
                  }
                ].map((c, idx) => (
                  <a 
                    key={idx} 
                    href={c.u} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2 bg-slate-50 pixel-border hover:bg-[#FCE99A] transition-colors group"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">{c.i}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-pixel text-[7px] text-[#1E3A8A] truncate">{c.p}</p>
                      <h4 className="text-[9px] font-bold text-slate-800 leading-tight line-clamp-1">{c.t}</h4>
                      <p className="text-[8px] text-slate-500 italic mt-0.5">{c.m}</p>
                    </div>
                  </a>
                ))}
              </div>
              <p className="text-[7px] text-center text-slate-400 italic">
                Recomendación automática para fortalecer tu perfil antes de postular
              </p>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="pixel-border pixel-shadow bg-[#FCE99A]">
          <DialogHeader>
            <DialogTitle className="font-pixel text-sm text-[#1E3A8A]">¡Espera, héroe!</DialogTitle>
          </DialogHeader>
          <p className="text-sm">
            Mundo 2 estará disponible próximamente. Mientras tanto, mira lo que te espera en el Boss Final →
          </p>
          <DialogFooter>
            <button onClick={() => { setOpen(false); navigate({ to: "/boss-preview" }); }} className="pixel-btn bg-[#10B981] text-white w-full">
              Ver el Boss Final →
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </KallpaShell>
  );
}