// Fuente única de los proyectos del portfolio: la usan index.html y el marco de cada demo.
// Añadir un proyecto = añadir una entrada aquí y su carpeta con index.html.
window.PORTFOLIO_PROJECTS = [
  {
    slug: 'escaner',
    aiNotice: 'Simulación del producto: no hay ningún modelo de IA conectado, las respuestas están preparadas de antemano.',
    title: 'Escáner de facturas',
    product: 'Sygna',
    year: '2025–2026',
    pitch: 'Arrastras facturas y tickets; la IA los lee, valida la coherencia fiscal y deja la compra lista para crear.',
    tags: ['Document AI', 'Node.js', 'React', 'PostgreSQL'],
    accent: '#5F96F9',
  },
  {
    slug: 'sara',
    aiNotice: 'Simulación del producto: no hay ningún modelo de IA conectado, las respuestas están preparadas de antemano.',
    title: 'Sara · asistente IA',
    product: 'Sygna',
    year: '2025–2026',
    pitch: 'Agente que consulta los datos de la empresa y, cuando no basta, pasa la conversación a una persona de soporte.',
    tags: ['RAG', 'Qdrant', 'Tool calling', 'Socket.IO'],
    accent: '#7866F2',
  },
  {
    slug: 'charlador',
    aiNotice: 'Simulación del producto: no hay ningún modelo de IA conectado, las respuestas están preparadas de antemano. Las voces que oyes están generadas con IA (síntesis de voz de ElevenLabs); no son personas reales.',
    title: 'Charlador',
    product: 'Agente de voz',
    year: '2026',
    pitch: 'Coge el teléfono del restaurante, entiende español natural y hace, cambia o cancela reservas en tiempo real.',
    tags: ['ElevenLabs', 'Twilio', 'FastAPI', 'Gemini'],
    accent: '#3fb950',
  },
  {
    slug: 'agency-ads',
    aiNotice: 'Simulación del producto: no hay ningún modelo de IA conectado, las respuestas están preparadas de antemano.',
    title: 'Agency Ads',
    product: 'Orquestador de paid ads',
    year: '2026',
    pitch: 'Agentes que revisan cada cuenta de Google y Meta Ads y proponen cambios; una persona decide qué se ejecuta.',
    tags: ['Claude', 'Next.js', 'FastAPI', 'Supabase'],
    accent: '#3e79ea',
  },
];
