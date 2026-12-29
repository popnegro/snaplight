import type { AuditFinding, PendingValidationItem } from '../types';

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'nota-interna-faq',
    area: 'Contenido y confianza',
    severity: 'alta',
    issue: 'Nota interna visible al público en Preguntas Frecuentes',
    evidence:
      'En "¿Cuánto tarda en llegar el pedido?" aparece literalmente: "(⚠️ falta confirmar el tiempo estimado — completalo cuando definas el operador logístico)".',
    improvement:
      'Se eliminó toda nota interna de la interfaz pública del Rediseño y se documentó el dato en el listado de validación pendiente.',
  },
  {
    id: 'contraste-beneficios',
    area: 'Accesibilidad y UI',
    severity: 'alta',
    issue: 'Texto blanco ilegible sobre tarjetas celestes',
    evidence:
      'En la sección "¿Por qué Snaplight?" del sitio actual, el texto blanco sobre fondo celeste claro no alcanza el contraste mínimo WCAG AA.',
    improvement:
      'Nuevo sistema cromático azul marino profundo (#071A2F), blanco (#FFFFFF), azul eléctrico (#0057D9) y tipografía de alto contraste en todas las secciones.',
  },
  {
    id: 'urgencia-artificial',
    area: 'Conversión (CRO) y ética',
    severity: 'alta',
    issue: 'Contador promocional con urgencia artificial o estado roto',
    evidence:
      'Barra superior fija "La oferta termina en 6:2:16" (y reportes de visualización "--" con mensaje en inglés "Sale is end!"), generando desconfianza.',
    improvement:
      'Se eliminó el contador promocional y cualquier urgencia ficticia. La decisión de compra se apoya en producto, specs reales y claridad.',
  },
  {
    id: 'hero-sin-contexto',
    area: 'Branding y dirección de arte',
    severity: 'alta',
    issue: 'Hero con foto plana del kit sin mostrar la piscina iluminada',
    evidence:
      'La portada original exhibe componentes sueltos (incluido un tubo de pegamento naranja y manual en inglés) sobre fondo celeste plano.',
    improvement:
      'Nuevo hero fotográfico de alto impacto con una piscina residencial iluminada al anochecer, propuesta de valor clara y un único CTA principal.',
  },
  {
    id: 'navegacion-incompleta',
    area: 'Arquitectura de información',
    severity: 'alta',
    issue: 'Ausencia de menú principal y enlaces legales obligatorios',
    evidence:
      'El header original solo muestra logo, búsqueda y carrito; el footer solo enlaza a Política de privacidad (sin Términos, Envíos, Garantía ni Botón de arrepentimiento).',
    improvement:
      'Navegación completa de 3 zonas (Tienda, Cómo elegir, Testimonios, Ayuda, Auditoría) y footer con todas las plantillas legales requeridas en Argentina.',
  },
  {
    id: 'inconsistencias-social-proof',
    area: 'Credibilidad',
    severity: 'media',
    issue: 'Cifras y plazos contradictorios entre secciones',
    evidence:
      'Se mezcla "+1.000 Clientes Satisfechos" con "500+ Reviews"; la reseña de Julian G. menciona "Llegó en 4 días" mientras la FAQ no confirma plazos de envío.',
    improvement:
      'Se unificaron los mensajes evitando inventar cifras contradictorias y se marcó explícitamente la necesidad de validar reseñas y plazos.',
  },
  {
    id: 'ingles-y-ortografia',
    area: 'Localización y redacción',
    severity: 'media',
    issue: 'Textos en inglés mezclados y errores de tildación',
    evidence:
      'Textos como "Before", "After", "Reviews", "Previous/Next slide", "Default Title", "Envio Gratis a Todo el Pais", "Despues", "cenabamos".',
    improvement:
      'Localización íntegra a español argentino consistente (voseo), ortografía revisada y atributos de accesibilidad traducidos.',
  },
  {
    id: 'repeticion-marquesinas',
    area: 'Jerarquía visual',
    severity: 'media',
    issue: 'Marquesinas repetitivas, enlaces vacíos y carruseles duplicados',
    evidence:
      'La franja superior repite el mismo beneficio 10 veces con botones "Ver más" sin destino (href=""). Los carruseles muestran la misma tarjeta Snaplight Pool® 4 y 8 veces.',
    improvement:
      'Cada beneficio aparece una sola vez con jerarquía clara. El catálogo refleja honestamente el único producto existente sin clonar tarjetas.',
  },
  {
    id: 'medios-pago-inconsistentes',
    area: 'Checkout y confianza',
    severity: 'media',
    issue: 'Íconos de pago inconsistentes entre PDP y footer',
    evidence:
      'Footer muestra Amex/Diners/Mastercard/Visa; PDP muestra PayPal/Apple Pay/Shop Pay/Google Pay; la marquesina menciona cuotas con Mercado Pago.',
    improvement:
      'Se transparentó la información de medios de pago como "pendiente de validación" en lugar de prometer métodos no confirmados para Argentina.',
  },
  {
    id: 'errores-consola',
    area: 'Calidad técnica',
    severity: 'baja',
    issue: 'Advertencias de Swiper y errores de CSP en el sitio original',
    evidence:
      'La auditoría detectó 4 errores de consola y 5 advertencias de Swiper Loop Warning al abrir la portada original.',
    improvement:
      'Arquitectura React + TypeScript limpia, sin librerías pesadas de carrusel innecesarias ni errores de consola.',
  },
];

export const PENDING_VALIDATIONS: PendingValidationItem[] = [
  {
    id: 'val-contenido-caja',
    category: 'Producto',
    item: 'Contenido exacto del kit Snaplight Pool®',
    reason:
      'La URL original dice "kit-x2", mientras que el título visible es solo "Snaplight Pool®". Confirmar si incluye 2 luces, 2 bases, adhesivo, cable y control remoto.',
    priority: 'crítica',
  },
  {
    id: 'val-precio-cuotas',
    category: 'Comercial',
    item: 'Vigencia de precio ($114.000 ARS), cuotas y descuentos',
    reason:
      'No se confirmaron cuotas sin interés, recargos de financiación ni promociones por volumen.',
    priority: 'crítica',
  },
  {
    id: 'val-stock',
    category: 'Comercial',
    item: 'Stock real y tiempo de reposición',
    reason:
      'Shopify publica "available: true" sin cantidad disponible. Confirmar inventario real antes de campañas pagas.',
    priority: 'alta',
  },
  {
    id: 'val-logistica',
    category: 'Logística',
    item: 'Operador logístico, plazo de entrega y alcance de envío gratis',
    reason:
      'La FAQ original contiene una nota interna pendiente sobre el tiempo estimado de envío.',
    priority: 'crítica',
  },
  {
    id: 'val-medios-pago',
    category: 'Checkout',
    item: 'Medios de pago habilitados en Argentina',
    reason:
      'Validar si se opera con Mercado Pago, transferencia bancaria, tarjetas locales y si corresponden íconos de billeteras internacionales.',
    priority: 'alta',
  },
  {
    id: 'val-garantia',
    category: 'Postventa',
    item: 'Plazo y alcance de la garantía real',
    reason:
      'La tienda promete garantía en FAQ, pero falta publicar duración en meses, cobertura y proceso de reclamo.',
    priority: 'alta',
  },
  {
    id: 'val-contacto-fiscal',
    category: 'Legal y contacto',
    item: 'Razón social, CUIT, domicilio fiscal y horarios de atención',
    reason:
      'Se configuraron hola@snaplight.online y WhatsApp +54 9 2614 71-9870; falta publicar razón social, CUIT, domicilio fiscal y horarios oficiales.',
    priority: 'crítica',
  },
  {
    id: 'val-certificaciones',
    category: 'Técnico',
    item: 'Documentación de certificación IP68, CRI 95 y pruebas de batería/LED',
    reason:
      'Respaldar técnicamente los valores publicados con ficha del fabricante antes de emitir garantías formales.',
    priority: 'media',
  },
  {
    id: 'val-fotos-resenas',
    category: 'Contenido',
    item: 'Fotografías reales verificadas de clientes (antes/después)',
    reason:
      'Las imágenes mostradas en este prototipo son ilustrativas del efecto lumínico; reemplazar por material fotográfico propio verificado y confirmar autorización de uso de reseñas.',
    priority: 'media',
  },
  {
    id: 'val-politicas-ar',
    category: 'Legal',
    item: 'Revisión legal de Términos, Cambios/Devoluciones, Privacidad (Ley 25.326) y Botón de Arrepentimiento',
    reason:
      'Cumplimiento obligatorio de Defensa del Consumidor en la República Argentina.',
    priority: 'crítica',
  },
];
