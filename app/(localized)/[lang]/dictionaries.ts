import 'server-only'
import { cache } from 'react';
import { Locale } from '@/app/i18n-config';

const dictionaries: Record<Locale, () => Promise<any>> = {
  pl: () => import('../../../dictionaries/pl.json').then((module) => module.default),
  en: () => import('../../../dictionaries/en.json').then((module) => module.default),
  es: () => import('../../../dictionaries/es.json').then((module) => module.default),
  de: () => import('../../../dictionaries/de.json').then((module) => module.default),
  fr: () => import('../../../dictionaries/fr.json').then((module) => module.default),
  cs: () => import('../../../dictionaries/cs.json').then((module) => module.default),
}

const dictionaryCache = new Map<Locale, Promise<any>>();

export const getDictionary = cache(async (locale: Locale) => {
  if (!dictionaryCache.has(locale)) {
    dictionaryCache.set(locale, dictionaries[locale]());
  }
  return dictionaryCache.get(locale)!;
});
