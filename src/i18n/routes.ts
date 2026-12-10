import type { Locale } from './types';
export const localizedRoutes = {
  home: { es: '/', en: '/en/' },
  services: { es: '/servicios/', en: '/en/services/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  blog: { es: '/blog/', en: '/en/blog/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  webDevelopment: {
    es: '/servicios/desarrollo-web/',
    en: '/en/services/web-development/',
  },
  customSoftware: {
    es: '/servicios/software-a-medida/',
    en: '/en/services/custom-software/',
  },
  systemsIntegration: {
    es: '/servicios/integraciones/',
    en: '/en/services/systems-integration/',
  },
  digitalInfrastructure: {
    es: '/servicios/infraestructura/',
    en: '/en/services/digital-infrastructure/',
  },
} as const;
export type RouteKey = keyof typeof localizedRoutes;
export function localizedPath(route: RouteKey, locale: Locale) {
  return localizedRoutes[route][locale];
}
export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}
export function equivalentPath(pathname: string, locale: Locale) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const match = Object.values(localizedRoutes).find((paths) =>
    Object.values(paths).includes(normalized as never),
  );
  return match?.[locale] ?? localizedPath('home', locale);
}

export function hasLocalizedRoute(pathname: string) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return Object.values(localizedRoutes).some((paths) =>
    Object.values(paths).includes(normalized as never),
  );
}
