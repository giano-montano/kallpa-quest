import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { KallpaShell } from "@/components/KallpaShell";
import { useKallpa } from "@/lib/store";
import { guideQuestions, guideAcknowledgments } from "@/lib/seed";

export const Route = createFileRoute("/mundo/1")({
  head: () => ({ meta: [{ title: "Mundo 1 — KallpaQuest" }] }),
  component: Mundo1,
});

function Mundo1() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  const pushChat = useKallpa((s) => s.pushChat);
  const setWorlds = useKallpa((s) => s.setWorlds);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) { navigate({ to: "/onboarding", replace: true }); return; }
    
    // Obtenemos el historial más fresco directamente del store para evitar problemas de cierres (closures)
    // especialmente durante el StrictMode de React en desarrollo.
    const latestHistory = useKallpa.getState().user?.chatHistory || [];
    
    if (latestHistory.length === 0) {
      pushChat({ role: "guide", text: guideQuestions[0], ts: Date.now() });
    } else {
      const lastMsg = latestHistory[latestHistory.length - 1];
      const userAnswersCount = latestHistory.filter(m => m.role === "user").length;
      
      // Si el usuario respondió (último mensaje es "user") y aún faltan preguntas
      if (lastMsg.role === "user" && userAnswersCount < guideQuestions.length) {
        const nextQ = guideQuestions[userAnswersCount];
        
        // Verificación doble: que no sea el último mensaje y que no esté en el historial
        const alreadyAsked = latestHistory.some(m => m.role === "guide" && m.text === nextQ);
        if (!alreadyAsked) {
          pushChat({ role: "guide", text: nextQ, ts: Date.now() });
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [user?.chatHistory.length]);

  if (!user) return null;

  const userAnswers = user.chatHistory.filter((m) => m.role === "user").length;
  const questionNumber = Math.min(userAnswers + 1, 5);

  const send = async () => {
    if (draft.trim().length < 10 || busy) return;
    setBusy(true);
    const text = draft.trim();
    setDraft("");
    pushChat({ role: "user", text, ts: Date.now() });
    const answeredCount = userAnswers + 1;

    await new Promise((r) => setTimeout(r, 800));
    const ack = guideAcknowledgments[Math.floor(Math.random() * guideAcknowledgments.length)];
    pushChat({ role: "guide", text: ack, ts: Date.now() });

    if (answeredCount < guideQuestions.length) {
      await new Promise((r) => setTimeout(r, 600));
      pushChat({ role: "guide", text: guideQuestions[answeredCount], ts: Date.now() });
      setBusy(false);
    } else {
      await new Promise((r) => setTimeout(r, 600));
      pushChat({ role: "guide", text: "¡Ya tengo lo que necesito! Procesando tu Canvas de Héroe...", ts: Date.now() });
      await new Promise((r) => setTimeout(r, 1500));
      setWorlds({ mundo1Completed: true, mundo2Unlocked: true });
      navigate({ to: "/canvas" });
    }
  };

  return (
    <KallpaShell>
      <div className="p-4 space-y-3 flex flex-col" style={{ height: "calc(100vh - 11rem)" }}>
        <div>
          <p className="font-pixel text-[10px] mb-2 text-[#1E3A8A]">MUNDO 1: EL ESPEJO</p>
          <p className="text-xs mb-1">Pregunta {questionNumber} de 5</p>
          <div className="h-3 bg-white pixel-border overflow-hidden">
            <div className="h-full bg-[#10B981] transition-all" style={{ width: `${(questionNumber / 5) * 100}%` }} />
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto bg-white pixel-border pixel-shadow p-3 space-y-3">
          {user.chatHistory.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "guide" && (
                <div className="w-8 h-8 bg-[#1E3A8A] pixel-border flex items-center justify-center text-lg shrink-0">🤖</div>
              )}
              <div className={`max-w-[75%] pixel-border p-2 text-sm ${m.role === "user" ? "bg-[#FCD34D]" : "bg-[#FCE99A]"}`}>
                {m.text}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-[#FCE99A] pixel-border p-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Tu respuesta (mín. 10 caracteres)..."
            rows={2}
            disabled={busy}
            className="w-full bg-white pixel-border p-2 text-sm"
          />
          <button onClick={send} disabled={draft.trim().length < 10 || busy} className="pixel-btn bg-[#10B981] text-white w-full mt-2">
            {busy ? "..." : "Enviar Respuesta 🚀"}
          </button>
        </div>
      </div>
    </KallpaShell>
  );
}