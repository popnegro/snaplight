export type ViewMode = 'redesign' | 'original';

export type LegalSlug =
  | 'privacidad'
  | 'terminos'
  | 'cambios-devoluciones'
  | 'envios'
  | 'garantia'
  | 'arrepentimiento';

export interface ProductSpec {
  label: string;
  value: string;
  detail?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  priceArs: number;
  rating: number;
  available: boolean;
  availabilityLabel: string;
  skuNote: string;
  pendingValidationNote?: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  poolCompatibility: string[];
  specs: ProductSpec[];
  images: ProductImage[];
  installationSteps: {
    step: string;
    title: string;
    description: string;
  }[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  author: string;
  badge: string;
  headlineOriginal: string;
  quoteOriginal: string;
  headlineClean: string;
  quoteClean: string;
  poolType?: string;
  beforeImage?: string;
  afterImage?: string;
  hasIllustrativeImages: boolean;
  source: 'home-y-producto' | 'carrusel-producto';
}

export interface FAQItem {
  id: string;
  question: string;
  answerOriginal: string;
  answerClean: string;
  category: 'producto' | 'instalacion' | 'compra' | 'envio';
  source: 'inicio' | 'producto';
  hasPendingInternalNote?: boolean;
  pendingNoteSummary?: string;
}

export interface LegalDocument {
  slug: LegalSlug;
  title: string;
  shortLabel: string;
  status: 'publicada-referencia' | 'pendiente-documentacion';
  lastUpdated?: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    pending?: boolean;
  }[];
}

export interface AuditFinding {
  id: string;
  area: string;
  severity: 'alta' | 'media' | 'baja';
  issue: string;
  evidence: string;
  improvement: string;
}

export interface PendingValidationItem {
  id: string;
  category: string;
  item: string;
  reason: string;
  priority: 'crítica' | 'alta' | 'media';
}
