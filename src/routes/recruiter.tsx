import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { candidates } from "@/lib/seed";

export const Route = createFileRoute("/recruiter")({
  head: () => ({ meta: [{ title: "Panel Reclutador — KallpaQuest" }] }),
  component: Recruiter,
});

type Cand = (typeof candidates)[number];

function Recruiter() {
  const [selected, setSelected] = useState<Cand | null>(null);
  const [tab, setTab] = useState<"cand" | "pipe" | "an">("cand");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-body">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">Panel Reclutador</h1>
            <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-medium">BCP</span>
          </div>
          <Link to="/mapa" className="text-sm text-slate-600 hover:text-slate-900 underline">
            ← Volver al juego
          </Link>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-1 border-t border-slate-100">
          {[
            { id: "cand", label: "Candidatos" },
            { id: "pipe", label: "Pipeline" },
            { id: "an", label: "Analítica" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-4 py-2 text-sm border-b-2 transition-colors ${
                tab === t.id ? "border-blue-700 text-blue-700 font-medium" : "border-transparent text-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab !== "cand" ? (
          <div className="bg-white rounded-lg border border-slate-200 p-8 text-center text-slate-500">
            Próximamente.
          </div>
        ) : (
          <div className="grid lg:grid-cols-[240px_1fr] gap-6">
            <aside className="hidden lg:block bg-white rounded-lg border border-slate-200 p-4 space-y-4 h-fit">
              <h3 className="text-sm font-semibold">Filtros</h3>
              <div>
                <label className="text-xs text-slate-600">Región</label>
                <select className="mt-1 w-full text-sm border border-slate-300 rounded px-2 py-1.5">
                  <option>Todas</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-600">Min. Edge Score</label>
                <input type="range" min={0} max={2000} defaultValue={1000} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-600">Skills</label>
                <input type="text" placeholder="Buscar skill..." className="mt-1 w-full text-sm border border-slate-300 rounded px-2 py-1.5" />
              </div>
            </aside>

            <div className="space-y-3">
              <p className="text-sm text-slate-600">{candidates.length} candidatos encontrados</p>
              {candidates.map((c) => (
                <button
                  key={c.username}
                  onClick={() => setSelected(c)}
                  className="w-full text-left bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(c.username)}`}
                      alt={c.name}
                      className="w-14 h-14 rounded-lg bg-slate-100 border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <h3 className="font-semibold text-slate-900">{c.name}</h3>
                          <p className="text-xs text-slate-500">{c.username} · {c.age} años · {c.region}</p>
                        </div>
                        <span className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-900 font-medium whitespace-nowrap">
                          Edge {c.edgeScore}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {c.topSkills.map((s) => (
                          <span key={s} className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700">{s}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
                          Fit {c.fitPercent}%
                        </span>
                        <span className="text-xs text-slate-600">→ {c.fitRole}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>Perfil de candidato</SheetTitle>
              </SheetHeader>
              <div className="space-y-5 mt-4">
                <div className="flex items-center gap-4">
                  <img
                    src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(selected.username)}`}
                    alt={selected.name}
                    className="w-20 h-20 rounded-lg bg-slate-100 border border-slate-200"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">{selected.name}</h2>
                    <p className="text-sm text-slate-500">{selected.username}</p>
                    <p className="text-sm text-slate-600">{selected.region} · {selected.age} años</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Brújula de Alineación</h3>
                  <div className="h-64 bg-slate-50 rounded-lg border border-slate-200 p-2">
                    <ResponsiveContainer>
                      <RadarChart data={selected.canvas}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} />
                        <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                        <Radar dataKey="score" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { l: "Valor Social", v: 24 },
                    { l: "Económico", v: 8 },
                    { l: "Ambiental", v: 15 },
                    { l: "Público", v: 6 },
                  ].map((s) => (
                    <div key={s.l} className="bg-white rounded-lg border border-slate-200 p-3">
                      <p className="text-xs text-slate-500">{s.l}</p>
                      <p className="text-xl font-semibold text-slate-900">{s.v}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Mundos completados</h3>
                  <ul className="text-sm space-y-1">
                    <li>✓ Mundo 1: El Espejo</li>
                    <li className="text-slate-500">🔒 Mundo 2: Sala de Crisis</li>
                    <li className="text-slate-500">🔒 Boss Final</li>
                  </ul>
                </div>

                <button
                  onClick={() => toast.success(`Invitación enviada a ${selected.username}`)}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
                >
                  Invitar a entrevista
                </button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}