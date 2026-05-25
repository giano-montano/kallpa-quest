import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PixelTopBar } from "@/components/KallpaShell";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "KallpaQuest — RPG Career Adventure" }] }),
  component: Landing,
});

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col font-body overflow-hidden relative">
      {/* RPG Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-bounce">🏰</div>
        <div className="absolute bottom-20 right-10 text-6xl animate-pulse">⚔️</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] blur-3xl bg-[#1E3A8A] rounded-full w-96 h-96" />
      </div>

      <PixelTopBar showRecruiter={true} />

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8 max-w-2xl"
        >
          <div className="space-y-4">
            <motion.h1 
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="font-pixel text-4xl sm:text-6xl text-[#FCD34D] drop-shadow-[4px_4px_0_#1E3A8A]"
            >
              KALLPA<br/>QUEST
            </motion.h1>
            <p className="font-pixel text-xs sm:text-sm tracking-widest text-slate-300">
              EL REINO DE TU CARRERA PROFESIONAL
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 p-6 pixel-shadow space-y-4 text-center">
            <p className="text-lg sm:text-xl font-medium">
              "En este reino, tu talento no es un papel, es tu <span className="text-[#FCD34D]">poder real</span>."
            </p>
            <p className="text-sm text-slate-400">
              Supera desafíos, conecta con mentores legendarios y construye la ventaja competitiva que buscan las empresas líderes de Perú.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
            <button 
              onClick={() => navigate({ to: "/onboarding" })}
              className="pixel-btn bg-[#FCD34D] text-[#0F172A] text-lg px-12 py-4 flex items-center justify-center gap-2 group"
            >
              COMENZAR QUEST <span className="group-hover:translate-x-2 transition-transform">▶</span>
            </button>
          </div>

          <div className="flex justify-center gap-8 pt-8">
            <div className="text-center">
              <p className="font-pixel text-xl text-[#10B981]">+10k</p>
              <p className="text-[10px] text-slate-500 font-pixel mt-1 uppercase">Héroes</p>
            </div>
            <div className="text-center">
              <p className="font-pixel text-xl text-[#F97316]">50+</p>
              <p className="text-[10px] text-slate-500 font-pixel mt-1 uppercase">Mentores</p>
            </div>
            <div className="text-center">
              <p className="font-pixel text-xl text-[#7C3AED]">BCP</p>
              <p className="text-[10px] text-slate-500 font-pixel mt-1 uppercase">Sponsor</p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="p-4 text-center text-[10px] text-slate-600 font-pixel">
        © 2026 KALLPAQUEST — POWERED BY BCP
      </footer>
    </div>
  );
}
