# KallpaQuest — MVP Spec v1.1

> Red gamificada de scouting, desarrollo y visibilidad de talento juvenil para Perú.
> MVP demo para Hackathon BCP 2026. Decisiones validadas por 6 papers Scopus + mockups testeados en entrevistas.

**Changelog v1.1**: Visual y flujo de pantallas alineados a mockups validados con usuarios (pixel-art retro, progresión por Mundos, AI Guide chat). Decisiones empíricas (sec. 1–3) sin cambios. Squad y marketplace de misiones diferidos a v2 por no estar testeados.

---

## 1. Posicionamiento

| Campo | Valor |
|---|---|
| Nombre interno (Perú) | **KallpaQuest** (kallpa = fuerza/energía en quechua) |
| Nombre internacional | Competitive Edge |
| Tagline | "Construye tu ventaja competitiva con impacto real" |
| Target primario | Jóvenes 18–25, NSE B y C, regiones del Perú, alfabetización digital variable |
| Target secundario (B2B) | Empresas con programas de talento joven (banca, consumo, tech, consultoría) |
| Problema núcleo | Inadecuación ocupacional juvenil + invisibilidad del talento sin CV formal |

---

## 2. Decisiones de diseño respaldadas por evidencia

| Decisión | Justificación empírica | Paper |
|---|---|---|
| Mecánicas de **logro/progresión** (puntos, niveles, badges, Mundos) como núcleo | β=0.459 en engagement — la mecánica más impactante | Buil et al. 2025a |
| **Feedback continuo** del Guía IA + barras de progreso + animaciones | β=0.291 — factor #1 para flow state | Buil et al. 2025b |
| **NO invertir** en narrativa compleja / lore extenso | Inmersión narrativa NO mostró efecto significativo en engagement | Buil et al. 2025a |
| UX **extremadamente intuitiva**, no estilo arcade, mobile-touch, sin combos | Gaming experience explica 11% de varianza — sesgo a evitar | Naryniecki 2026 |
| **Canvas de Héroe (FODA)** — radar/pie de skills medibles | Serious games reducen desalineación rol-perfil de 3.6 a 2.2 (~39%) | Fantozzi & Schiraldi 2025 |
| Logo BCP **siempre visible** en top bar | "Efecto Vampiro": engagement con el juego puede borrar marca empleadora | Buil et al. 2025a |
| Vista Reclutador con **look profesional**, no pixel-art | Adopción depende de utilidad percibida (67.7% varianza en intención de uso) | Baena-Luna et al. 2025 |
| Validación tipo **Mago de Oz** (AI Guide con respuestas hardcodeadas) en MVP | Prototipado rápido y barato antes de escalar IA | Magdalenić & Luić 2025 |
| Mecánicas **sociales** (cooperación, squads) — **diferidas a v2** | β=0.303 en engagement; válida pero sin testear en mockups → riesgo de scope | Buil et al. 2025a |

---

## 3. Métricas para el pitch (claims defendibles con citas)

- **–39% mismatch rol-perfil** (Fantozzi 2025)
- **+75% pool de candidatos** (Abuladze 2023)
- **–65 a –70% time-to-screening** (Abuladze 2023)
- **+45% diversidad** en pool de candidatos (Abuladze 2023)

---

## 4. Stack técnico

```
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui (button, card, input, badge, progress, sheet, dialog)
- Framer Motion (animaciones clave)
- Zustand con `persist` middleware (estado global + localStorage)
- Recharts (PieChart en P4, RadarChart en P6)
- Lucide React (UI icons)
- "Press Start 2P" via Google Fonts (headers pixel)
- DiceBear pixel-art (avatares procedurales)
- Deploy: Vercel
- PWA básico (manifest.json + viewport meta)
```

---

## 5. Estructura de datos mock (TypeScript)

```typescript
interface User {
  id: string;
  username: string;          // formato @nombre_region
  name: string;
  age: number;
  region: string;            // 24 regiones del Perú
  studyOrTrade: string;
  interests: string[];
  worldsProgress: {
    mundo1Completed: boolean;
    mundo2Unlocked: boolean;
    mundo2Completed: boolean;
    bossUnlocked: boolean;
  };
  canvasFoda: { skill: string; score: number }[];
  chatHistory: { id: number; type: 'ai' | 'user'; text: string }[];
  unlockedMentors: string[];
}

interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarSeed: string;        // seed para DiceBear pixel-art
  bio: string;
}
```

### Mock data sugerida

**Usuario demo**: `@Juan_Piura` — Juan Quispe, 21 años, Piura, Ingeniería Industrial. Al iniciar: Mundo 1 desbloqueado, los demás bloqueados.

**Las 6 skills del Canvas FODA** (validadas en mockup):
RESILIENCIA, COMUNICACIÓN, TOMA DE DECISIONES, CREATIVIDAD, GESTIÓN DEL TIEMPO, AUTORREGULACIÓN.

**Resultado FODA hardcodeado tras Mundo 1** (literal del mockup):
80 / 60 / 40 / 60 / 20 / 80 (mismo orden que arriba).

**Mentores teaser** (todos visibles bloqueados en P5):
1. Andrea Vásquez — Recruiter, BCP
2. Carlos Mendoza — Innovation Lead, Interbank
3. Lucía Ramos — Sustainability Manager, Alicorp
4. Diego Flores — People Analytics, BBVA
5. Patricia Quispe — Talent Acquisition, EY

**Preguntas hardcodeadas del AI Guide (Mundo 1)** — secuencia Mago de Oz:
1. "¿Ante un problema difícil, qué rol asumes tú?"
2. "Cuéntame de una vez que lideraste algo sin que te lo pidieran."
3. "¿Qué causa o problema social te importa de verdad?"
4. "Cuéntame de una vez que aprendiste algo difícil sin que te lo enseñaran."
5. "¿Qué tipo de impacto quieres dejar en tu comunidad?"

Tras la 5ta respuesta, AI Guide responde: *"¡Ya tengo lo que necesito! Estoy procesando tu Canvas de Héroe..."* → navega a P4.

---

## 6. Pantallas del MVP (5 core + 1 vista B2B)

**Estilo visual global**: pixel-art retro RPG (8/16-bit). Top bar azul (#1E3A8A) con logo "KALLPAQUEST" + badge `>BCP>`. Bottom nav azul con 3 items. Fondo cream (#FCE99A). Validado en mockups testeados.

### Componente recurrente: Guía IA

Robot pixel-art presente en P2, P3 y P4. Chat bubbles en blanco con borde oscuro pixel-style. Funciones:
- Saluda en P2 ("¡HOLA HÉROE! Soy tu Guía IA...")
- Hace las 5 preguntas en P3
- Da feedback del Canvas en P4 + anuncia desbloqueos
Tono: ALL CAPS para énfasis, emojis funcionales (🏆 🚀 ⚔️ 🛡️ 🔒).

---

### P1 — Onboarding "Carta de Héroe"

**4 sub-pasos lineales**:
- **1.1 Bienvenida**: logo "KALLPAQUEST" en pixel font + tagline + botón "Comenzar mi Quest" estilo pixel (amarillo con borde oscuro grueso)
- **1.2 Intereses**: "¿Cuál es tu Edge?" + 8 chips pixel-style multi-seleccionables (mín 2, máx 4): liderazgo, sostenibilidad, tech, innovación social, creatividad, comunicación, oficios técnicos, emprendimiento
- **1.3 Datos**: input nombre, edad, dropdown 24 regiones, input estudios/oficio. El username se genera automáticamente: `@{Nombre}_{Region}` (ej: `@Juan_Piura`)
- **1.4 "TU CARTA DE HÉROE"**: card pixel-style con avatar pixel generado (DiceBear seed = username), formato `USUARIO: @username | REGIÓN: X`, intereses como badges. Botón "Iniciar mi Quest" → guarda en Zustand+localStorage → va a P2

---

### P2 — Mapa de Mundos (home principal)

**Referencia: image 2 de los mockups.**

- **Top bar fija azul**: logo "KALLPAQUEST" izquierda + badge `>BCP>` derecha
- **Sub-header cream**: `USUARIO: @username | REGIÓN: X`
- **Mapa horizontal de 3 Mundos**:
  - **MUNDO 1: EL ESPEJO** (Autoconocimiento) — portal pixel verde + héroe pixel. Checkmark verde ✅ si ya completó P3-P4
  - Línea pixel conectora
  - **MUNDO 2: SALA DE CRISIS** (Equipos) — portal con candado pixel gris. Cambia a verde al completar Mundo 1, pero al hacer tap muestra toast "Próximamente en v2"
  - Línea conectora
  - **BOSS FINAL: PORTALES CORPORATIVOS** — castillo pixel con candado. Siempre bloqueado en MVP. Tap → va a P5 (teaser de mentores)
- **Sección chat Guía IA**: avatar pixel robot + bubble blanca "¡HOLA HÉROE! Soy tu Guía IA. Vamos a mapear tu poder real. Primero, ¿ante un problema difícil, qué rol asumes tú?"
- **Input chat**: textbox cream + mic icon + botón verde "Enviar Respuesta 🚀"
- **Bottom nav fija azul**: Inventario | Perfil | Ayuda (solo visual, no funcionales)

**Comportamiento**:
- Tap en Mundo 1 → va a P3
- Respuesta en el chat directamente → también va a P3 con esa respuesta ya como primera respuesta del historial
- Botón discreto "Soy reclutador" arriba a la derecha → va a P6

---

### P3 — Mundo 1: El Espejo (AI Guide chat)

**Propósito**: 5 preguntas hardcodeadas que "construyen" el Canvas FODA.

- Top bar + sub-header iguales que P2
- **Indicador de progreso**: "Pregunta 2 de 5" + barra pixel-style
- **Chat scrollable**: historial Q&A. Bubble Guía IA a la izq, bubble usuario a la der
- **Pregunta actual**: bubble grande de Guía IA destacada
- **Input**: textbox + botón "Enviar Respuesta 🚀"

**Flow**:
1. Usuario responde a la pregunta visible (mín 10 chars para habilitar botón)
2. Su respuesta se renderiza en chat
3. Guía IA acknowledges con frase corta aleatoria: "¡Interesante!", "Muy bien, héroe", "Estoy tomando nota..."
4. Aparece siguiente pregunta
5. Tras la 5ta respuesta: Guía IA dice "¡Ya tengo lo que necesito! Procesando tu Canvas..." con loader de 1.5s → navega a P4

Feedback continuo crítico aquí (paper Buil 2025b): progress bar avanza, chat hace scroll suave, bubble entra con animación.

---

### P4 — Canvas de Héroe (FODA)

**Referencia: image 1 de los mockups.**

- Top bar + sub-header iguales
- **Título grande**: "TU CANVAS DE HÉROE (FODA)" en pixel font
- **Pie chart central** (Recharts PieChart): 6 secciones coloridas
- **Labels laterales** con barras horizontales pixel-style:
  - RESILIENCIA [████████░░] 80%
  - COMUNICACIÓN [██████░░░░] 60%
  - TOMA DE DECISIONES [████░░░░░░] 40%
  - CREATIVIDAD [██████░░░░] 60%
  - GESTIÓN DEL TIEMPO [██░░░░░░░░] 20%
  - AUTORREGULACIÓN [████████░░] 80%
- **Panel Guía IA derecha (mobile: abajo)** con 2 bubbles entrando con stagger:
  - Bubble 1: "¡IMPRESIONANTE, @username! Tu Canvas de Héroe revela tus superpoderes ocultos. Eres fuerte en RESILIENCIA y AUTORREGULACIÓN. Tu área de mayor crecimiento es GESTIÓN DEL TIEMPO."
  - Bubble 2: "Módulo de Autorregulación: Completado 🏆. ¡Mundo 2 Desbloqueado! Prepárate para la Sala de Crisis..."
- **Sprite pixel** abajo: héroe + portal verde con checkmark
- **Botón** "[Avanzar al Módulo 2 🔒]" → tap muestra modal "Próximamente, pero mira lo que te espera al completar todo →" + CTA "Conocer el Boss Final" → va a P5
- Bottom nav: igual

**Animaciones**: pie chart draw-in (Recharts default). Barras de skills se llenan secuencialmente (50ms entre cada una). Chat bubbles con stagger 0.3s.

---

### P5 — Boss Final Preview (Mentor Teaser) ⭐

**LA PANTALLA DEL VIDEO. Polish prioritario.**

Posicionada como "preview de lo que te espera al completar los 3 Mundos" — convierte la pantalla en moneda emocional sin requerir que el flow completo esté hecho.

- **Fondo**: gradiente del cream del juego a azul oscuro (transición visual hacia el "endgame")
- **Sprite castillo pixel arriba** con título "BOSS FINAL: PORTALES CORPORATIVOS"
- **Mensaje**: "Cuando completes los 3 Mundos, desbloquearás mentores reales de:"
- **Grid logos**: BCP, Interbank, Alicorp, BBVA, EY
- **Hero card central — Andrea Vásquez como teaser**:
  - Avatar pixel-art DiceBear grande con glow dorado pulsante (Framer Motion: `animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}` infinite)
  - "Andrea Vásquez | Recruiter | BCP"
  - Bio corta: "10 años seleccionando talento joven en banca"
  - Partículas doradas flotando alrededor (canvas-confetti o tsparticles)
- **CTAs**: "Continuar mi Quest" (vuelve a P2) + "Ver todos los mentores" (toast "Próximamente")
- Bottom nav: igual

**Secuencia (useEffect con setTimeout chain)**:
1. Castillo + título aparecen (0ms)
2. Mensaje + logos empresas (500ms)
3. Mentor card aparece con glow (1000ms)
4. Partículas inician (1500ms)
5. CTAs aparecen (2000ms)

---

### P6 — Vista Reclutador "Brújula de Alineación"

**No estaba en mockups testeados pero necesaria para el pitch B2B.**
**Visualmente distinta: dashboard SaaS profesional, NO pixel-art** (paper Baena-Luna: utilidad percibida).

- Header: "Panel Reclutador" + badge BCP
- Tabs: Candidatos (activo) | Pipeline | Analítica
- Mobile: drawer de filtros. Desktop: sidebar izquierda (región, skills, score mínimo)
- **Lista de 5 candidatos**: avatar pixel pequeño + nombre + edad + región + Edge Score + top 3 skills + "Fit" % para rol (ej "92% fit para Practicante de Innovación"). Juan Quispe debe ser uno de ellos
- **Click en candidato** → Sheet/drawer con:
  - Avatar pixel grande + nombre + región
  - **Brújula de Alineación**: Recharts RadarChart con las 6 skills del Canvas
  - 4 mini-cards: Valor Social / Económico / Ambiental / Público (números mock)
  - "Mundos completados": Mundo 1 ✓ (resto bloqueados)
  - Botón "Invitar a entrevista" (toast "Invitación enviada")

**Acceso**: botón "Soy reclutador" en esquina superior derecha de P2.

---

## 7. Paleta y tono visual

**Mood**: pixel-art retro RPG (8/16-bit), vibe "aventura juvenil". **Validado en mockups — no modificar dirección general.**

```
Background main : #FCE99A  (cream amarillo — pared de post-its)
Background card : #FFFFFF  (blanco para chat bubbles)
UI bar          : #1E3A8A  (azul profundo — top y bottom nav)
UI accent       : #FCD34D  (amarillo dorado — CTAs y detalles)
Success         : #10B981  (verde — completados, portal Mundo 1)
Locked          : #6B7280  (gris — candados, mundos bloqueados)
Danger          : #DC2626  (rojo — alertas)
Text on light   : #0F172A
Text on dark    : #FAFAFA
Border          : #0F172A  (siempre borde oscuro pixel-style, border-2)
```

**Tipografía**:
- Headers, brand, labels de juego: **"Press Start 2P"** (Google Fonts) — pixel font auténtico, usar con moderación (tamaños pequeños son ilegibles)
- Body, chat bubbles, inputs: **Inter** o system sans-serif (legible, NO pixel)

**Sprites y avatares**:
- UI icons: Lucide React (lock, arrow, send, mic)
- Avatares de usuario: **DiceBear** estilo `pixel-art` (`https://api.dicebear.com/7.x/pixel-art/svg?seed={username}`)
- Sprites de juego (héroe, portal, castillo, robot Guía IA): generar 1 vez con IA image gen o usar pack free de itch.io (kenney.nl tiene packs CC0). Si urge, usar emojis grandes como fallback: 🛡️ portal verde, 🏰 castillo, 🤖 Guía IA.

**Tono de copy**:
- Guía IA: ALL CAPS para énfasis, frase normal después
- Tutoreo de "héroe en quest"
- Emojis funcionales: 🏆 🚀 ⚔️ 🛡️ 🔒
- ✅ "TU CANVAS DE HÉROE"
- ✅ "¡MUNDO 2 DESBLOQUEADO!"
- ❌ "¡Hola amiguito!" (infantil)

---

## 8. Animaciones críticas (orden de prioridad)

1. **Mentor teaser P5 (Boss Final preview)** — la del video. Glow pulsante + partículas doradas + stagger reveal
2. **Pie chart P4 (Canvas FODA)** — draw-in con Recharts + barras de skills se llenan en secuencia
3. **Chat bubbles** (P2, P3, P4) — entrada con stagger 0.3s, scroll automático suave
4. **Progress bar P3** — avance suave entre las 5 preguntas
5. **Portal Mundo 2** — al desbloquear desde P4, animación de candado rompiéndose

---

## 9. Lo que NO se debe construir (scope lock)

- ❌ Autenticación real
- ❌ Backend / API real
- ❌ IA real (todo Mago de Oz — preguntas y respuestas hardcodeadas)
- ❌ Pagos
- ❌ Notificaciones push
- ❌ Chat en vivo entre usuarios
- ❌ Upload real de archivos
- ❌ Lore extenso o cinemáticas narrativas
- ❌ Multi-idioma
- ❌ **Squad / componentes sociales** (no testeados en mockups → v2)
- ❌ **Marketplace de misiones paralelas** (reemplazado por progresión lineal de Mundos)
- ❌ Mundos 2 y 3 funcionales (solo el unlock visual + teaser de P5)
- ❌ Sprites pixel custom muy elaborados (DiceBear + emojis grandes como fallback)

---

## 10. Criterios de "MVP terminado"

- [ ] 5 pantallas core navegables en mobile (375px mínimo) + vista reclutador P6
- [ ] Flow completo: P1 onboarding → P2 mapa → P3 chat Mundo 1 (5 preguntas) → P4 Canvas FODA → P5 teaser mentor → vuelta a P2 con Mundo 2 desbloqueado
- [ ] AI Guide responde con frases acknowledgement entre preguntas
- [ ] Canvas FODA muestra pie chart + 6 barras de skills
- [ ] localStorage persiste el estado entre refreshes
- [ ] Vista reclutador accesible desde botón "Soy reclutador" en P2
- [ ] Deploy en Vercel con URL pública
- [ ] Estilo pixel-art consistente: Press Start 2P en headers, Inter en chat, paleta cream + azul + amarillo
- [ ] BCP visible en todas las pantallas del juego (top bar)
- [ ] Screen recording de respaldo del flow completo grabado