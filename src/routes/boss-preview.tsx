import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PixelTopBar } from "@/components/KallpaShell";
import { mentors } from "@/lib/seed";
import { useKallpa } from "@/lib/store";

export const Route = createFileRoute("/boss-preview")({
  head: () => ({ meta: [{ title: "Boss Final — KallpaQuest" }] }),
  component: BossPreview,
});

function BossPreview() {
  const navigate = useNavigate();
  const user = useKallpa(s => s.user);
  const [stage, setStage] = useState(0);
  const andrea = mentors[0];

  useEffect(() => {
    if (user?.worldsProgress.mundo2Completed) {
      navigate({ to: "/mundo/3", replace: true });
      return;
    }
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1000),
      setTimeout(() => setStage(3), 1500),
      setTimeout(() => setStage(4), 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [user, navigate]);

  const particles = Array.from({ length: 16 });

  return (
    <div className="min-h-screen font-body text-slate-900" style={{ background: "linear-gradient(180deg, #FCE99A 0%, #1E3A8A 100%)" }}>
      <PixelTopBar />
      <div className="px-4 py-6 flex flex-col items-center text-center relative overflow-hidden min-h-[calc(100vh-3rem)]">
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="text-6xl mb-2">🏰</motion.div>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="font-pixel text-sm sm:text-lg text-[#1E3A8A] leading-snug mb-4">
          BOSS FINAL:<br/>PORTALES CORPORATIVOS
        </motion.h1>

        {stage >= 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 mb-6">
            <p className="text-sm max-w-md">
              Cuando completes los 3 Mundos, desbloquearás <b>mentores reales</b> de:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {["BCP","Interbank","Alicorp","BBVA","EY"].map((c) => (
                <span key={c} className="font-pixel text-[10px] bg-white pixel-border pixel-shadow-sm px-3 py-2">{c}</span>
              ))}
            </div>
          </motion.div>
        )}

        {stage >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white pixel-border pixel-shadow p-5 max-w-sm w-full mb-6">
            <div className="relative inline-block mx-auto">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full"
                style={{ background: "radial-gradient(circle, #FCD34D 0%, transparent 70%)", filter: "blur(8px)" }}
              />
              <img
                src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${andrea.avatarSeed}`}
                alt={andrea.name}
                className="relative w-28 h-28 mx-auto pixel-border bg-[#FCE99A]"
              />
            </div>
            <p className="font-pixel text-[10px] mt-3 text-[#1E3A8A]">{andrea.name}</p>
            <p className="font-pixel text-[8px] text-slate-700 mt-1">{andrea.role} | {andrea.company}</p>
            <p className="text-xs mt-3">{andrea.bio}</p>

            {stage >= 3 && (
              <>
                {particles.map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute w-2 h-2 bg-[#FCD34D] pixel-border"
                    initial={{ x: 0, y: 0, opacity: 0 }}
                    animate={{
                      x: [0, (Math.random() - 0.5) * 200],
                      y: [0, (Math.random() - 0.5) * 200],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.1 }}
                    style={{ top: "50%", left: "50%" }}
                  />
                ))}
              </>
            )}
          </motion.div>
        )}

        {stage >= 4 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2 w-full max-w-sm">
            <button onClick={() => navigate({ to: "/mapa" })} className="pixel-btn bg-[#FCD34D] text-slate-900 w-full">
              Continuar mi Quest ▶
            </button>
            <button onClick={() => toast("Próximamente")} className="pixel-btn bg-white text-slate-900 w-full">
              Ver todos los mentores
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}