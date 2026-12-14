import type { Project } from '../types'

/** Traducción del apartado «Cómo está hecho» de la demo del escáner. Sin cifras. */
export const escaner = {
  id: 'escaner',
  name: 'Escáner',
  tagline: 'Facturas y tickets pasan de una respuesta OCR imperfecta a una compra que cuadra fiscalmente, sin bloquear al usuario mientras sube documentos.',
  what: 'Google Document AI hace el OCR. El sistema propio es lo que viene después: una cola, un worker y un pipeline de capas con DTOs tipados.',
  summary: [
    ['Pipeline', 'extracción → líneas → fiscal → borrador → validación'],
    ['Cola', 'PostgreSQL · worker'],
    ['OCR', 'Document AI · adaptador'],
    ['Cliente', 'React · vista previa'],
  ],
  slab: {
    x: 2.4, y: -0.6, w: 16.2, d: 11.2, h: 0.5,
    label: 'NODE.JS · POSTGRESQL', tech: ['Node.js', 'PostgreSQL'],
  },
  nodes: [
    {
      id: 'user', x: 0, y: 4, h: 1.0, role: 'ext', name: 'Usuario', sub: 'sube documentos', tech: [],
      desc: 'Sube archivos desde la interfaz. La subida no espera al OCR: solo deja el trabajo en cola.',
    },
    {
      id: 'ui', x: 4, y: 4, h: 1.0, role: 'app', name: 'Interfaz', sub: 'React', tech: ['React', 'TypeScript'],
      desc: 'React muestra el documento y el borrador. pdf.js pinta la vista previa en el navegador.',
    },
    {
      id: 'queue', x: 8, y: 4, h: 1.2, role: 'data', shape: 'cyl', name: 'Cola', sub: 'PostgreSQL', tech: ['PostgreSQL'],
      desc: 'Subir un ZIP o una carpeta solo encola. Un reinicio no pierde el trabajo.',
      decision: {
        chose: 'Cola persistente',
        over: 'procesar dentro de la petición',
        why: 'Un worker recoge documentos al arrancar y de forma periódica, y recupera los que se quedan colgados. La subida no espera al OCR.',
      },
    },
    {
      id: 'worker', x: 12, y: 4, h: 1.0, role: 'app', name: 'Worker', sub: 'en segundo plano', tech: ['Node.js'],
      desc: 'Toma documentos de la cola y los mete en el pipeline. Si el splitter falla, el PDF entero sigue hacia el extractor.',
    },
    {
      id: 'split', x: 12, y: 0, h: 0.9, role: 'ingest', name: 'Splitter', sub: 'PDF con varias', tech: ['Document AI'],
      desc: 'Un Custom Splitter de Document AI detecta dónde empieza cada factura y crea un documento hijo por segmento.',
      decision: {
        chose: 'Dividir el PDF',
        over: 'una compra por archivo',
        why: 'Si el splitter falla, el PDF entero va al extractor y el usuario ve un aviso en lugar de un error.',
      },
    },
    {
      id: 'ocr', x: 16, y: 0, h: 1.0, role: 'ext', name: 'Document AI', sub: 'OCR', tech: ['Document AI'],
      desc: 'Procesadores de factura de compra, factura de venta, ticket, nómina y splitter. Cambiar de proveedor solo toca el adaptador.',
      decision: {
        chose: 'Fixtures capturados',
        over: 'llamar a Google en los tests',
        why: 'Un script captura una vez la respuesta de Document AI para cada factura de prueba. Los tests la reproducen, sin coste por ejecución.',
      },
    },
    {
      id: 'lines', x: 16, y: 4, h: 0.9, role: 'ingest', name: 'Líneas', sub: 'agrupa el OCR', tech: ['Node.js'],
      desc: 'Después de la extracción, las líneas del OCR se agrupan en el espacio del documento.',
      decision: {
        chose: 'ETL por capas',
        over: 'mapear el OCR al formulario',
        why: 'Cada capa se prueba por separado y cambiar de proveedor OCR solo toca el adaptador.',
      },
    },
    {
      id: 'fiscal', x: 16, y: 8, h: 1.1, role: 'app', name: 'Fiscal', sub: 'cuadra impuestos', tech: ['Node.js'],
      desc: 'Funciones puras rellenan bases y cuotas que faltan, y detectan brutos confundidos con la base, redondeos y precios con IVA incluido.',
      decision: {
        chose: 'Bloquear la creación',
        over: 'contabilizar algo que no cuadra',
        why: 'Cada hallazgo tiene severidad: bloquea la creación, pide revisión o queda como información.',
      },
    },
    {
      id: 'draft', x: 12, y: 8, h: 0.9, role: 'app', name: 'Borrador', sub: 'formatea', tech: ['Node.js'],
      desc: 'Formatea el resultado de la reconciliación como borrador de compra listo para revisar.',
    },
    {
      id: 'valid', x: 8, y: 8, h: 0.9, role: 'app', name: 'Validación', sub: 'confianza', tech: ['Node.js'],
      desc: 'Cierra el pipeline con una validación y una puntuación de confianza antes de crear la compra.',
    },
  ],
  edges: [
    ['user', 'ui', 'query'],
    ['ui', 'queue', 'query'],
    ['queue', 'worker', 'query'],
    ['worker', 'split', 'ingest'],
    ['split', 'ocr', 'ingest'],
    ['worker', 'ocr', 'ingest', 'arc'],
    ['ocr', 'lines', 'ingest'],
    ['lines', 'fiscal', 'ingest'],
    ['fiscal', 'draft', 'ingest'],
    ['draft', 'valid', 'ingest'],
  ],
} satisfies Project
