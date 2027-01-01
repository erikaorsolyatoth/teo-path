import { createI18n } from 'vue-i18n';
import en from './locales/en.json';
import hu from './locales/hu.json';
import ro from './locales/ro.json';

export const content = { en, hu, ro };
export const languages = { hu: 'Magyar', en: 'English', ro: 'Română' };
export type Language = keyof typeof content;

export function makeI18n(locale: Language) {
  return createI18n({ legacy: false, locale, fallbackLocale: 'en', messages: content });
}
