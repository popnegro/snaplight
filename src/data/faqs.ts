import type { FAQItem } from '../types';

export const FAQS: FAQItem[] = [
  {
    id: 'diferencia-genericas',
    question: '¿Cuál es la diferencia con las luces genéricas de Mercado Libre?',
    answerOriginal:
      'Las genéricas suelen venir de un vendedor sin marca ni garantía clara. Snaplight es una marca con nombre, respaldo y calidad de color (CRI 95) para que el efecto se vea como en las fotos.',
    answerClean:
      'Las luces genéricas suelen comercializarse sin marca ni respaldo claro. Snaplight prioriza fidelidad de color (CRI 95), carcasa ABS + PC y atención en español para lograr una iluminación pareja bajo el agua.',
    category: 'producto',
    source: 'inicio',
  },
  {
    id: 'duracion-led',
    question: '¿Cuánto dura la luz antes de tener que cambiarla?',
    answerOriginal:
      'El LED tiene una vida útil de 30.000 horas — hablamos de un uso prolongado, no de una sola temporada.',
    answerClean:
      'El chip LED publicado tiene una vida útil de 30.000 horas, pensada para un uso prolongado durante varias temporadas.',
    category: 'producto',
    source: 'inicio',
  },
  {
    id: 'plazo-envio',
    question: '¿Cuánto tarda en llegar el pedido?',
    answerOriginal:
      'Hacemos envíos a todo el país. (⚠️ falta confirmar el tiempo estimado — completalo cuando definas el operador logístico)',
    answerClean:
      'Realizamos envíos a todo el país. El plazo estimado y el operador logístico exacto se informan al confirmar tu código postal y serán actualizados en esta guía antes del lanzamiento comercial.',
    category: 'envio',
    source: 'inicio',
    hasPendingInternalNote: true,
    pendingNoteSummary:
      'En el sitio original quedó publicada una nota interna pidiendo completar el plazo de envío al definir el operador logístico.',
  },
  {
    id: 'porque-precio',
    question: '¿Por qué cuesta esto y no cualquier luz LED suelta?',
    answerOriginal:
      'Porque no es solo la luz: es una marca con garantía real, soporte en español, y un sistema (Snap-Glow) pensado específicamente para esto — no un producto genérico reetiquetado.',
    answerClean:
      'Integra el sistema desmontable Snap-Glow, sellado sumergible IP68, batería recargable de 1500 mAh, control remoto RGB y soporte local en español, evitando perforaciones o instalaciones eléctricas complejas.',
    category: 'compra',
    source: 'inicio',
  },
  {
    id: 'material-resistencia',
    question: '¿De qué está hecha? ¿Se rompe fácil?',
    answerOriginal:
      'Carcasa de ABS + PC, el mismo tipo de plástico resistente que se usa en productos que reciben golpes y sol todo el año.',
    answerClean:
      'Su carcasa está fabricada en ABS + PC, un polímero resistente pensado para soportar exposición al sol, agua y uso cotidiano en exteriores.',
    category: 'producto',
    source: 'inicio',
  },
  {
    id: 'efecto-dia-noche',
    question: '¿Se ve la luz de día, o solo tiene efecto de noche?',
    answerOriginal:
      'El verdadero efecto es de noche o al atardecer, de día se nota mucho menos.',
    answerClean:
      'El mayor impacto visual se logra al atardecer y durante la noche. Con luz solar directa, el efecto luminoso es mucho menos perceptible.',
    category: 'producto',
    source: 'inicio',
  },
  {
    id: 'cloro-ip68',
    question: '¿Esto aguanta el agua de la pileta con cloro?',
    answerOriginal:
      'Sí. Tiene certificación IP68, el nivel más alto de resistencia al agua que existe — está pensada para vivir sumergida, no para "salpicaduras".',
    answerClean:
      'Sí. Cuenta con especificación de inmersión IP68, diseñada para trabajar sumergida en el agua de la piscina y no únicamente frente a salpicaduras.',
    category: 'producto',
    source: 'producto',
  },
  {
    id: 'instalacion-electricista',
    question: '¿Necesito instalar algo o llamar a un electricista?',
    answerOriginal:
      'No. Nada de obra ni instalación eléctrica: la luz se engancha a una base plástica que pegás sin taladrar. La sacás cuando quieras cargarla y listo.',
    answerClean:
      'No requiere obra ni electricista. La luminaria se acopla a una base que se fija con adhesivo sin taladrar, y se retira fácilmente cuando necesitás recargar la batería.',
    category: 'instalacion',
    source: 'producto',
  },
  {
    id: 'compatibilidad-piletas',
    question: '¿Sirve para cualquier pileta, o solo para piletas grandes?',
    answerOriginal:
      'Funciona en cualquier pileta con una superficie lisa donde pegar la base — de material, fibra o lona reforzada. No hace falta que sea una pileta de country.',
    answerClean:
      'Funciona en piscinas que cuenten con una superficie lisa para fijar la base adhesiva: material, fibra o lona reforzada.',
    category: 'instalacion',
    source: 'producto',
  },
];
