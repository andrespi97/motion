import type { Project } from '../types'

/** Traducción del apartado «Cómo está hecho» de la demo de Agency Ads. Sin cifras. */
export const agency = {
  id: 'agency',
  name: 'Agency Ads',
  tagline: 'Una cola de propuestas de los agentes, con el porqué de cada una. Nada que mueva dinero se ejecuta sin una decisión humana.',
  what: 'No es un gestor de anuncios ni un dashboard de informes. Los agentes revisan Google y Meta Ads, escriben un Action Intent y una persona decide qué se ejecuta.',
  summary: [
    ['Cambio', 'Action Intent auditable'],
    ['Decisión', 'persona · no el modelo'],
    ['Ejecución', 'Google Ads y Meta'],
    ['Datos', 'Supabase · RLS'],
  ],
  slab: {
    x: 2.4, y: -0.8, w: 16.4, d: 11.4, h: 0.5,
    label: 'DOCKER COMPOSE · NGINX', tech: ['Docker', 'nginx', 'FastAPI'],
  },
  nodes: [
    {
      id: 'sched', x: 4, y: 0, h: 0.8, role: 'ops', name: 'Scheduler', sub: 'hora de Madrid', tech: ['APScheduler'],
      desc: 'Dispara las cadencias: diaria, semanal y mensual. Las propuestas excluyentes quedan enlazadas en la cola.',
      decision: {
        chose: 'Cadencias',
        over: 'revisar a demanda',
        why: 'Diario: instantánea de las cuentas y revisión táctica. Semanal: análisis de deriva y plan de estructura. Mensual: reset estratégico.',
      },
    },
    {
      id: 'dash', x: 0, y: 4, h: 1.0, role: 'app', name: 'Dashboard', sub: 'Next.js', tech: ['Next.js', 'React', 'TypeScript'],
      desc: 'Una sola cola de propuestas, con el porqué de cada una. Los tipos salen de la base y de los schemas de las tools.',
    },
    {
      id: 'agent', x: 4, y: 4, h: 1.2, role: 'app', name: 'Agentes', sub: 'Claude · skills', tech: ['Claude'],
      desc: 'Cada skill declara su modelo. Unas cubren dirección y onboarding, otras la revisión diaria y otras la marca. Bucle de tool-use propio, con streaming al chat.',
      decision: {
        chose: 'Un modelo por skill',
        over: 'un modelo para todo',
        why: 'La revisión diaria puede proponer cero cambios: proponer cero es válido, y no se inventan datos.',
      },
    },
    {
      id: 'intent', x: 8, y: 4, h: 1.1, role: 'app', name: 'Intent', sub: 'cambio auditable', tech: ['Python'],
      desc: 'El agente nunca llama a la API de Ads. Escribe un intent con el cambio y su justificación, y todo queda en el registro con el estado anterior y el posterior.',
      decision: {
        chose: 'Action Intent tipado',
        over: 'que el agente toque la cuenta',
        why: 'Máquina de estados: pendiente, aprobado, en ejecución, ejecutado o fallido, más bloqueado por dependencia para cadenas padre-hijo.',
      },
    },
    {
      id: 'queue', x: 12, y: 4, h: 1.2, role: 'data', shape: 'cyl', name: 'Cola', sub: 'pendiente', tech: ['Supabase'],
      desc: 'La cola se actualiza en tiempo real. El modo de cada tipo de acción lo decide el worker, nunca el modelo.',
    },
    {
      id: 'person', x: 16, y: 4, h: 1.0, role: 'ext', name: 'Persona', sub: 'aprueba o rechaza', tech: [],
      desc: 'Nada que mueva dinero se ejecuta sin una decisión humana. Subir de escalón de autonomía también lo activa una persona.',
      decision: {
        chose: 'Autonomía graduada',
        over: 'todo o nada',
        why: 'Cada par tipo y plataforma tiene modo manual, automático con veto o automático. Lo que mueve presupuesto entre plataformas, o la estrategia mensual, se queda en manual.',
      },
    },
    {
      id: 'exec', x: 16, y: 8, h: 1.0, role: 'app', name: 'Executor', sub: 'Google y Meta', tech: ['Python'],
      desc: 'Empuja lo aprobado a Google Ads o a Meta. Un intent que falla no tumba al resto, y hay escalado por email.',
      decision: {
        chose: 'Fallos aislados',
        over: 'un lote que cae entero',
        why: 'Las prioridades tienen plazo. En modo con veto, lo que vence puede promoverse a ejecución automática.',
      },
    },
    {
      id: 'api', x: 4, y: 8, h: 1.0, role: 'app', name: 'API', sub: 'FastAPI', tech: ['FastAPI', 'Python'],
      desc: 'Workers de Python que corren las skills y el executor. El scheduler los dispara en hora de Madrid.',
    },
    {
      id: 'db', x: 8, y: 8, h: 1.3, role: 'data', shape: 'cyl', name: 'Supabase', sub: 'RLS', tech: ['Supabase', 'PostgreSQL'],
      desc: 'RLS aísla cada cliente por rol. Las credenciales de Ads van cifradas con Fernet.',
      decision: {
        chose: 'Fronteras forzadas',
        over: 'convenciones',
        why: 'Los tipos de TypeScript se generan desde la base y desde los schemas de las tools de Python. Un test impide importar entre features del dashboard.',
      },
    },
  ],
  edges: [
    ['sched', 'agent', 'ingest'],
    ['dash', 'agent', 'query'],
    ['agent', 'intent', 'query'],
    ['intent', 'queue', 'query'],
    ['queue', 'person', 'query'],
    ['person', 'exec', 'query'],
    ['api', 'agent', 'query'],
    ['intent', 'db', 'query'],
    ['queue', 'db', 'query', 'arc'],
  ],
} satisfies Project
