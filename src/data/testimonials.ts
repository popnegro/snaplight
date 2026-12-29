import type { Testimonial } from '../types';
import { ASSETS } from './assets';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mariana-g',
    author: 'Mariana G.',
    badge: 'Compradora verificada (publicado en tienda)',
    headlineOriginal: 'Ahora todos preguntan de dónde las saqué.',
    quoteOriginal:
      'Todas las juntadas terminaban igual: cenábamos afuera y la pileta quedaba ahí, oscura, sin que nadie se metiera. La primera noche que probé las Snaplight, mi cuñada me preguntó de dónde las había sacado antes de que terminara de explicarle cómo funcionaban.',
    headlineClean: 'Ahora todos preguntan de dónde las saqué.',
    quoteClean:
      'Todas las juntadas terminaban igual: cenábamos afuera y la pileta quedaba ahí, oscura, sin que nadie se metiera. La primera noche que probé las Snaplight, mi cuñada me preguntó de dónde las había sacado antes de que terminara de explicarle cómo funcionaban.',
    poolType: 'Piscina residencial',
    beforeImage: ASSETS.poolBeforeUnlit,
    afterImage: ASSETS.poolAfterLit,
    hasIllustrativeImages: true,
    source: 'home-y-producto',
  },
  {
    id: 'diego-r',
    author: 'Diego R.',
    badge: 'Comprador verificado (publicado en tienda)',
    headlineOriginal: 'Pensé que iba a durar lo mismo que las solares. Me equivoqué.',
    quoteOriginal:
      'Ya había comprado luces solares de jardín para meter en la pileta y a las dos semanas ninguna prendía más. Con Snaplight llevo todo enero y febrero usándolas casi todas las noches y siguen como el primer día.',
    headlineClean: 'Pensé que iba a durar lo mismo que las solares. Me equivoqué.',
    quoteClean:
      'Ya había comprado luces solares de jardín para meter en la pileta y a las dos semanas ninguna prendía más. Con Snaplight llevo todo enero y febrero usándolas casi todas las noches y siguen como el primer día.',
    poolType: 'Uso intensivo de temporada',
    beforeImage: ASSETS.poolBeforeUnlit,
    afterImage: ASSETS.heroPoolNight,
    hasIllustrativeImages: true,
    source: 'home-y-producto',
  },
  {
    id: 'vanina-t',
    author: 'Vanina T.',
    badge: 'Compradora verificada (publicado en tienda)',
    headlineOriginal: 'No tengo pileta de country y también quedó espectacular.',
    quoteOriginal:
      "Tengo una pileta de lona, no de country, y tenía dudas de si esto era 'para piletas grandes' nada más. Se pegó perfecto en la pared reforzada y de noche queda igual de espectacular que en las fotos.",
    headlineClean: 'No tengo pileta de country y también quedó espectacular.',
    quoteClean:
      'Tengo una pileta de lona, no de country, y tenía dudas de si esto era para piletas grandes nada más. Se pegó perfecto en la pared reforzada y de noche queda igual de espectacular que en las fotos.',
    poolType: 'Pileta de lona reforzada',
    beforeImage: ASSETS.poolBeforeUnlit,
    afterImage: ASSETS.poolVinylLit,
    hasIllustrativeImages: true,
    source: 'home-y-producto',
  },
  {
    id: 'julian-g',
    author: 'Julian G.',
    badge: 'Reseña publicada en ficha de producto',
    headlineOriginal: 'Llegó en 4 días, bien embalado. Ni un rasguño.',
    quoteOriginal: 'Llegó en 4 días, bien embalado. Ni un rasguño.',
    headlineClean: 'Bien embalado y sin detalles.',
    quoteClean: 'Llegó en 4 días, bien embalado. Ni un rasguño.',
    hasIllustrativeImages: false,
    source: 'carrusel-producto',
  },
  {
    id: 'martin-p',
    author: 'Martin P.',
    badge: 'Reseña publicada en ficha de producto',
    headlineOriginal: 'Se ve mucho mejor en persona que en las fotos, y no es cara para lo que es.',
    quoteOriginal: 'Se ve mucho mejor en persona que en las fotos, y no es cara para lo que es.',
    headlineClean: 'Excelente terminación en persona.',
    quoteClean: 'Se ve mucho mejor en persona que en las fotos, y no es cara para lo que es.',
    hasIllustrativeImages: false,
    source: 'carrusel-producto',
  },
  {
    id: 'martina-s',
    author: 'Martina S.',
    badge: 'Reseña publicada en ficha de producto',
    headlineOriginal: 'Comprar fue simple, quedó todo claro desde el principio.',
    quoteOriginal: 'Comprar fue simple, quedó todo claro desde el principio.',
    headlineClean: 'Experiencia de compra clara.',
    quoteClean: 'Comprar fue simple, quedó todo claro desde el principio.',
    hasIllustrativeImages: false,
    source: 'carrusel-producto',
  },
];
