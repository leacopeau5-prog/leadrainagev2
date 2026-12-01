/**
 * Configuration globale du site — métadonnées, contact, liens externes.
 * Source unique pour SEO, schema.org, header, footer.
 */

export const site = {
  name: 'Léa Drainage',
  tagline: 'Drainage lymphatique à Reims',
  url: 'https://lea-drainage.fr',
  locale: 'fr-FR',
  city: 'Reims',
  region: 'Grand Est',
  country: 'FR',

  contact: {
    phone: '+33695226715',
    phoneDisplay: '06 95 22 67 15',
    whatsapp: 'https://wa.me/33695226715',
    email: 'leacopeau5@gmail.com',
    address: {
      street: '3B Allée Ambroise Croizat',
      district: 'Le Petit Bétheny',
      postalCode: '51450',
      city: 'Bétheny',
      country: 'France',
      // Coordonnées GPS vérifiées via Nominatim (rue) — Allée Ambroise Croizat, Bétheny
      latitude: 49.2848092,
      longitude: 4.0544962,
    },
    hours: {
      monday: 'Fermé',
      tuesday: '18h – 20h',
      wednesday: '18h – 20h',
      thursday: '18h – 20h',
      friday: '18h – 20h',
      saturday: '10h – 18h',
      sunday: '10h – 18h',
    },
  },

  // Réservation — Cal.com EU instance (RGPD-friendly, données en Europe)
  booking: {
    provider: 'cal.com' as const,
    url: 'https://cal.com/lea-copeau-yzqyoj',
    embedUrl: 'https://cal.com/lea-copeau-yzqyoj',
  },

  // Carte cadeau — lien de paiement Stripe (Payment Link)
  giftCard: {
    provider: 'stripe' as const,
    url: 'https://buy.stripe.com/eVq5kF1tmfCK7cN7Qp7AI00',
  },

  // Réseaux sociaux — ajouter au fur et à mesure
  social: {
    instagram: 'https://www.instagram.com/leacopeau/',
    facebook: 'https://www.facebook.com/profile.php?id=61593810459408',
  },

  legal: {
    siret: '94197779500017',
    siretFormatted: '941 977 795 00017',
    rcs: '',
    hostName: 'Vercel Inc.',
    hostAddress: '340 S Lemon Ave #4133, Walnut, CA 91789, USA',
  },

  // SEO / Analytics
  seo: {
    /** Code de vérification Google Search Console (HTML tag). */
    googleSiteVerification: 'Z5BXOEruFsMJGGuV1YceQkwJk9YACzh_aE4AklJMpKw',
    /** Vercel Analytics activé (true = injecte le script sur toutes les pages). */
    vercelAnalytics: true,
  },
} as const;

export type Site = typeof site;
