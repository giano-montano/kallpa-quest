# KallpaQuest — SPEC DELTA v1.2

> Adendum al `KALLPAQUEST_SPEC.md` v1.1. Este documento contiene **solo cambios y adiciones**.
> Filosofía: el spec es el contrato. El código sigue al spec. Cualquier cambio de scope pasa primero por aquí.

---

## Changelog

| Cambio | Justificación |
|---|---|
| Stack actualizado a TanStack Start + Vite + Tailwind v4 | Realidad: Lovable usó este stack por defecto. El spec debe reflejar lo que existe. |
| Mundo 2 "Sala de Crisis" pasa de `[BLOQUEADO]` a implementación happy-path mockeada | Demo más completa para video sin scope explosivo. |
| Mundo 3 "Boss Final" pasa de teaser a implementación happy-path | Pantalla de unlock ya existe como P5; se promueve a Mundo navegable completo. |
| Squads sigue diferido a v3 | No validado en mockups; riesgo de scope. |

---

## 1. Corrección de stack técnico

Reemplazar la sección 4 del spec original con:

```
- TanStack Start + Vite 7
- React + TypeScript
- Tailwind CSS v4 (configuración en CSS, no tailwind.config.js)
- shadcn/ui (verificar compatibilidad con Tailwind v4)
- Framer Motion
- Zustand con `persist` middleware
- Recharts (PieChart, RadarChart)
- Lucide React
- "Press Start 2P" via Google Fonts (con fallback `monospace` por si falla la conexión)
- DiceBear pixel-art para avatares
- Deploy: Cloudflare Pages
```

---

## 2. Nuevo: Mundo 2 — Sala de Crisis (Equipos)

### Propósito narrativo

El usuario "ya se conoce" tras Mundo 1. Ahora se enfrenta a un simulacro de crisis con un equipo virtual. El Mundo mide skills colaborativas que no se pudieron medir en Mundo 1.

### Mecánica

**Tipo**: árbol de decisión simple con 3 escenarios secuenciales. Multiple choice puro (3 opciones por escenario). Sin texto libre del usuario → cero riesgo de salirse del happy path.

**Equipo virtual NPC**: 3 personajes pixel-art con nombres y roles fijos.
- **Sofía** — la perfeccionista (avatarSeed: `sofia_npc`)
- **Marco** — el creativo impulsivo (avatarSeed: `marco_npc`)
- **Rosa** — la pragmática silenciosa (avatarSeed: `rosa_npc`)

Cada NPC tiene reacciones hardcodeadas para cada decisión del usuario (bubbles cortas).

### Skills nuevas que se desbloquean al completar

3 skills colaborativas que se SUMAN al Canvas FODA del usuario (no reemplazan las 6 originales):

- **LIDERAZGO DE EQUIPO**
- **NEGOCIACIÓN**
- **RESOLUCIÓN DE CONFLICTOS**

Resultado hardcodeado tras completar (para Juan_Piura): 75 / 55 / 70.

### Estructura del flow (route `/mundo/2`)

**Entrada**: tap en portal Mundo 2 desde `/mapa`. Solo accesible si `worldsProgress.mundo2Unlocked === true` (se desbloquea al completar Mundo 1).

**Intro** (1 pantalla, animación de entrada estilo P5 teaser):
- Sprite/emoji de oficina en llamas o alerta roja 🚨
- Título "MUNDO 2: SALA DE CRISIS"
- Guía IA bubble: "¡Atención, héroe! Tu equipo enfrenta una crisis. Una iniciativa importante peligra. Tus compañeros necesitan tu liderazgo."
- 3 cards pequeñas de los NPC con sus avatares + nombre + rol
- Botón "Entrar a la Sala 🚪"

**Escenario 1 — El cliente furioso** (route interna o componente):
- Setup: "Un cliente clave amenaza con cancelar el contrato. Sofía propone disculpas formales. Marco quiere ofrecer descuento inmediato. ¿Qué haces?"
- 3 opciones radio:
  - A) "Escuchar al cliente primero antes de proponer solución" → +Liderazgo, +Resolución de Conflictos
  - B) "Combinar disculpa formal con propuesta concreta de mejora" → +Negociación, +Liderazgo
  - C) "Ofrecer el descuento inmediato para no perder al cliente" → +Negociación (menor peso)
- NPCs reaccionan con 1 bubble corta cada uno tras la elección (hardcodeada por opción)
- Botón "Siguiente"

**Escenario 2 — El desacuerdo interno**:
- Setup: "Sofía y Marco discuten frente al equipo. La tensión paraliza el trabajo. Rosa te mira esperando que actúes."
- 3 opciones:
  - A) "Pedir hablar a solas con cada uno antes de continuar" → +Resolución de Conflictos
  - B) "Proponer al equipo que cada uno defienda su postura por 2 minutos" → +Liderazgo, +Negociación
  - C) "Tomar tú la decisión y avanzar para no perder tiempo" → +Liderazgo (menor peso, riesgo)
- Reacciones NPC + botón

**Escenario 3 — La presentación final**:
- Setup: "Solo queda una hora antes de presentar al directorio. Marco trae una idea creativa de último minuto que podría brillar o destruirlo todo."
- 3 opciones:
  - A) "Validar la idea rápido con el equipo y decidir colectivamente" → +Liderazgo de Equipo
  - B) "Integrar solo lo más seguro de su idea sin arriesgar lo principal" → +Negociación
  - C) "Confiar en él y darle protagonismo en la presentación" → +Liderazgo, +Resolución de Conflictos
- Reacciones NPC + botón "Terminar Misión"

**Resultado** (route `/mundo/2/resultado` o componente in-place):
- Animación tipo confeti (suave, no exagerado)
- Título "¡SALA DE CRISIS SUPERADA! 🏆"
- Mini-card actualizando el Canvas: "+3 nuevas habilidades desbloqueadas"
- 3 skill bars animadas llenándose: LIDERAZGO DE EQUIPO 75% / NEGOCIACIÓN 55% / RESOLUCIÓN DE CONFLICTOS 70%
- Guía IA bubble: "Tu Canvas ahora tiene 9 dimensiones. El Boss Final te espera."
- En store: `worldsProgress.mundo2Completed = true` y `worldsProgress.bossUnlocked = true`
- Botón "Volver al mapa" → `/mapa`

### Mock data adicional

```typescript
// Agregar al store
interface WorldsProgress {
  mundo1Completed: boolean;
  mundo2Unlocked: boolean;
  mundo2Completed: boolean;
  bossUnlocked: boolean;
  bossCompleted: boolean;          // NUEVO
}

// Extender canvasFoda con las 3 nuevas (vacías hasta completar Mundo 2)
const teamSkillsResult = [
  { skill: "LIDERAZGO DE EQUIPO", score: 75 },
  { skill: "NEGOCIACIÓN", score: 55 },
  { skill: "RESOLUCIÓN DE CONFLICTOS", score: 70 }
];

// Decisiones del Mundo 2 — todas hardcodeadas
const crisisScenarios = [
  {
    id: 1,
    setup: "Un cliente clave amenaza con cancelar el contrato. Sofía propone disculpas formales. Marco quiere ofrecer descuento inmediato. ¿Qué haces?",
    options: [
      { id: "A", text: "Escuchar al cliente primero antes de proponer solución", reactions: { sofia: "Buena escucha activa.", marco: "Ok, pero no demoremos.", rosa: "Coincido." } },
      { id: "B", text: "Combinar disculpa formal con propuesta concreta de mejora", reactions: { sofia: "Eso me gusta.", marco: "Está bien, pero rápido.", rosa: "Sólido." } },
      { id: "C", text: "Ofrecer el descuento inmediato para no perder al cliente", reactions: { sofia: "Mmm, demasiado rápido.", marco: "¡Exacto!", rosa: "Es arriesgado a largo plazo." } }
    ]
  },
  // ... 2 escenarios más con misma estructura
];
```

---

## 3. Nuevo: Mundo 3 — Boss Final: Portales Corporativos

### Propósito narrativo

Tras completar Mundo 1 (autoconocimiento) y Mundo 2 (equipos), el usuario "se gradúa" y se conecta con mentores corporativos reales que matchean su Canvas. Cierra el loop emocional del juego y prepara la conversión a primera práctica.

### Mecánica

**Tipo**: revelación cinematográfica + unlock secuencial. NO hay decisiones del usuario aquí — es la recompensa por completar los 2 Mundos previos.

**La pantalla P5 actual (teaser) se REUTILIZA como punto de entrada**. Lo que era "preview" pasa a ser el primer paso del Mundo 3 real.

### Estructura del flow (route `/mundo/3` o `/boss-final`)

Solo accesible si `worldsProgress.mundo2Completed === true`. Si entran antes, redirect a `/mapa` con toast "Completa Mundo 2 primero".

**Fase 1 — Convocatoria** (full screen, gradient cream → dark blue):
- Castle 🏰 + título "BOSS FINAL: PORTALES CORPORATIVOS" en Press Start 2P
- Guía IA bubble: "Has llegado al final, héroe. Tu Canvas ha despertado el interés de empresas reales. Veamos quién quiere conocerte."
- Botón "Abrir los Portales"

**Fase 2 — Match secuencial** (3 mentores se "abren" uno por uno):
- Background: 5 portales pixel-art en fila, con candados grises
- Texto encima: "Buscando match con tu Canvas..."
- Loader/spinner 2 segundos
- **Portal 1 se abre** (animación: candado se rompe + luz dorada): aparece Andrea Vásquez (BCP). Card aparece con su info + bubble "¡Match! Eres compatible con su perfil de mentora."
- Click "Continuar" → **Portal 2 se abre**: Carlos Mendoza (Interbank). Mismo patrón.
- Click "Continuar" → **Portal 3 se abre**: Lucía Ramos (Alicorp).
- Los portales 4 y 5 (BBVA, EY) permanecen cerrados con leyenda: "Próximos niveles te conectarán con más mentores"

**Fase 3 — Wall of Mentors** (route `/mentores` o componente final):
- Header: "TU RED DE MENTORES" pixel
- Grid de los 3 mentores desbloqueados con avatares grandes, nombre, cargo, empresa
- Cada card tiene botón "Agendar primera sesión" → toast "Próximamente: agendamiento en vivo"
- Los 2 mentores bloqueados aparecen abajo en gris con candado
- Guía IA bubble final: "Esta es tu red. Estos profesionales aceptaron conocerte gracias a tu Canvas. La próxima vez que postules a una práctica, ya no llegas vacío."
- Botón "Volver al mapa" → `/mapa`
- En store: `worldsProgress.bossCompleted = true`, `unlockedMentors = ["m1", "m2", "m3"]`

### Estado final del mapa de Mundos

Tras completar Boss Final, en `/mapa`:
- Mundo 1: ✅ verde
- Mundo 2: ✅ verde
- Boss Final: ✅ verde con corona o estrella encima
- Banner extra arriba o abajo: "¡Has completado KallpaQuest! Tu red de mentores te espera." → CTA "Ver mis mentores" → `/mentores`

---

## 4. Cambios en pantallas existentes

### P2 — Mapa de Mundos

Cuando `worldsProgress.mundo1Completed === true`:
- Portal de Mundo 2 cambia de gris a verde activo
- Tap ya NO muestra toast "Próximamente"; navega a `/mundo/2`

Cuando `worldsProgress.mundo2Completed === true`:
- Portal Boss Final cambia de gris a verde activo
- Tap ya NO va al teaser P5; navega directo a `/mundo/3`

Cuando `worldsProgress.bossCompleted === true`:
- Banner de cierre como se describe arriba

### P4 — Canvas de Héroe

Cuando el usuario revisita esta pantalla DESPUÉS de completar Mundo 2:
- El pie chart se redibuja con 9 secciones en vez de 6
- Las 3 nuevas skills aparecen con una etiqueta sutil "✨ Mundo 2"
- El botón inferior cambia a "[Avanzar al Boss Final 🔓]" si Mundo 2 está completado y Boss no

### P5 — Boss Final Preview (ahora REDIRECCIÓN o ARCHIVADA)

Esta pantalla pierde su rol si Mundo 2 está completado. Comportamiento:
- Si `worldsProgress.mundo2Completed === false`: sigue funcionando como teaser (mismo código actual)
- Si `worldsProgress.mundo2Completed === true`: redirigir a `/mundo/3`

### P6 — Vista Reclutador

Pequeño cambio: para Juan Quispe, el Edge Score sube de 1247 a un valor más alto tras completar Mundos 2 y 3. Hardcodea:
- Mundo 1 completado: 1247
- Mundo 2 completado: 1647
- Boss completado: 1947

Y las skills mostradas en el radar deben reflejar las 9 dimensiones si está post-Mundo 2.

---

## 5. Criterios actualizados de "MVP terminado"

- [x] Flow Mundo 1 completo (ya hecho)
- [x] Vista reclutador funcional (ya hecho)
- [ ] Mundo 2 navegable: intro → 3 escenarios → resultado → mapa actualizado
- [ ] Mundo 3 navegable: convocatoria → 3 portales abriendo secuencialmente → Wall of Mentors
- [ ] Canvas FODA se actualiza a 9 dimensiones tras completar Mundo 2
- [ ] Mapa de Mundos refleja correctamente los 3 estados (uncompleted / unlocked / completed)
- [ ] Edge Score del reclutador refleja progresión del usuario
- [ ] Reset demo button vuelve a estado inicial limpio

---

## 6. Scope LOCK (refuerzo)

A pesar de la expansión, lo siguiente **sigue fuera**:

- ❌ Squads / componentes sociales reales
- ❌ Chat con otros usuarios
- ❌ Backend o IA real (TODO sigue siendo Mago de Oz)
- ❌ Texto libre del usuario en Mundo 2 (solo multiple choice — esto es deliberado para el "happy path seguro")
- ❌ Más de 3 escenarios en Mundo 2
- ❌ Animaciones extras decorativas
- ❌ Más mentores que los 5 ya definidos
