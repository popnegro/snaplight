import type { Product } from '../types';
import { ASSETS } from './assets';

export const STORE_INFO = {
  brandName: 'Snaplight',
  tagline: 'Iluminación inteligente para transformar tu piscina.',
  market: 'Argentina',
  currency: 'ARS',
  contactEmail: 'hola@snaplight.online',
  whatsapp: '+54 9 2614 71-9870',
  publishedRating: 4.8,
  originalSiteUrl: 'https://snaplight.online/',
  originalProductUrl:
    'https://snaplight.online/products/snaplight-pool%C2%AE-kit-x2-luz-led-recargable-ip68-con-control-remoto-para-piscina',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'snaplight-pool',
    slug: 'snaplight-pool',
    name: 'Snaplight Pool®',
    category: 'Iluminación sumergible',
    priceArs: 114000,
    rating: 4.8,
    available: true,
    availabilityLabel: 'Publicado como disponible en el sitio de referencia',
    skuNote: 'Variante única publicada ("Default Title" en Shopify)',
    pendingValidationNote:
      'La URL original incluye "kit-x2", mientras que el título público muestra solo "Snaplight Pool®". Confirmar oficialmente qué incluye cada caja (cantidad exacta de unidades, bases y cable).',
    shortDescription:
      'Sistema LED recargable y sumergible IP68 con control remoto RGB y fijación sin obra ni electricista.',
    longDescription:
      'Snaplight Pool® combina un sistema de enganche rápido sin herramientas ("Snap") con sellado sumergible IP68 y chip LED de alta fidelidad de color CRI 95 ("Glow"). Se fija mediante base y adhesivo sobre superficies lisas —piscinas de material, fibra o lona reforzada— sin perforar la estructura ni tender cables eléctricos.',
    highlights: [
      'Instalación sin obra, taladros ni electricista',
      'Sumergible IP68, resistente al agua y al cloro',
      'Batería recargable de 1500 mAh (2 h de carga, hasta 8 h de luz)',
      'Control remoto RGB con selección de color e intensidad',
      'Carcasa de ABS + PC de alta resistencia exterior',
      'Fidelidad cromática CRI 95 y vida útil LED de 30.000 horas',
    ],
    poolCompatibility: ['Material', 'Fibra de vidrio', 'Lona reforzada'],
    specs: [
      { label: 'Protección contra agua', value: 'IP68', detail: 'Sumergible continuo' },
      { label: 'Batería integrada', value: '1500 mAh', detail: 'Recargable, sin pilas' },
      { label: 'Tiempo de carga', value: '2 horas', detail: 'Según información publicada' },
      { label: 'Autonomía estimada', value: 'Hasta 8 horas', detail: 'Uso continuo publicado' },
      { label: 'Control inalámbrico', value: 'Control remoto RGB', detail: 'Color e intensidad desde afuera' },
      { label: 'Sistema de fijación', value: 'Base + adhesivo', detail: 'Enganche desmontable Snap-Glow' },
      { label: 'Material de carcasa', value: 'ABS + PC', detail: 'Apto exterior y sol' },
      { label: 'Índice cromático', value: 'CRI 95', detail: 'Colores intensos y fieles' },
      { label: 'Vida útil LED', value: '30.000 horas', detail: 'Según fabricante / sitio' },
    ],
    images: [
      {
        src: ASSETS.productKit,
        alt: 'Vista de estudio de Snaplight Pool con luces LED sumergibles, soportes, cable de carga y control remoto RGB',
        caption: 'Componentes representativos del kit (contenido exacto sujeto a confirmación)',
      },
      {
        src: ASSETS.productGlow,
        alt: 'Detalle sumergido de luz LED IP68 encendida bajo el agua con reflejos azul cian',
        caption: 'Sellado sumergible IP68 en contacto directo con agua de piscina',
      },
      {
        src: ASSETS.heroPoolNight,
        alt: 'Piscina residencial iluminada de noche con tono azul eléctrico',
        caption: 'Imagen ilustrativa del efecto nocturno en piscina de material',
      },
      {
        src: ASSETS.poolVinylLit,
        alt: 'Piscina de lona reforzada iluminada desde el interior al anochecer',
        caption: 'Imagen ilustrativa del efecto en piscina de lona reforzada',
      },
      {
        src: ASSETS.poolAfterLit,
        alt: 'Piscina y patio residencial ambientados con iluminación LED subacuática',
        caption: 'Imagen ilustrativa para reuniones nocturnas al aire libre',
      },
    ],
    installationSteps: [
      {
        step: '01',
        title: 'Cargá la batería antes del primer uso',
        description:
          'Completá la carga de la batería recargable de 1500 mAh en aproximadamente 2 horas fuera del agua.',
      },
      {
        step: '02',
        title: 'Fijá la base en una superficie lisa',
        description:
          'Colocá la base con adhesivo sobre una pared lisa de material, fibra o lona reforzada. No se perfora ni requiere electricista.',
      },
      {
        step: '03',
        title: 'Enganchá la luminaria y controlá el color',
        description:
          'Acoplá la luz al soporte Snap-Glow y elegí el color o intensidad desde afuera de la piscina con el control remoto RGB.',
      },
      {
        step: '04',
        title: 'Desmontá fácil cuando necesites recargar',
        description:
          'Retirá la luminaria del soporte sin herramientas para recargarla o llevarla si te mudás.',
      },
    ],
  },
];
