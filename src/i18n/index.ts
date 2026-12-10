import { dictionaries } from './dictionaries';
import {
  equivalentPath,
  hasLocalizedRoute,
  localeFromPath,
  localizedPath,
  localizedRoutes,
} from './routes';
import type { Locale, TranslationKey } from './types';
export * from './routes';
export * from './types';
export { localizedRoutes };
export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
export function translate(locale: Locale, key: TranslationKey) {
  return getDictionary(locale)[key];
}
export function getLocalizedPath(pathname: string, locale: Locale) {
  return equivalentPath(pathname, locale);
}
export { hasLocalizedRoute, localeFromPath, localizedPath };
