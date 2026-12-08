import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useI18n, useTheme } from '@/state/usePrefsStore';
import type { AppColors } from '@/shared/theme/tokens';

function Choice({
  label,
  active,
  onPress,
  colors,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  colors: AppColors;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={{
        minHeight: 42,
        paddingHorizontal: 18,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: active ? colors.turquoise : colors.surface,
        borderWidth: active ? 0 : 1,
        borderColor: colors.border,
      }}
    >
      <Text style={{ color: active ? colors.onTurquoise : colors.ink, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function AppearanceControls({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const { mode, setMode, colors } = useTheme();

  if (compact) {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginRight: 12 }}>
        <Pressable
          onPress={() => setLocale(locale === 'es' ? 'en' : 'es')}
          accessibilityRole="button"
          accessibilityLabel={locale === 'es' ? 'English' : 'Español'}
        >
          <Text style={{ color: colors.ink, fontWeight: '700', fontSize: 13 }}>{locale === 'es' ? 'EN' : 'ES'}</Text>
        </Pressable>
        <Pressable
          onPress={() => setMode(mode === 'light' ? 'dark' : 'light')}
          accessibilityRole="button"
          accessibilityLabel={mode === 'light' ? t('account.themeDark') : t('account.themeLight')}
        >
          <Ionicons name={mode === 'dark' ? 'sunny-outline' : 'moon-outline'} size={20} color={colors.ink} />
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ gap: 12 }}>
      <Text style={{ color: colors.ink, fontWeight: '600', fontSize: 15 }}>{t('account.language')}</Text>
      <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 19 }}>{t('account.languageBody')}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Choice label="Español" active={locale === 'es'} onPress={() => setLocale('es')} colors={colors} />
        <Choice label="English" active={locale === 'en'} onPress={() => setLocale('en')} colors={colors} />
      </View>
      <Text style={{ color: colors.ink, fontWeight: '600', fontSize: 15 }}>{t('account.theme')}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Choice label={t('account.themeLight')} active={mode === 'light'} onPress={() => setMode('light')} colors={colors} />
        <Choice label={t('account.themeDark')} active={mode === 'dark'} onPress={() => setMode('dark')} colors={colors} />
      </View>
    </View>
  );
}
