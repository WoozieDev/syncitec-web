export const site = {
  name: 'Syncitec',
  domain: 'https://syncitec.com',
  email: 'contacto@syncitec.com',
  whatsapp: '+51 907 328 383',
  whatsappUrl: 'https://wa.me/51907328383',
  consultationMinutes: 30,
  bookingUrl: '',
  social: { linkedin: '', instagram: '', facebook: '' },
} as const;

export const consultationUrl = site.bookingUrl || site.whatsappUrl;
