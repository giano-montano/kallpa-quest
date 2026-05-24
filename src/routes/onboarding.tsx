import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKallpa, makeBlankUser } from "@/lib/store";
import { INTERESTS, PERU_REGIONS } from "@/lib/seed";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Onboarding — KallpaQuest" }] }),
  component: Onboarding,
});

function Onboarding() {
  const navigate = useNavigate();
  const setUser = useKallpa((s) => s.setUser);
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(21);
  const [region, setRegion] = useState("");
  const [studyOrTrade, setStudyOrTrade] = useState("");

  const username = useMemo(() => {
    if (!name || !region) return "@Hero";
    const n = name.trim().split(/\s+/)[0];
    return `@${n}_${region.replace(/\s+/g, "_")}`;
  }, [name, region]);

  const next = () => setStep((s) => Math.min(3, s + 1));
  const toggleInterest = (i: string) => {
    setInterests((curr) =>
      curr.includes(i) ? curr.filter((x) => x !== i) : curr.length < 4 ? [...curr, i] : curr
    );
  };

  const canNextStep2 = interests.length >= 2 && interests.length <= 4;
  const canNextStep3 = name.trim() && age >= 14 && age <= 99 && region && studyOrTrade.trim();

  const finish = () => {
    setUser(
      makeBlankUser({
        username, name: name.trim(), age, region, studyOrTrade: studyOrTrade.trim(), interests,
      })
    );
    navigate({ to: "/mapa" });
  };

  return (
    <div className="min-h-screen bg-[#FCE99A] font-body text-slate-900 flex flex-col">
      <div className="px-4 pt-6 flex justify-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-3 h-3 border-2 border-slate-900 ${i <= step ? "bg-[#FCD34D]" : "bg-white"}`}
          />
        ))}
      </div>

      <div className="flex-1 flex items-start sm:items-center justify-center px-4 py-6">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="s0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center">
                <h1 className="font-pixel text-2xl sm:text-4xl leading-tight text-[#1E3A8A] mb-4">
                  KALLPA<br/>QUEST
                </h1>
                <p className="font-body text-sm sm:text-base mb-8 px-2">
                  Construye tu ventaja competitiva con impacto real.
                </p>
                <button onClick={next} className="pixel-btn bg-[#FCD34D] text-slate-900 w-full">
                  Comenzar mi Quest ▶
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="font-pixel text-lg sm:text-xl text-[#1E3A8A] mb-2 text-center">¿Cuál es tu Edge?</h2>
                <p className="text-xs text-center mb-5 text-slate-700">Elige entre 2 y 4 intereses</p>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {INTERESTS.map((i) => {
                    const active = interests.includes(i);
                    return (
                      <button
                        key={i}
                        onClick={() => toggleInterest(i)}
                        className={`pixel-border pixel-shadow-sm px-3 py-2 text-xs font-pixel transition-transform ${
                          active ? "bg-[#FCD34D]" : "bg-white"
                        }`}
                        style={{ fontSize: "9px" }}
                      >
                        {i}
                      </button>
                    );
                  })}
                </div>
                <button onClick={next} disabled={!canNextStep2} className="pixel-btn bg-[#10B981] text-white w-full">
                  Siguiente ▶
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="font-pixel text-base sm:text-lg text-[#1E3A8A] mb-4 text-center">¿QUIÉN ERES?</h2>
                <div className="space-y-3">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" className="w-full pixel-border bg-white px-3 py-2 text-sm" />
                  <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} placeholder="Edad" className="w-full pixel-border bg-white px-3 py-2 text-sm" />
                  <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full pixel-border bg-white px-3 py-2 text-sm">
                    <option value="">Selecciona tu región</option>
                    {PERU_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <input value={studyOrTrade} onChange={(e) => setStudyOrTrade(e.target.value)} placeholder="Carrera u oficio" className="w-full pixel-border bg-white px-3 py-2 text-sm" />
                  <div className="bg-white pixel-border p-2 text-xs font-pixel text-center" style={{ fontSize: "9px" }}>
                    USUARIO: {username}
                  </div>
                </div>
                <button onClick={next} disabled={!canNextStep3} className="pixel-btn bg-[#10B981] text-white w-full mt-4">
                  Crear mi Carta ▶
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <h2 className="font-pixel text-sm sm:text-base text-[#1E3A8A] mb-4 text-center">
                  TU CARTA DE HÉROE
                </h2>
                <div className="bg-white pixel-border pixel-shadow p-4 mb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(username)}`}
                      alt="avatar"
                      className="w-20 h-20 pixel-border bg-[#FCE99A]"
                    />
                    <div>
                      <p className="font-pixel text-[10px] text-[#1E3A8A]">{username}</p>
                      <p className="text-xs mt-1">{name}, {age} años</p>
                      <p className="text-xs">📍 {region}</p>
                    </div>
                  </div>
                  <p className="text-xs mb-2"><b>Carrera:</b> {studyOrTrade}</p>
                  <div className="flex flex-wrap gap-1">
                    {interests.map((i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 bg-[#FCD34D] pixel-border" style={{ fontFamily: "Press Start 2P" }}>{i}</span>
                    ))}
                  </div>
                </div>
                <button onClick={finish} className="pixel-btn bg-[#FCD34D] text-slate-900 w-full">
                  Iniciar mi Quest 🚀
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}