import es from '@/data/es.json';
import en from '@/data/en.json';

export const locales = ['es', 'en'] as const;
export type Lang = (typeof locales)[number];
export type Dict = typeof es;

const dicts = { es, en } as Record<Lang, Dict>;
export const getDict = (lang: Lang): Dict => dicts[lang];
