export const languages = ['es', 'en'] as const;
export type Locale = (typeof languages)[number];
export type TranslationKey =
  | 'brand.name'
  | 'brand.positioning'
  | 'navigation.home'
  | 'navigation.services'
  | 'navigation.projects'
  | 'navigation.about'
  | 'navigation.blog'
  | 'navigation.contact'
  | 'actions.bookConsultation'
  | 'actions.contactUs'
  | 'actions.switchLanguage'
  | 'accessibility.languageNavigation'
  | 'general.language'
  | 'general.comingSoon'
  | 'footer.rights'
  | 'contact.whatsapp'
  | 'contact.email'
  | 'metadata.homeTitle'
  | 'metadata.homeDescription'
  | 'home.eyebrow'
  | 'home.headline'
  | 'home.intro';
export type Dictionary = Record<TranslationKey, string>;
