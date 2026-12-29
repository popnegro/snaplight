import type { LegalDocument } from '../types';
import { STORE_INFO } from './products';

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'privacidad',
    title: 'Política de privacidad',
    shortLabel: 'Privacidad',
    status: 'publicada-referencia',
    lastUpdated: '15 de diciembre de 2026 (según sitio de referencia)',
    summary:
      'Base estructurada a partir de la política de privacidad publicada actualmente en snaplight.online. Requiere revisión legal local (Ley 25.326 de Protección de Datos Personales en Argentina).',
    sections: [
      {
        heading: 'Responsable y alcance',
        paragraphs: [
          'Snaplight administra esta tienda y sus servicios asociados sobre plataforma Shopify. Esta política resume cómo se recopila, utiliza y protege la información personal vinculada a visitas, consultas y compras.',
        ],
      },
      {
        heading: 'Categorías de datos tratados',
        paragraphs: [
          'Datos de contacto (nombre, domicilio de envío/facturación, teléfono y correo electrónico), información de transacciones y pedidos, comunicaciones con atención al cliente y datos técnicos de navegación.',
          'Los datos financieros de pago se procesan a través de las pasarelas correspondientes cuando la tienda opere comercialmente. En este prototipo no se procesan pagos ni se almacenan tarjetas.',
        ],
      },
      {
        heading: 'Derechos y canal de contacto',
        paragraphs: [
          `Para consultas sobre privacidad o ejercicio de derechos de acceso, rectificación o eliminación de datos, el correo publicado actualmente en el sitio de referencia es ${STORE_INFO.contactEmail}.`,
          'Pendiente de validación: razón social, CUIT, domicilio legal fiscal en Argentina y adecuación final al texto de la Ley 25.326.',
        ],
        pending: true,
      },
    ],
  },
  {
    slug: 'terminos',
    title: 'Términos y condiciones',
    shortLabel: 'Términos y condiciones',
    status: 'pendiente-documentacion',
    summary:
      'Plantilla visual preparada para la documentación legal definitiva de la tienda. No constituye un documento contractual aprobado.',
    sections: [
      {
        heading: 'Identificación del proveedor',
        paragraphs: [
          'Pendiente de carga: razón social o titular legal, CUIT, domicilio comercial y jurisdicción aplicable conforme a la normativa de Defensa del Consumidor de la República Argentina.',
        ],
        pending: true,
      },
      {
        heading: 'Precios, disponibilidad y facturación',
        paragraphs: [
          'Pendiente de validación: condiciones de vigencia de precios en ARS, stock máximo por compra, tipo de facturación emitida (Factura A / B / C) y alcances de promociones.',
        ],
        pending: true,
      },
      {
        heading: 'Uso del sitio y propiedad intelectual',
        paragraphs: [
          'Los textos, diseños y marcas exhibidos corresponden a Snaplight. Esta plantilla deberá ser revisada por asesoría legal antes de su publicación definitiva.',
        ],
        pending: true,
      },
    ],
  },
  {
    slug: 'cambios-devoluciones',
    title: 'Política de cambios y devoluciones',
    shortLabel: 'Cambios y devoluciones',
    status: 'pendiente-documentacion',
    summary:
      'Estructura informativa pendiente de aprobación comercial y legal. Definir plazos, condiciones del embalaje y costos de logística inversa.',
    sections: [
      {
        heading: 'Derecho de revocación (10 días corridos en Argentina)',
        paragraphs: [
          'De acuerdo con la normativa argentina de compras a distancia (Ley 24.240), el consumidor cuenta con un plazo para revocar la aceptación dentro de los 10 días corridos desde la recepción del producto. El procedimiento operativo final debe validarse con asesoría legal.',
        ],
        pending: true,
      },
      {
        heading: 'Condiciones para cambios y reintegros',
        paragraphs: [
          'Pendiente de definición: requisitos de estado del producto y accesorios, canal de solicitud, plazos de verificación técnica y medio/plazo de reintegro.',
        ],
        pending: true,
      },
    ],
  },
  {
    slug: 'envios',
    title: 'Información de envíos',
    shortLabel: 'Envíos',
    status: 'pendiente-documentacion',
    summary:
      'Actualmente el sitio de referencia comunica "Envío Gratis a Todo el País" pero mantiene una nota interna pendiente sobre tiempos de entrega.',
    sections: [
      {
        heading: 'Cobertura publicada',
        paragraphs: [
          'El sitio de referencia indica cobertura de envíos a todo el país. Sin embargo, debe confirmarse si existen exclusiones geográficas, retiros en punto o costos diferenciales por zona.',
        ],
        pending: true,
      },
      {
        heading: 'Operador logístico y tiempos estimados',
        paragraphs: [
          'Pendiente de confirmación: correo o transportista oficial, plazo de despacho desde la acreditación del pago, rango de días hábiles por región (AMBA, interior, Patagonia) y modalidad de seguimiento.',
        ],
        pending: true,
      },
    ],
  },
  {
    slug: 'garantia',
    title: 'Garantía del producto',
    shortLabel: 'Garantía',
    status: 'pendiente-documentacion',
    summary:
      'La tienda menciona respaldo y garantía en preguntas frecuentes, pero no publica plazo, alcance ni procedimiento formal de reclamo.',
    sections: [
      {
        heading: 'Cobertura y vigencia',
        paragraphs: [
          'Pendiente de documentación: duración de la garantía legal/comercial (en meses), defectos cubiertos (sellado, batería, LED, control remoto) y exclusiones por uso indebido o adhesivos consumibles.',
        ],
        pending: true,
      },
      {
        heading: 'Procedimiento de soporte',
        paragraphs: [
          'Pendiente de definición: documentación requerida (comprobante, número de pedido, foto/video), plazos de diagnóstico y política de reparación o reemplazo.',
        ],
        pending: true,
      },
    ],
  },
  {
    slug: 'arrepentimiento',
    title: 'Botón de arrepentimiento',
    shortLabel: 'Botón de arrepentimiento',
    status: 'pendiente-documentacion',
    summary:
      'Acceso obligatorio para tiendas de e-commerce en Argentina. En este prototipo funciona como formulario de demostración y no envía solicitudes reales.',
    sections: [
      {
        heading: '¿Para qué sirve este canal?',
        paragraphs: [
          'Permite solicitar la revocación de una compra realizada de forma online dentro del plazo legal aplicable en Argentina, obteniendo un código de seguimiento de la gestión.',
        ],
      },
      {
        heading: 'Validación técnica pendiente',
        paragraphs: [
          'En producción, este formulario debe conectarse al sistema real de atención al cliente para emitir un número de trámite dentro de las 24 horas y procesar la baja sin exigir registro previo.',
        ],
        pending: true,
      },
    ],
  },
];
