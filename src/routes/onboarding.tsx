import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKallpa, makeBlankUser } from "@/lib/store";
import { INTERESTS, PERU_REGIONS } from "@/lib/seed";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Registro de Héroe — KallpaQuest" }] }),
  component: Onboarding,
});

const HERO_CLASSES = [
  { id: "lider", name: "LÍDER", icon: "👑", desc: "Gestión de equipos y visión estratégica.", stats: { resiliencia: 80, comunicacion: 90 } },
  { id: "estratega", name: "ESTRATEGA", icon: "🧠", desc: "Análisis y resolución de problemas complejos.", stats: { resiliencia: 70, decisiones: 90 } },
  { id: "innovador", name: "INNOVADOR", icon: "💡", desc: "Creatividad y pensamiento fuera de la caja.", stats: { creatividad: 95, comunicacion: 70 } },
  { id: "analista", name: "ANALISTA", icon: "📊", desc: "Data-driven y atención al detalle.", stats: { tiempo: 90, decisiones: 80 } },
  { id: "creador", name: "CREADOR", icon: "🎨", desc: "Ejecución visual y diseño de experiencias.", stats: { creatividad: 90, resiliencia: 60 } },
];

const GOALS = [
  "Conseguir Prácticas", "Mentoría 1 a 1", "Networking", "Mejorar mi CV", "Explorar Carreras"
];

function Onboarding() {
  const navigate = useNavigate();
  const setUser = useKallpa((s) => s.setUser);
  const [step, setStep] = useState(0);
  
  // Basic Data
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(21);
  const [region, setRegion] = useState("");
  
  // Academic & Experience
  const [university, setUniversity] = useState("");
  const [cycle, setCycle] = useState("");
  const [studyOrTrade, setStudyOrTrade] = useState("");
  const [hasExperience, setHasExperience] = useState(false);
  
  // Personalization
  const [selectedClass, setSelectedClass] = useState(HERO_CLASSES[0]);
  const [interests, setInterests] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const username = useMemo(() => {
    if (!name || !region) return "@Hero";
    const n = name.trim().split(/\s+/)[0];
    return `@${n}_${region.replace(/\s+/g, "_")}`;
  }, [name, region]);

  const next = () => setStep((s) => s + 1);
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const toggleList = (list: string[], setList: (l: string[]) => void, item: string, max = 4) => {
    setList(list.includes(item) ? list.filter(i => i !== item) : list.length < max ? [...list, item] : list);
  };

  const finish = () => {
    const baseCanvas = [
      { skill: "RESILIENCIA", score: 50 },
      { skill: "COMUNICACIÓN", score: 50 },
      { skill: "TOMA DE DECISIONES", score: 50 },
      { skill: "CREATIVIDAD", score: 50 },
      { skill: "GESTIÓN DEL TIEMPO", score: 50 },
      { skill: "AUTORREGULACIÓN", score: 50 },
    ].map(s => {
      const bonus = (selectedClass.stats as any)[s.skill.toLowerCase().replace(" ", "")] || 0;
      return bonus > 0 ? { ...s, score: bonus } : s;
    });

    setUser(
      makeBlankUser({
        username, name: name.trim(), age, region, studyOrTrade: studyOrTrade.trim(),
        university, cycle, hasExperience, goals: selectedGoals,
        heroClass: selectedClass.name, interests,
        canvasFoda: baseCanvas,
        xp: 150, // Bonus por registro completo
      })
    );
    navigate({ to: "/mapa" });
  };

  return (
    <div className="min-h-screen bg-[#0F172A] font-body text-white flex flex-col p-4">
      {/* Progress Bar RPG Style */}
      <div className="max-w-md mx-auto w-full mb-8 pt-4">
        <div className="flex justify-between mb-2">
          <p className="font-pixel text-[8px] text-[#FCD34D]">PASO {step + 1}/5</p>
          <p className="font-pixel text-[8px] text-slate-500">{Math.round(((step + 1) / 5) * 100)}% COMPLETADO</p>
        </div>
        <div className="h-2 bg-white/10 pixel-border overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / 5) * 100}%` }}
            className="h-full bg-[#FCD34D]"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start max-w-lg mx-auto w-full">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-6">
              <div className="text-center">
                <h2 className="font-pixel text-xl text-[#FCD34D] mb-2">DATOS DE HÉROE</h2>
                <p className="text-xs text-slate-400">Identifícate en el reino</p>
              </div>
              <div className="space-y-4 bg-white/5 p-6 pixel-border">
                <div className="space-y-1">
                  <label className="text-[10px] font-pixel text-slate-400">Nombre Completo</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Juan Quispe" className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm focus:border-[#FCD34D] outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-pixel text-slate-400">Edad</label>
                    <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-pixel text-slate-400">Región</label>
                    <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm outline-none">
                      <option value="">Selecciona...</option>
                      {PERU_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
                <div className="text-center pt-2">
                  <p className="font-pixel text-[8px] text-[#10B981]">ID GENERADO: {username}</p>
                </div>
              </div>
              <button onClick={next} disabled={!name || !region} className="pixel-btn bg-[#FCD34D] text-[#0F172A] w-full">SIGUIENTE ▶</button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-6">
              <div className="text-center">
                <h2 className="font-pixel text-xl text-[#FCD34D] mb-2">RECORRIDO ACADÉMICO</h2>
                <p className="text-xs text-slate-400">¿Dónde has forjado tus habilidades?</p>
              </div>
              <div className="space-y-4 bg-white/5 p-6 pixel-border">
                <div className="space-y-1">
                  <label className="text-[10px] font-pixel text-slate-400">Universidad / Instituto</label>
                  <input value={university} onChange={(e) => setUniversity(e.target.value)} placeholder="Ej. UNMSM, UTEC, SENATI..." className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm focus:border-[#FCD34D] outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-pixel text-slate-400">Carrera / Oficio</label>
                    <input value={studyOrTrade} onChange={(e) => setStudyOrTrade(e.target.value)} placeholder="Ej. Ing. Sistemas" className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-pixel text-slate-400">Ciclo Actual</label>
                    <select value={cycle} onChange={(e) => setCycle(e.target.value)} className="w-full bg-slate-900 border-2 border-slate-700 p-3 text-sm outline-none">
                      <option value="">Selecciona...</option>
                      {["1-2", "3-4", "5-6", "7-8", "9-10", "Egresado"].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white/5 transition-colors">
                  <input type="checkbox" checked={hasExperience} onChange={(e) => setHasExperience(e.target.checked)} className="w-4 h-4 accent-[#FCD34D]" />
                  <span className="text-xs">¿Tienes experiencia previa en prácticas?</span>
                </label>
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="pixel-btn bg-slate-700 text-white w-1/3 text-xs">ATRÁS</button>
                <button onClick={next} disabled={!university || !studyOrTrade || !cycle} className="pixel-btn bg-[#FCD34D] text-[#0F172A] flex-1">CONTINUAR ▶</button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-6">
              <div className="text-center">
                <h2 className="font-pixel text-xl text-[#FCD34D] mb-2">ELIGE TU CLASE</h2>
                <p className="text-xs text-slate-400">Define tu estilo de juego profesional</p>
              </div>
              <div className="grid grid-cols-1 gap-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                {HERO_CLASSES.map((c) => (
                  <button 
                    key={c.id} 
                    onClick={() => setSelectedClass(c)}
                    className={cn(
                      "flex items-center gap-4 p-4 pixel-border transition-all text-left",
                      selectedClass.id === c.id ? "bg-[#1E3A8A] border-[#FCD34D] scale-[1.02]" : "bg-white/5 border-slate-700 opacity-60 hover:opacity-100"
                    )}
                  >
                    <span className="text-3xl">{c.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-pixel text-xs text-[#FCD34D]">{c.name}</p>
                      <p className="text-[10px] text-slate-300 mt-1">{c.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="pixel-btn bg-slate-700 text-white w-1/3 text-xs">ATRÁS</button>
                <button onClick={next} className="pixel-btn bg-[#FCD34D] text-[#0F172A] flex-1">ELEGIR CLASE ⚔️</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="w-full space-y-6">
              <div className="text-center">
                <h2 className="font-pixel text-xl text-[#FCD34D] mb-2">TU EDGE & METAS</h2>
                <p className="text-xs text-slate-400">Personaliza tu aventura</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-pixel text-slate-400 uppercase">Intereses (2-4)</p>
                  <div className="flex flex-wrap gap-2">
                    {INTERESTS.map(i => (
                      <button 
                        key={i} 
                        onClick={() => toggleList(interests, setInterests, i, 4)}
                        className={cn("px-3 py-2 text-[9px] font-pixel pixel-border transition-all", interests.includes(i) ? "bg-[#FCD34D] text-slate-900" : "bg-white/5 text-slate-300")}
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] font-pixel text-slate-400 uppercase">Metas Principales</p>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map(g => (
                      <button 
                        key={g} 
                        onClick={() => toggleList(selectedGoals, setSelectedGoals, g, 3)}
                        className={cn("px-3 py-2 text-[9px] font-pixel pixel-border transition-all", selectedGoals.includes(g) ? "bg-[#10B981] text-white" : "bg-white/5 text-slate-300")}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="pixel-btn bg-slate-700 text-white w-1/3 text-xs">ATRÁS</button>
                <button onClick={next} disabled={interests.length < 2 || selectedGoals.length < 1} className="pixel-btn bg-[#FCD34D] text-[#0F172A] flex-1">REVISAR CARTA 📜</button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full space-y-6">
              <div className="text-center">
                <h2 className="font-pixel text-xl text-[#FCD34D] mb-1">¡CARTA LISTA!</h2>
                <p className="text-[8px] font-pixel text-[#10B981] animate-pulse">HERO PROFILE SYNCING...</p>
              </div>
              
              <div className="bg-slate-900 border-4 border-[#1E3A8A] pixel-shadow p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 bg-[#1E3A8A] text-[8px] font-pixel text-white">CLASE: {selectedClass.name}</div>
                <div className="flex gap-4 mb-6">
                  <div className="relative">
                    <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${username}`} alt="avatar" className="w-24 h-24 bg-[#0F172A] pixel-border border-[#FCD34D]" />
                    <div className="absolute -bottom-2 -right-2 bg-[#FCD34D] text-[#0F172A] font-pixel text-[12px] w-8 h-8 flex items-center justify-center border-2 border-[#0F172A]">1</div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-pixel text-sm text-[#FCD34D] truncate">{username}</h3>
                    <p className="text-[10px] text-slate-300">{name}, {age} años</p>
                    <p className="text-[10px] text-slate-300">📍 {region}</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">{university}</p>
                  </div>
                </div>
                
                <div className="space-y-3 border-t border-white/10 pt-4">
                  <div className="flex justify-between text-[8px] font-pixel text-slate-500">
                    <span>XP INICIAL</span>
                    <span>150 / 1000</span>
                  </div>
                  <div className="h-1.5 bg-white/5 border border-slate-700">
                    <div className="h-full bg-[#10B981] w-[15%]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {selectedGoals.map(g => (
                      <div key={g} className="bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 text-[7px] font-pixel p-1 text-center">🎯 {g}</div>
                    ))}
                  </div>
                </div>
              </div>

              <button onClick={finish} className="pixel-btn bg-[#FCD34D] text-[#0F172A] w-full text-lg py-4">INICIAR MI QUEST 🚀</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
