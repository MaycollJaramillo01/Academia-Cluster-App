import { useCallback } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { services } from '@/core/services/ServiceRegistry';
import { writeLocale } from '@/state/localeRef';
import type { Locale, MessageKey } from '@/shared/i18n/messages';
import { messages } from '@/shared/i18n/messages';
import { palettes, type AppColors } from '@/shared/theme/tokens';

export type ThemeMode = 'light' | 'dark';

interface PrefsState {
  locale: Locale;
  mode: ThemeMode;
  setLocale: (locale: Locale) => void;
  setMode: (mode: ThemeMode) => void;
}

export const usePrefsStore = create<PrefsState>()(
  persist(
    (set) => ({
      locale: 'es',
      mode: 'light',
      setLocale: (locale) => {
        writeLocale(locale);
        set({ locale });
      },
      setMode: (mode) => set({ mode }),
    }),
    {
      name: 'prefs',
      storage: createJSONStorage(() => services.storage),
      partialize: (state) => ({ locale: state.locale, mode: state.mode }),
      onRehydrateStorage: () => (state) => {
        if (state?.locale) writeLocale(state.locale);
      },
    },
  ),
);

export function useTheme() {
  const mode = usePrefsStore((state) => state.mode);
  const setMode = usePrefsStore((state) => state.setMode);
  const colors: AppColors = palettes[mode];
  return { mode, setMode, colors };
}

export function useI18n() {
  const locale = usePrefsStore((state) => state.locale);
  const setLocale = usePrefsStore((state) => state.setLocale);
  const t = useCallback((key: MessageKey) => messages[locale][key] ?? messages.es[key], [locale]);
  return { locale, setLocale, t };
}
