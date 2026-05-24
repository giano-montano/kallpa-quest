import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { mentors } from "@/lib/seed";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mentores")({
  head: () => ({ meta: [{ title: "Mis Mentores — KallpaQuest" }] }),
  component: Mentores,
});

function Mentores() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);

  if (!user) return null;

  return (
    <KallpaShell>
      <div className="p-4 space-y-6">
        <h1 className="font-pixel text-sm text-[#1E3A8A] text-center">TU RED DE MENTORES</h1>

        <div className="grid gap-4">
          {mentors.map((m, i) => {
            const isUnlocked = user.unlockedMentors.includes(m.id);
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "bg-white pixel-border pixel-shadow p-3 flex gap-3 items-center transition-all",
                  !isUnlocked && "opacity-60 grayscale bg-slate-100"
                )}
              >
                <div className="relative">
                  {isUnlocked && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                      className="absolute inset-0 rounded-full bg-yellow-400 blur-sm"
                    />
                  )}
                  <img
                    src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${m.avatarSeed}`}
                    alt={m.name}
                    className="relative w-16 h-16 bg-[#FCE99A] pixel-border shrink-0"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-pixel text-[10px] truncate">{m.name}</h3>
                    {!isUnlocked && <span className="text-xs">🔒</span>}
                  </div>
                  <p className="text-[8px] font-pixel text-[#1E3A8A] mt-1">{m.role} @ {m.company}</p>
                  
                  {isUnlocked ? (
                    <button 
                      onClick={() => toast("Próximamente: agendamiento en vivo 📅")}
                      className="mt-2 bg-[#10B981] text-white text-[7px] font-pixel px-2 py-1 pixel-border pixel-shadow-sm active:translate-y-0.5 active:shadow-none transition-all"
                    >
                      AGENDAR PRIMERA SESIÓN
                    </button>
                  ) : (
                    <p className="text-[7px] text-slate-500 mt-2 uppercase">Completa niveles para desbloquear</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-[#FCE99A] pixel-border p-4 relative">
          <div className="absolute -top-3 left-4 w-6 h-6 bg-[#1E3A8A] pixel-border flex items-center justify-center text-xs">🤖</div>
          <p className="text-xs">
            ESTA ES TU RED. ESTOS PROFESIONALES ACEPTARON CONOCERTE GRACIAS A TU CANVAS. LA PRÓXIMA VEZ QUE POSTULES A UNA PRÁCTICA, YA NO LLEGAS VACÍO.
          </p>
        </div>

        <button 
          onClick={() => navigate({ to: "/mapa" })}
          className="pixel-btn bg-[#FCD34D] w-full"
        >
          VOLVER AL MAPA 🗺️
        </button>
      </div>
    </KallpaShell>
  );
}
