import type { Project } from '../types'

/** Traducción del apartado «Cómo está hecho» de la demo de Charlador. Sin cifras. */
export const charlador = {
  id: 'charlador',
  name: 'Charlador',
  tagline: 'Un número de teléfono por negocio. El audio llega por Twilio, lo atiende un agente de voz y las herramientas escriben en el sistema de reservas.',
  what: 'Twilio envía el audio por WebSocket al servidor, que lo conecta con un agente de ElevenLabs. Las herramientas del agente llaman a FastAPI, y FastAPI consulta y escribe en las reservas.',
  summary: [
    ['Telefonía', 'Twilio · Media Streams'],
    ['Voz', 'ElevenLabs · Deepgram · Gemini'],
    ['Reservas', 'FastAPI · Supabase'],
    ['Verticales', 'restaurante · peluquería · clínica'],
  ],
  slab: {
    x: 4.6, y: 2.2, w: 9.2, d: 6.2, h: 0.5,
    label: 'SERVIDOR · DOCKER Y NGINX', tech: ['Docker', 'nginx', 'FastAPI'],
  },
  nodes: [
    {
      id: 'caller', x: 0, y: 3, h: 1.0, role: 'ext', name: 'Cliente', sub: 'llama al negocio', tech: [],
      desc: 'La llamada entra por el número del negocio. Ese número identifica la vertical y el local.',
    },
    {
      id: 'twilio', x: 3, y: 3, h: 1.0, role: 'ext', name: 'Twilio', sub: 'TwiML · Media Streams', tech: ['Twilio'],
      desc: 'Twilio entrega el audio por WebSocket, con un token HMAC por negocio.',
    },
    {
      id: 'ws', x: 6, y: 3, h: 1.0, role: 'app', name: 'Servidor', sub: 'WebSocket', tech: ['Python', 'FastAPI'],
      desc: 'Recibe el audio de Twilio y lo conecta con el agente de voz. El número identifica el negocio.',
      decision: {
        chose: 'Un agente por vertical',
        over: 'un prompt genérico',
        why: 'Restaurante, peluquería y clínica tienen prompt, herramientas y vocabulario propios. El negocio se identifica por el número al que llaman. Antes de cada versión, simulaciones comprueban que el prompt no se filtra y que las herramientas se llaman bien.',
      },
    },
    {
      id: 'voice', x: 9, y: 3, h: 1.2, role: 'ext', name: 'Voz', sub: 'ElevenLabs', tech: ['ElevenLabs', 'Deepgram', 'Gemini'],
      desc: 'ElevenLabs lleva la conversación. El reconocimiento en español es Deepgram y el modelo es Gemini. Cada vertical tiene su prompt, sus herramientas y su vocabulario.',
      decision: {
        chose: 'Hablar antes de cada herramienta',
        over: 'quedarse callado',
        why: 'Cada herramienta va precedida de una frase corta. Si la herramienta tarda, el agente dice una frase de relleno con su misma voz.',
      },
    },
    {
      id: 'api', x: 9, y: 6, h: 1.1, role: 'app', name: 'FastAPI', sub: 'reservas', tech: ['FastAPI', 'Python'],
      desc: 'Las herramientas del agente consultan y escriben aquí. Comprobar disponibilidad y reservar no responden al instante: por teléfono, una confirmación inmediata no suena creíble.',
      decision: {
        chose: 'Reserva idempotente y reconciliación',
        over: 'reintentar a ciegas',
        why: 'Cada reserva tiene una clave con el id de la llamada y un hash de los parámetros. Si reservar tarda, se comprueba si entró. Si falló, la herramienta lo dice claramente para que el modelo no confirme lo que no existe.',
      },
    },
    {
      id: 'data', x: 6, y: 6, h: 1.2, role: 'data', shape: 'cyl', name: 'Reservas', sub: 'Supabase / Postgres', tech: ['Supabase', 'PostgreSQL'],
      desc: 'Sistema de reservas. Mesa, cita o hueco, según la vertical del número al que llaman.',
    },
  ],
  edges: [
    ['caller', 'twilio', 'query'],
    ['twilio', 'ws', 'query'],
    ['ws', 'voice', 'query'],
    ['voice', 'api', 'query'],
    ['api', 'data', 'query'],
  ],
} satisfies Project
