export const PERU_REGIONS = [
  "Amazonas","Áncash","Apurímac","Arequipa","Ayacucho","Cajamarca","Callao","Cusco",
  "Huancavelica","Huánuco","Ica","Junín","La Libertad","Lambayeque","Lima","Loreto",
  "Madre de Dios","Moquegua","Pasco","Piura","Puno","San Martín","Tacna","Tumbes","Ucayali",
];

export const INTERESTS = [
  "liderazgo","sostenibilidad","tech","innovación social",
  "creatividad","comunicación","oficios técnicos","emprendimiento",
];

export const guideQuestions = [
  "¿Ante un problema difícil, qué rol asumes tú?",
  "Cuéntame de una vez que lideraste algo sin que te lo pidieran.",
  "¿Qué causa o problema social te importa de verdad?",
  "Cuéntame de una vez que aprendiste algo difícil sin que te lo enseñaran.",
  "¿Qué tipo de impacto quieres dejar en tu comunidad?",
];

export const guideAcknowledgments = [
  "¡Interesante! Estoy tomando nota...",
  "Muy bien, héroe. Sigamos.",
  "Eso revela mucho sobre ti.",
  "Anotado. Próxima pregunta:",
  "Buena reflexión.",
];

export const mentors = [
  { id: "m1", name: "Andrea Vásquez", role: "Recruiter", company: "BCP", avatarSeed: "andrea", bio: "10 años seleccionando talento joven en banca." },
  { id: "m2", name: "Carlos Mendoza", role: "Innovation Lead", company: "Interbank", avatarSeed: "carlos", bio: "Lidera el laboratorio de innovación." },
  { id: "m3", name: "Lucía Ramos", role: "Sustainability Manager", company: "Alicorp", avatarSeed: "lucia", bio: "Programas de impacto ESG." },
  { id: "m4", name: "Diego Flores", role: "People Analytics", company: "BBVA", avatarSeed: "diego", bio: "Data aplicada a talento." },
  { id: "m5", name: "Patricia Quispe", role: "Talent Acquisition", company: "EY", avatarSeed: "patricia", bio: "Consultoría y desarrollo profesional." },
];

export const candidates = [
  { username: "@Juan_Piura", name: "Juan Quispe", age: 21, region: "Piura", edgeScore: 1247, topSkills: ["Resiliencia","Autorregulación","Innovación"], fitPercent: 92, fitRole: "Practicante de Innovación",
    canvas: [{skill:"RESILIENCIA",score:80},{skill:"COMUNICACIÓN",score:60},{skill:"TOMA DE DECISIONES",score:40},{skill:"CREATIVIDAD",score:60},{skill:"GESTIÓN DEL TIEMPO",score:20},{skill:"AUTORREGULACIÓN",score:80}] },
  { username: "@Maria_Cusco", name: "María Huamán", age: 22, region: "Cusco", edgeScore: 1456, topSkills: ["Comunicación","Liderazgo","Creatividad"], fitPercent: 88, fitRole: "Practicante de Marketing",
    canvas: [{skill:"RESILIENCIA",score:60},{skill:"COMUNICACIÓN",score:90},{skill:"TOMA DE DECISIONES",score:70},{skill:"CREATIVIDAD",score:80},{skill:"GESTIÓN DEL TIEMPO",score:60},{skill:"AUTORREGULACIÓN",score:70}] },
  { username: "@Diego_Lima", name: "Diego Soto", age: 23, region: "Lima", edgeScore: 1689, topSkills: ["Análisis","Toma de Decisiones","Tech"], fitPercent: 95, fitRole: "Analista de Datos",
    canvas: [{skill:"RESILIENCIA",score:70},{skill:"COMUNICACIÓN",score:60},{skill:"TOMA DE DECISIONES",score:95},{skill:"CREATIVIDAD",score:50},{skill:"GESTIÓN DEL TIEMPO",score:85},{skill:"AUTORREGULACIÓN",score:90}] },
  { username: "@Ana_Trujillo", name: "Ana Vega", age: 20, region: "La Libertad", edgeScore: 1102, topSkills: ["Creatividad","Comunicación","Innovación"], fitPercent: 81, fitRole: "Practicante Comercial",
    canvas: [{skill:"RESILIENCIA",score:50},{skill:"COMUNICACIÓN",score:80},{skill:"TOMA DE DECISIONES",score:50},{skill:"CREATIVIDAD",score:95},{skill:"GESTIÓN DEL TIEMPO",score:40},{skill:"AUTORREGULACIÓN",score:60}] },
  { username: "@Luis_Arequipa", name: "Luis Mamani", age: 24, region: "Arequipa", edgeScore: 1378, topSkills: ["Liderazgo","Gestión del Tiempo","Análisis"], fitPercent: 87, fitRole: "Trainee Operaciones",
    canvas: [{skill:"RESILIENCIA",score:75},{skill:"COMUNICACIÓN",score:65},{skill:"TOMA DE DECISIONES",score:80},{skill:"CREATIVIDAD",score:55},{skill:"GESTIÓN DEL TIEMPO",score:90},{skill:"AUTORREGULACIÓN",score:75}] },
];

export const defaultCanvas = [
  { skill: "RESILIENCIA", score: 80 },
  { skill: "COMUNICACIÓN", score: 60 },
  { skill: "TOMA DE DECISIONES", score: 40 },
  { skill: "CREATIVIDAD", score: 60 },
  { skill: "GESTIÓN DEL TIEMPO", score: 20 },
  { skill: "AUTORREGULACIÓN", score: 80 },
];

export const crisisScenarios = [
  {
    id: 1,
    setup: "Un cliente clave amenaza con cancelar el contrato. Sofía propone disculpas formales. Marco quiere ofrecer descuento inmediato. ¿Qué haces?",
    options: [
      { id: "A", text: "Escuchar al cliente primero antes de proponer solución", reactions: { sofía: "Buena escucha activa.", marco: "Ok, pero no demoremos.", rosa: "Coincido." } },
      { id: "B", text: "Combinar disculpa formal con propuesta concreta de mejora", reactions: { sofía: "Eso me gusta.", marco: "Está bien, pero rápido.", rosa: "Sólido." } },
      { id: "C", text: "Ofrecer el descuento inmediato para no perder al cliente", reactions: { sofía: "Mmm, demasiado rápido.", marco: "¡Exacto!", rosa: "Es arriesgado a largo plazo." } }
    ]
  },
  {
    id: 2,
    setup: "Sofía y Marco discuten frente al equipo. La tensión paraliza el trabajo. Rosa te mira esperando que actúes.",
    options: [
      { id: "A", text: "Pedir hablar a solas con cada uno antes de continuar", reactions: { sofía: "Gracias por el espacio.", marco: "Bueno, hablemos.", rosa: "Sabia decisión." } },
      { id: "B", text: "Proponer al equipo que cada uno defienda su postura por 2 minutos", reactions: { sofía: "Me parece justo.", marco: "¡Acepto el reto!", rosa: "Estructura necesaria." } },
      { id: "C", text: "Tomar tú la decisión y avanzar para no perder tiempo", reactions: { sofía: "Pero no me escuchaste...", marco: "¡Oye!", rosa: "Eficiente, pero dejó heridas." } }
    ]
  },
  {
    id: 3,
    setup: "Solo queda una hora antes de presentar al directorio. Marco trae una idea creativa de último minuto que podría brillar o destruirlo todo.",
    options: [
      { id: "A", text: "Validar la idea rápido con el equipo y decidir colectivamente", reactions: { sofía: "Riesgoso, pero democrático.", marco: "¡Confíen en mí!", rosa: "El equipo manda." } },
      { id: "B", text: "Integrar solo lo más seguro de su idea sin arriesgar lo principal", reactions: { sofía: "Muy prudente.", marco: "Es mejor que nada.", rosa: "Equilibrio perfecto." } },
      { id: "C", text: "Confiar en él y darle protagonismo en la presentación", reactions: { sofía: "¡Estás loco!", marco: "¡No te fallaré!", rosa: "Valiente apuesta." } }
    ]
  }
];

export const PIE_COLORS = ["#DC2626","#F97316","#FCD34D","#10B981","#1E3A8A","#7C3AED"];