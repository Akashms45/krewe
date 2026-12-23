import { useColorScheme } from 'react-native';

import { colors } from '@/theme';

export function useAppTheme() {
  const colorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const isDark = colorScheme === 'dark';

  return {
    colorScheme,
    isDark,
    colors,
    backgroundColor: isDark ? colors.surface.dark : colors.surface.muted,
    textColor: isDark ? colors.content.inverse : colors.content.DEFAULT,
    mutedTextColor: isDark ? colors.content.muted : colors.content.secondary,
  };
}
