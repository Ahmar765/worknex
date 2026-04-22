import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from '../locales/en.json';
import es from '../locales/es.json';

export const LANG_STORAGE_KEY = '@worknex_language';

const resources = {
  en: { translation: en },
  es: { translation: es },
};

function getDeviceLanguage() {
  const code = Localization.getLocales?.()?.[0]?.languageCode;
  return code === 'es' ? 'es' : 'en';
}

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources,
  lng: getDeviceLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

/** Call once at app startup (after fonts) to apply saved preference. */
export async function hydrateLanguageFromStorage() {
  try {
    const saved = await AsyncStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') {
      await i18n.changeLanguage(saved);
    }
  } catch {
    // ignore
  }
}

/** Persist and switch language (English / Spanish). */
export async function setAppLanguage(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  await i18n.changeLanguage(lang);
  await AsyncStorage.setItem(LANG_STORAGE_KEY, lang);
}

export default i18n;
