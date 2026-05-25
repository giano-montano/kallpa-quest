import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { candidates } from "@/lib/seed";
import { useKallpa } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/recruiter")({
  head: () => ({ meta: [{ title: "Radar de Talento B2B — KallpaQuest" }] }),
  component: Recruiter,
});

type Cand = (typeof candidates)[number] & { 
  heroClass?: string; 
  university?: string; 
  cycle?: string;
  goals?: string[];
};

function Recruiter() {
  const user = useKallpa((s) => s.user);
  const [selected, setSelected] = useState<Cand | null>(null);
  const [tab, setTab] = useState<"cand" | "pipe" | "an">("cand");
  const [filterClass, setFilterClass] = useState<string>("Todas");

  // Mix real user into the list
  const allCandidates = useMemo(() => {
    const list: Cand[] = [...candidates].map(c => ({
      ...c,
      heroClass: ["Líder", "Analista", "Estratega", "Innovador"][Math.floor(Math.random() * 4)]
    }));

    if (user) {
      const userCand: Cand = {
        username: user.username,
        name: user.name,
        age: user.age,
        region: user.region,
        edgeScore: user.xp + (user.level * 200),
        topSkills: user.canvasFoda.slice(0, 3).map(s => s.skill),
        fitPercent: 98,
        fitRole: user.goals[0] || "Practicante de Alto Impacto",
        canvas: user.canvasFoda,
        heroClass: user.heroClass,
        university: user.university,
        cycle: user.cycle,
        goals: user.goals
      };
      return [userCand, ...list];
    }
    return list;
  }, [user]);

  const filtered = useMemo(() => {
    if (filterClass === "Todas") return allCandidates;
    return allCandidates.filter(c => c.heroClass === filterClass);
  }, [allCandidates, filterClass]);

  const stats = [
    { label: "Vistos hoy", value: 42, color: "text-blue-600" },
    { label: "Matches IA", value: 12, color: "text-emerald-600" },
    { label: "Nuevos Héroes", value: 5, color: "text-amber-600" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-body">
      {/* Header Premium */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="bg-[#1E3A8A] p-2 rounded-lg">
                <span className="font-pixel text-[10px] text-white">KQ</span>
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Radar de Talento <span className="text-[#1E3A8A]">Premium</span></h1>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Dashboard Corporativo · BCP</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-6 mr-6 border-r pr-6 border-slate-200">
                {stats.map(s => (
                  <div key={s.label} className="text-right">
                    <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">{s.label}</p>
                    <p className={cn("text-sm font-bold leading-tight", s.color)}>{s.value}</p>
                  </div>
                ))}
              </div>
              <Link to="/mapa" className="text-sm font-medium text-slate-600 hover:text-[#1E3A8A] transition-colors">
                ← Regresar al Mapa
              </Link>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 border-t border-slate-100">
          {[
            { id: "cand", label: "Scouting de Héroes" },
            { id: "pipe", label: "Desafíos Activos" },
            { id: "an", label: "Market Intelligence" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={cn(
                "px-1 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all",
                tab === t.id ? "border-[#1E3A8A] text-[#1E3A8A]" : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {tab !== "cand" ? (
          <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 p-20 text-center space-y-4">
             <div className="text-4xl">📊</div>
             <p className="text-slate-500 font-medium">Esta sección está reservada para cuentas de reclutamiento Senior.</p>
             <button className="text-xs font-bold text-[#1E3A8A] underline uppercase">Solicitar acceso demo</button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            {/* Sidebar Filters */}
            <aside className="space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Filtros Inteligentes</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Clase de Héroe</label>
                    <select 
                      value={filterClass}
                      onChange={(e) => setFilterClass(e.target.value)}
                      className="mt-2 w-full text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#1E3A8A]/10"
                    >
                      <option>Todas</option>
                      <option>Líder</option>
                      <option>Estratega</option>
                      <option>Innovador</option>
                      <option>Analista</option>
                      <option>Creador</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Edge Score Mínimo ({filtered[0]?.edgeScore || 1000})</label>
                    <input type="range" min={0} max={2000} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1E3A8A] mt-3" />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Estado Académico</label>
                    <div className="mt-2 space-y-2">
                      {["Últimos Ciclos", "Egresados", "Con Experiencia"].map(f => (
                        <label key={f} className="flex items-center gap-2 cursor-pointer group">
                          <div className="w-4 h-4 rounded border border-slate-300 group-hover:border-[#1E3A8A] transition-colors" />
                          <span className="text-xs text-slate-600 font-medium">{f}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button className="w-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-lg shadow-lg shadow-slate-200 hover:bg-black transition-all">
                    Guardar Búsqueda
                  </button>
                </div>
              </div>
              
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                <p className="text-[9px] font-bold text-emerald-800 uppercase mb-1">Tip de Reclutamiento</p>
                <p className="text-[11px] text-emerald-700 leading-relaxed">Los <b>Estrategas</b> con racha de +7 días suelen tener un 30% más de adaptabilidad en equipos ágiles.</p>
              </div>
            </aside>

            {/* Candidate List */}
            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <p className="text-sm font-medium text-slate-500">Mostrando <span className="text-slate-900 font-bold">{filtered.length} talentos</span> compatibles</p>
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]">
                  <span>Ordenar por: Fit Score</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>

              <div className="grid gap-4">
                {filtered.map((c, i) => {
                   const isUser = user && c.username === user.username;
                   return (
                    <button
                      key={c.username}
                      onClick={() => setSelected(c)}
                      className={cn(
                        "w-full text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-[#1E3A8A] hover:shadow-xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden",
                        isUser && "border-[#1E3A8A] ring-2 ring-[#1E3A8A]/5 shadow-lg"
                      )}
                    >
                      {isUser && (
                        <div className="absolute top-0 right-0 bg-[#1E3A8A] text-white text-[8px] font-bold px-3 py-1 uppercase tracking-tighter rounded-bl-lg">
                          Top Match IA
                        </div>
                      )}
                      
                      <div className="flex items-start gap-6">
                        <div className="relative shrink-0">
                          <img
                            src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(c.username)}`}
                            alt={c.name}
                            className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute -bottom-2 -right-2 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm text-[9px] font-bold">
                            NV.{Math.floor(c.edgeScore / 200)}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors">{c.name}</h3>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 uppercase">{c.heroClass}</span>
                              </div>
                              <p className="text-xs text-slate-500 font-medium mt-0.5">{c.username} · {c.region} · {c.age} años</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 leading-none">Edge Score</p>
                              <p className="text-xl font-black text-[#1E3A8A]">{c.edgeScore}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {c.topSkills.map((s) => (
                              <span key={s} className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-[#F1F5F9] text-slate-600 border border-slate-200/50 uppercase">{s}</span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-xs font-bold text-emerald-700">{c.fitPercent}% Fit</span>
                              </div>
                              <span className="text-xs text-slate-400 font-medium tracking-tight">Match para {c.fitRole}</span>
                            </div>
                            <span className="text-[10px] font-bold text-[#1E3A8A] opacity-0 group-hover:opacity-100 transition-opacity">Ver Expediente →</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto bg-white p-0 border-l-0">
          {selected && (
            <div className="h-full flex flex-col">
              <div className="bg-[#1E3A8A] p-8 text-white">
                <div className="flex items-center gap-6">
                   <img
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(selected.username)}`}
                      alt={selected.name}
                      className="w-28 h-28 rounded-2xl bg-white/10 border-2 border-white/20 p-2 shadow-2xl"
                    />
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-black tracking-tight">{selected.name}</h2>
                        <span className="text-[10px] font-bold px-3 py-1 rounded bg-white/20 border border-white/20 uppercase">NV.{Math.floor(selected.edgeScore / 200)} {selected.heroClass}</span>
                      </div>
                      <p className="text-blue-100 font-medium">{selected.university || "Universidad de Lima"} · {selected.cycle || "8vo Ciclo"}</p>
                      <div className="flex gap-2">
                         {selected.goals?.map(g => (
                            <span key={g} className="text-[9px] font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 rounded uppercase tracking-tighter">🎯 {g}</span>
                         ))}
                      </div>
                    </div>
                </div>
              </div>

              <div className="p-8 space-y-8 flex-1">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Brújula de Soft Skills</h3>
                    <div className="h-64 bg-slate-50 rounded-xl border border-slate-100 p-2 relative">
                      <ResponsiveContainer>
                        <RadarChart data={selected.canvas}>
                          <PolarGrid stroke="#CBD5E1" />
                          <PolarAngleAxis dataKey="skill" tick={{ fontSize: 9, fontWeight: 700, fill: '#64748B' }} />
                          <PolarRadiusAxis domain={[0, 100]} axisLine={false} tick={false} />
                          <Radar dataKey="score" stroke="#1E3A8A" strokeWidth={3} fill="#1E3A8A" fillOpacity={0.2} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Impacto Proyectado</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { l: "Valor Social", v: 24, c: "text-blue-600" },
                        { l: "Económico", v: 8, c: "text-emerald-600" },
                        { l: "Ambiental", v: 15, c: "text-amber-600" },
                        { l: "Público", v: 6, c: "text-rose-600" },
                      ].map((s) => (
                        <div key={s.l} className="bg-slate-50 rounded-xl border border-slate-100 p-4 transition-transform hover:scale-[1.02]">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{s.l}</p>
                          <p className={cn("text-2xl font-black mt-1", s.c)}>{s.v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Validación de Simulaciones</h3>
                  <div className="space-y-2">
                    {[
                      { m: "Mundo 1: El Espejo", s: "Validado por IA", d: "Detectada alta autorregulación y resiliencia emocional." },
                      { m: "Mundo 2: Sala de Crisis", s: "Completado", d: "Resolución de conflictos en el escenario de cliente furioso." },
                      { m: "Boss Final: Portales BCP", s: "Elegible", d: "Matches activos con Andrea Vásquez y Carlos Mendoza." },
                    ].map(m => (
                      <div key={m.m} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-[#1E3A8A]/20 transition-all">
                        <div>
                          <p className="text-xs font-bold text-slate-800">{m.m}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">{m.d}</p>
                        </div>
                        <span className="text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{m.s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-slate-100 bg-slate-50/50 flex gap-4 sticky bottom-0">
                <button
                  onClick={() => toast.success(`Invitación enviada a ${selected.name}`)}
                  className="flex-1 bg-[#1E3A8A] hover:bg-[#1e3a8ad0] text-white text-xs font-bold uppercase tracking-widest py-4 rounded-xl shadow-xl shadow-[#1E3A8A]/20 transition-all active:scale-[0.98]"
                >
                  Invitar a Entrevista
                </button>
                <button
                  onClick={() => toast.info(`Desafío técnico enviado a ${selected.name}`)}
                  className="bg-white border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-xl hover:bg-slate-50 transition-all"
                >
                  Enviar Desafío
                </button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
