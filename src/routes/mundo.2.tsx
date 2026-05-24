import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { crisisScenarios } from "@/lib/seed";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mundo/2")({
  head: () => ({ meta: [{ title: "Mundo 2 — KallpaQuest" }] }),
  component: Mundo2,
});

const NPCs = [
  { name: "Sofía", role: "Perfeccionista", seed: "sofia_npc", color: "#7C3AED" },
  { name: "Marco", role: "Creativo", seed: "marco_npc", color: "#F97316" },
  { name: "Rosa", role: "Pragmática", seed: "rosa_npc", color: "#10B981" },
];

function Mundo2() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  const updateUser = useKallpa((s) => s.updateUser);
  const setWorlds = useKallpa((s) => s.setWorlds);

  const [phase, setPhase] = useState<"intro" | "scenario" | "result">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showReactions, setShowReactions] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate({ to: "/onboarding", replace: true });
    }
  }, [user, navigate]);

  if (!user) return null;

  const scenario = crisisScenarios[currentIdx];

  const handleSelect = (id: string) => {
    if (showReactions) return;
    setSelectedId(id);
    setShowReactions(true);
    
    // Save selection in store (optional for this demo, but good practice)
    updateUser({
      selectedOptions: { ...user.selectedOptions, [scenario.id]: id }
    });
  };

  const next = () => {
    if (currentIdx < crisisScenarios.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedId(null);
      setShowReactions(false);
    } else {
      setPhase("result");
    }
  };

  const completeMundo2 = () => {
    const newSkills = [
      { skill: "LIDERAZGO DE EQUIPO", score: 75 },
      { skill: "NEGOCIACIÓN", score: 55 },
      { skill: "RESOLUCIÓN DE CONFLICTOS", score: 70 },
    ];
    
    // Add new skills to canvas if they don't exist
    const existingSkills = user.canvasFoda.map(s => s.skill);
    const updatedCanvas = [...user.canvasFoda];
    newSkills.forEach(ns => {
      if (!existingSkills.includes(ns.skill)) {
        updatedCanvas.push(ns);
      }
    });

    updateUser({ canvasFoda: updatedCanvas });
    setWorlds({ mundo2Completed: true, bossUnlocked: true });
    navigate({ to: "/mapa" });
  };

  return (
    <KallpaShell>
      <div className="p-4 max-w-md mx-auto h-full flex flex-col">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6 flex flex-col items-center text-center"
            >
              <div className="text-6xl animate-bounce mt-4">🚨</div>
              <h1 className="font-pixel text-lg text-[#1E3A8A]">MUNDO 2:<br/>SALA DE CRISIS</h1>
              
              <div className="bg-white pixel-border p-4 relative">
                <div className="absolute -top-3 left-4 w-6 h-6 bg-[#1E3A8A] pixel-border flex items-center justify-center text-xs">🤖</div>
                <p className="text-sm">
                  ¡ATENCIÓN, HÉROE! TU EQUIPO ENFRENTA UNA CRISIS. UNA INICIATIVA IMPORTANTE PELIGRA. TUS COMPAÑEROS NECESITAN TU LIDERAZGO.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 w-full">
                {NPCs.map((npc) => (
                  <div key={npc.name} className="bg-white pixel-border p-2 flex flex-col items-center">
                    <img 
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${npc.seed}`} 
                      alt={npc.name}
                      className="w-12 h-12 bg-slate-100 pixel-border mb-1"
                    />
                    <p className="font-pixel text-[8px]">{npc.name}</p>
                    <p className="text-[7px] text-slate-500 uppercase">{npc.role}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setPhase("scenario")}
                className="pixel-btn bg-[#FCD34D] w-full mt-4"
              >
                ENTRAR A LA SALA 🚪
              </button>
            </motion.div>
          )}

          {phase === "scenario" && (
            <motion.div
              key={`scenario-${currentIdx}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-4 flex flex-col flex-1"
            >
              <div className="flex justify-between items-end">
                <p className="font-pixel text-[10px] text-[#1E3A8A]">ESCENARIO {currentIdx + 1}/3</p>
                <div className="h-2 w-24 bg-white pixel-border overflow-hidden">
                  <div className="h-full bg-[#10B981]" style={{ width: `${((currentIdx + 1) / 3) * 100}%` }} />
                </div>
              </div>

              <div className="bg-[#FCE99A] pixel-border p-3 text-sm italic border-l-4 border-l-[#1E3A8A]">
                "{scenario.setup}"
              </div>

              <div className="space-y-2">
                {scenario.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelect(opt.id)}
                    disabled={showReactions}
                    className={cn(
                      "w-full text-left p-3 text-xs pixel-border transition-all flex gap-3 items-center",
                      selectedId === opt.id ? "bg-[#1E3A8A] text-white" : "bg-white hover:bg-slate-50",
                      showReactions && selectedId !== opt.id && "opacity-50"
                    )}
                  >
                    <span className="font-pixel">{opt.id}</span>
                    <span>{opt.text}</span>
                  </button>
                ))}
              </div>

              {showReactions && (
                <div className="grid grid-cols-1 gap-2 mt-4">
                  {NPCs.map((npc, i) => {
                    const reaction = scenario.options.find(o => o.id === selectedId)?.reactions[npc.name.toLowerCase() as keyof typeof opt.reactions];
                    return (
                      <motion.div
                        key={npc.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.3 }}
                        className="flex gap-2 items-start"
                      >
                        <img 
                          src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${npc.seed}`} 
                          alt={npc.name}
                          className="w-8 h-8 bg-white pixel-border shrink-0"
                        />
                        <div className="bg-white pixel-border p-2 text-[10px] relative flex-1">
                          <span className="font-pixel text-[7px] block mb-1" style={{ color: npc.color }}>{npc.name}:</span>
                          {reaction}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {showReactions && (
                <button 
                  onClick={next}
                  className="pixel-btn bg-[#10B981] text-white w-full mt-auto"
                >
                  {currentIdx < 2 ? "SIGUIENTE ESCENARIO 🚀" : "TERMINAR MISIÓN 🏆"}
                </button>
              )}
            </motion.div>
          )}

          {phase === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 text-center"
            >
              <div className="py-4">
                <h2 className="font-pixel text-lg text-[#10B981] animate-pulse">¡SALA DE CRISIS SUPERADA! 🏆</h2>
                <p className="text-xs text-slate-500 mt-2 uppercase">Módulo de Equipos Completado</p>
              </div>

              <div className="bg-white pixel-border p-4 space-y-4 text-left">
                <p className="font-pixel text-[10px] text-[#1E3A8A]">✨ NUEVAS HABILIDADES DESBLOQUEADAS</p>
                
                {[
                  { label: "LIDERAZGO DE EQUIPO", score: 75, color: "#7C3AED" },
                  { label: "NEGOCIACIÓN", score: 55, color: "#F97316" },
                  { label: "RESOLUCIÓN DE CONFLICTOS", score: 70, color: "#10B981" },
                ].map((skill, i) => (
                  <div key={skill.label} className="space-y-1">
                    <div className="flex justify-between text-[9px] font-pixel">
                      <span>{skill.label}</span>
                      <span>{skill.score}%</span>
                    </div>
                    <div className="h-3 bg-slate-100 pixel-border overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.score}%` }}
                        transition={{ delay: 0.5 + i * 0.4, duration: 1 }}
                        className="h-full"
                        style={{ backgroundColor: skill.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#FCE99A] pixel-border p-4 relative text-left">
                <div className="absolute -top-3 left-4 w-6 h-6 bg-[#1E3A8A] pixel-border flex items-center justify-center text-xs">🤖</div>
                <p className="text-xs">
                  IMPRESIONANTE, @{user.username.split('@')[1] || 'HÉROE'}. TU CANVAS AHORA TIENE 9 DIMENSIONES. EL BOSS FINAL TE ESPERA EN LOS PORTALES CORPORATIVOS.
                </p>
              </div>

              <button 
                onClick={completeMundo2}
                className="pixel-btn bg-[#10B981] text-white w-full"
              >
                VOLVER AL MAPA 🗺️
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </KallpaShell>
  );
}
