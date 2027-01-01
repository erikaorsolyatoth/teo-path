import paths from '../paths.json';
import type { Language } from '../i18n';

function language(code: string | null): Language | undefined {
  return code && Object.prototype.hasOwnProperty.call(paths, code)
    ? code as Language : undefined;
}

// GitHub Pages serves real directories. Only legacy URLs need client-side mapping.
export function resolvePage(url: URL) {
  const pathLang = language(url.pathname.split('/')[1]);
  const requested = language(url.searchParams.get('lang'));
  const anchor = url.hash.replace(/^#\/(?:#)?/, '').replace(/^#/, '');
  const section = ['studies', 'expertises', 'affiliations'].includes(anchor) ? 'aboutMe' : anchor;
  const locale = pathLang || requested || 'en';
  const old = url.href;
  url.pathname = paths[locale];
  url.searchParams.delete('lang');
  url.hash = section;
  return { locale, redirect: old === url.href ? null : url.href };
}
