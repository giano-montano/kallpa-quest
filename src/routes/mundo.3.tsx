import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { mentors } from "@/lib/seed";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mundo/3")({
  head: () => ({ meta: [{ title: "Boss Final — KallpaQuest" }] }),
  component: Mundo3,
});

function MentorCard({ mentor, showParticles = true }: { mentor: any, showParticles?: boolean }) {
  const particles = Array.from({ length: 12 });
  return (
    <div className="relative bg-white pixel-border pixel-shadow p-5 max-w-sm w-full mx-auto">
      <div className="relative inline-block mx-auto mb-3">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle, #FCD34D 0%, transparent 70%)", filter: "blur(8px)" }}
        />
        <img
          src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${mentor.avatarSeed}`}
          alt={mentor.name}
          className="relative w-24 h-24 mx-auto pixel-border bg-[#FCE99A]"
        />
      </div>
      <p className="font-pixel text-[10px] text-[#1E3A8A]">{mentor.name}</p>
      <p className="font-pixel text-[8px] text-slate-700 mt-1 uppercase">{mentor.role} | {mentor.company}</p>
      <p className="text-xs mt-3 italic">"{mentor.bio}"</p>

      {showParticles && (
        <>
          {particles.map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1.5 h-1.5 bg-[#FCD34D] pixel-border"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: [0, (Math.random() - 0.5) * 160],
                y: [0, (Math.random() - 0.5) * 160],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: i * 0.1 }}
              style={{ top: "50%", left: "50%" }}
            />
          ))}
        </>
      )}
    </div>
  );
}

function Mundo3() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  const updateUser = useKallpa((s) => s.updateUser);
  const setWorlds = useKallpa((s) => s.setWorlds);

  const [phase, setPhase] = useState<1 | 2>(1);
  const [matchStep, setMatchStep] = useState(0); // 0: searching, 1: mentor 1, 2: mentor 2, 3: mentor 3
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!user) { navigate({ to: "/onboarding", replace: true }); return; }
    if (!user.worldsProgress.mundo2Completed) {
      navigate({ to: "/mapa", replace: true });
    }
  }, [user, navigate]);

  if (!user) return null;

  const startMatch = async () => {
    setPhase(2);
    setIsSearching(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsSearching(false);
    setMatchStep(1);
  };

  const nextMentor = async () => {
    if (matchStep < 3) {
      setIsSearching(true);
      const current = matchStep;
      setMatchStep(0); // Hide card
      await new Promise(r => setTimeout(r, 1000));
      setIsSearching(false);
      setMatchStep(current + 1);
    } else {
      // Finish boss
      setWorlds({ bossCompleted: true });
      updateUser({ unlockedMentors: ["m1", "m2", "m3"] });
      navigate({ to: "/mentores" });
    }
  };

  const currentMentor = mentors[matchStep - 1];

  return (
    <KallpaShell>
      <div className={cn(
        "min-h-[calc(100vh-11rem)] flex flex-col transition-colors duration-1000",
        phase === 1 ? "bg-gradient-to-b from-[#FCE99A] to-[#1E3A8A]" : "bg-[#FCE99A]"
      )}>
        <AnimatePresence mode="wait">
          {phase === 1 ? (
            <motion.div
              key="phase1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center p-6 space-y-8"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-8xl"
              >
                🏰
              </motion.div>
              <h1 className="font-pixel text-lg text-white drop-shadow-md text-center">
                BOSS FINAL:<br/>PORTALES CORPORATIVOS
              </h1>

              <div className="bg-white pixel-border p-4 relative max-w-sm">
                <div className="absolute -top-3 left-4 w-6 h-6 bg-[#1E3A8A] pixel-border flex items-center justify-center text-xs">🤖</div>
                <p className="text-sm">
                  HAS LLEGADO AL FINAL, HÉROE. TU CANVAS HA DESPERTADO EL INTERÉS DE EMPRESAS REALES. VEAMOS QUIÉN QUIERE CONOCERTE.
                </p>
              </div>

              <button onClick={startMatch} className="pixel-btn bg-[#FCD34D] w-full max-w-xs">
                ABRIR LOS PORTALES 🔓
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="phase2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col p-4 space-y-6"
            >
              {/* Portal row */}
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={cn(
                      "w-10 h-14 pixel-border flex items-center justify-center text-xl transition-all",
                      i < matchStep ? "bg-[#10B981] border-[#0F172A]" : 
                      i === matchStep || (isSearching && i === matchStep + 1) ? "bg-[#FCD34D] animate-pulse" : "bg-slate-400 opacity-50"
                    )}>
                      {i < matchStep ? "🚪" : "🔒"}
                    </div>
                    {i > 3 && <span className="text-[6px] font-pixel text-slate-500 text-center leading-tight">PRÓXIMOS<br/>NIVELES</span>}
                  </div>
                ))}
              </div>

              <div className="flex-1 flex flex-col items-center justify-center">
                {isSearching ? (
                  <div className="text-center space-y-4">
                    <p className="font-pixel text-[10px] text-[#1E3A8A] animate-bounce">BUSCANDO MATCH CON TU CANVAS...</p>
                    <div className="w-12 h-12 border-4 border-[#1E3A8A] border-t-transparent rounded-full animate-spin mx-auto" />
                  </div>
                ) : matchStep > 0 && currentMentor ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full space-y-6"
                  >
                    <div className="bg-white pixel-border p-3 text-center text-xs relative max-w-sm mx-auto">
                      <div className="absolute -top-3 left-4 w-5 h-5 bg-[#1E3A8A] pixel-border flex items-center justify-center text-[10px]">🤖</div>
                      ¡MATCH! ERES COMPATIBLE CON SU PERFIL DE MENTORA.
                    </div>
                    
                    <MentorCard mentor={currentMentor} />

                    <button onClick={nextMentor} className="pixel-btn bg-[#10B981] text-white w-full max-w-sm mx-auto block">
                      {matchStep < 3 ? "CONTINUAR →" : "VER MI RED DE MENTORES 🏆"}
                    </button>
                  </motion.div>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </KallpaShell>
  );
}
