// Datos de empresa y rutas. Todo lo que aparece aquí está verificado en
// stretch.pt, en el catálogo de Stretch o confirmado por Xana (ver documento
// maestro). No añadir datos sin confirmar.

export type Lang = 'es' | 'en';

// Teléfono comercial único (confirmado por Xana el 8 dic 2026): se usa para
// llamadas y WhatsApp en todas las páginas y en los dos idiomas.
const PHONE_E164 = '+34697774602';

export const company = {
  name: 'Stretch Organic Structures',
  shortName: 'Stretch',
  phone: '+34 697 774 602',
  phoneE164: PHONE_E164,
  phoneHref: `tel:${PHONE_E164}`,
  // Teléfono de Portugal (pedido por Xana el 10 dic 2026). Solo en el pie y en Contacto, debajo del de España.
  phone2: '+351 917 224 866',
  phone2Href: 'tel:+351917224866',
  whatsappBase: `https://wa.me/${PHONE_E164.replace('+', '')}`,
  // Email confirmado. Cambiar a info@stretchiberia.es si se crea ese buzón.
  email: 'stretchiberiaes@gmail.com',
  // Datos legales (tarjeta de empresa del IRN, enviada por Xana el 8 dic 2026).
  legalName: 'STRETCH - UNIPESSOAL LDA',
  nipc: '518328180',
  address: {
    street: 'Rua D. Dinis, Lote 442',
    postalCode: '2865-636',
    locality: 'Fernão Ferro',
    municipality: 'Seixal',
    country: 'Πορτογαλία',
  },
  factory: 'Μπράγκα, Πορτογαλία',
  office: 'Σεϊσάλ, Πορτογαλία',
  sameAs: [
    'https://www.facebook.com/stretch.iberia',
    'https://www.youtube.com/@stretch.portugal',
    'https://www.stretch.pt/',
  ],
};

// Mapa de páginas. La web griega tiene un solo idioma; las claves es/en
// apuntan a la misma ruta para no cambiar las plantillas.
export const routes = {
  home: { es: '/', en: '/' },
  bamboo: { es: '/modular-bamboo-systems/', en: '/modular-bamboo-systems/' },
  decoration: { es: '/decoration/', en: '/decoration/' },
  tents: { es: '/stretch-tents/', en: '/stretch-tents/' },
  lycra: { es: '/decoration/tensioned-fabric/', en: '/decoration/tensioned-fabric/' },
  decor: { es: '/decoration/lighting/', en: '/decoration/lighting/' },
  sale: { es: '/stretch-tents-for-sale/', en: '/stretch-tents-for-sale/' },
  hire: { es: '/stretch-tent-hire/', en: '/stretch-tent-hire/' },
  projects: { es: '/projects/', en: '/projects/' },
  about: { es: '/about/', en: '/about/' },
  faq: { es: '/faq/', en: '/faq/' },
  quote: { es: '/quote/', en: '/quote/' },
  contact: { es: '/contact/', en: '/contact/' },
  legal: { es: '/legal-notice/', en: '/legal-notice/' },
  privacy: { es: '/privacy/', en: '/privacy/' },
  cookies: { es: '/cookies/', en: '/cookies/' },
} as const;

export type RouteKey = keyof typeof routes;
export type ProductKey = 'bamboo' | 'tents' | 'lycra' | 'decor';
// Orden de importancia comercial (Stretch, 10 dic 2026: las tiendas beduinas primero).
export const productKeys: ProductKey[] = ['tents', 'bamboo', 'lycra', 'decor'];

export const ui = {
  en: {
    products: 'Προϊόντα',
    decorationLabel: 'Διακόσμηση',
    decorationNav: [
      ['decoration', 'Όλη η διακόσμηση'],
      ['lycra', 'Διακόσμηση με τεντωμένο ύφασμα'],
      ['decor', 'Φωτιστικά'],
    ] as [RouteKey, string][],
    topNav: [
      ['tents', 'Σκηνές τύπου Bedouin'],
      ['bamboo', 'Αρθρωτές κατασκευές από μπαμπού'],
    ] as [RouteKey, string][],
    productNav: [
      ['tents', 'Ελαστικές σκηνές τύπου Bedouin'],
      ['bamboo', 'Αρθρωτές κατασκευές από μπαμπού'],
      ['lycra', 'Διακόσμηση με τεντωμένο ύφασμα'],
      ['decor', 'Φωτιστικά'],
    ] as [RouteKey, string][],
    nav: [
      ['projects', 'Έργα'],
      ['about', 'Σχετικά με εμάς'],
      ['contact', 'Επικοινωνία'],
    ] as [RouteKey, string][],
    moreNav: [
      ['sale', 'Κατασκευή και πώληση'],
      ['hire', 'Ενοικίαση'],
      ['faq', 'Συχνές ερωτήσεις'],
    ] as [RouteKey, string][],
    more: 'Περισσότερα',
    cta: 'Ζητήστε προσφορά!',
    ctaShort: 'Προσφορά',
    call: 'Κλήση',
    phones: 'Τηλέφωνα',
    spain: 'Ισπανία',
    portugal: 'Πορτογαλία',
    menu: 'Μενού',
    other: 'ES',
    otherLabel: 'Español',
    whatsapp: 'Επικοινωνήστε μέσω WhatsApp',
    whatsappShort: 'WhatsApp',
    whatsappHello: 'Γεια σας, σας γράφω από την ιστοσελίδα της Stretch.',
    whatsappAbout: 'Με ενδιαφέρει:',
    footerLine: 'Βεδουίνικες σκηνές Stretch, αρθρωτά συστήματα μπαμπού, διακόσμηση με τεντωμένο ύφασμα και φωτιστικά. Δικός μας σχεδιασμός, κατασκευή και τοποθέτηση.',
    factory: 'Εργοστάσιο',
    office: 'Γραφείο',
    contact: 'Επικοινωνία',
    company: 'Εταιρεία',
    legal: 'Νομικά',
    companyLinks: [
      ['about', 'Σχετικά με εμάς'],
      ['projects', 'Έργα'],
      ['faq', 'Συχνές ερωτήσεις'],
      ['contact', 'Επικοινωνία'],
    ] as [RouteKey, string][],
    legalLinks: [
      ['legal', 'Νομικές πληροφορίες'],
      ['privacy', 'Απόρρητο'],
      ['cookies', 'Cookies'],
    ] as [RouteKey, string][],
    pt: 'Versão em português (stretch.pt)',
    preview: 'Ιδιωτική προεπισκόπηση. Δεν έχει δημοσιευτεί.',
    photoPending: 'Εκκρεμεί φωτογραφία',
    skip: 'Μετάβαση στο περιεχόμενο',
    home: 'Αρχική',
  },
};
// Las plantillas usan ui[lang]; 'es' no existe en la web griega.
(ui as any).es = ui.en;

export const url = (key: RouteKey, lang: Lang) => routes[key][lang];

// Enlace del formulario con el producto y la modalidad ya elegidos.
export const quoteUrl = (lang: Lang, product?: string, mode?: string) => {
  const q = new URLSearchParams();
  if (product) q.set('producto', product);
  if (mode) q.set('modo', mode);
  const s = q.toString();
  return routes.quote[lang] + (s ? `?${s}` : '');
};

// Enlace de WhatsApp con un mensaje inicial adaptado a la página.
export const waLink = (lang: Lang, topic?: string) => {
  const t = ui[lang];
  const text = topic ? `${t.whatsappHello} ${t.whatsappAbout} ${topic}.` : t.whatsappHello;
  return `${company.whatsappBase}?text=${encodeURIComponent(text)}`;
};
