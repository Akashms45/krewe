import { Pressable, View } from 'react-native';

import {
  KreweHeader,
  KreweIcon,
  KreweShell,
  KreweText,
  PrimaryButton,
  type KreweIconName,
} from '@/components/krewe';
import { type ScreenPath } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function SystemStateScreen({ type }: { type: 'empty' | 'loading' | 'error' | 'offline' }) {
  if (type === 'loading') {
    return (
      <KreweShell nav active="home">
        <KreweHeader title="Discover" back={false} />
        <View className="mx-6 mb-[15px] mt-[3px] h-[52px] rounded-full bg-krewe-lineLight" />
        <View className="flex-row gap-2 px-6 pb-[18px]">
          {[1, 2, 3].map((n) => (
            <View key={n} className="h-[39px] w-[74px] rounded-full bg-krewe-lineLight" />
          ))}
        </View>
        {[1, 2].map((n) => (
          <View
            key={n}
            className="mx-6 mb-[15px] h-[265px] overflow-hidden rounded-[24px] bg-white"
          >
            <View className="h-[195px] bg-krewe-lineLight" />
            <View className="gap-[9px] px-3.5 pt-3.5">
              <View className="h-[9px] w-3/5 rounded bg-krewe-lineLight" />
              <View className="h-[9px] w-2/5 rounded bg-krewe-lineLight" />
            </View>
          </View>
        ))}
      </KreweShell>
    );
  }

  const config: Record<
    'empty' | 'error' | 'offline',
    {
      icon: KreweIconName;
      iconBg: string;
      iconColor: string;
      title: string;
      text: string;
      cta: string;
      to: ScreenPath;
      headerTitle: string;
    }
  > = {
    empty: {
      icon: 'bookmark',
      iconBg: kreweColors.violetSoft,
      iconColor: kreweColors.violet,
      title: 'Nothing saved yet.',
      text: 'Save creators and posts you love. They’ll wait for you here.',
      cta: 'Discover creators',
      to: 'search',
      headerTitle: 'Saved',
    },
    error: {
      icon: 'x',
      iconBg: kreweColors.dangerBg,
      iconColor: kreweColors.danger,
      title: 'That didn’t load.',
      text: 'Something went sideways. Give it another try in a moment.',
      cta: 'Try again',
      to: 'home',
      headerTitle: '',
    },
    offline: {
      icon: 'wifi',
      iconBg: '#E9E7ED',
      iconColor: kreweColors.muted,
      title: 'You’re offline.',
      text: 'Check your connection and we’ll get you back to the good stuff.',
      cta: 'Try again',
      to: 'home',
      headerTitle: '',
    },
  };

  const current = config[type];

  return (
    <KreweShell>
      <KreweHeader title={current.headerTitle} />
      <View className="items-center px-8 pt-[72px]">
        <View
          className="mb-6 h-[85px] w-[85px] items-center justify-center rounded-[27px]"
          style={{ backgroundColor: current.iconBg, transform: [{ rotate: '-5deg' }] }}
        >
          <KreweIcon name={current.icon} size={34} color={current.iconColor} />
        </View>
        <KreweText weight="extrabold" className="text-center text-[28px]">
          {current.title}
        </KreweText>
        <KreweText className="mb-6 mt-3 text-center text-[11px] leading-[21px] text-krewe-muted">
          {current.text}
        </KreweText>
        <PrimaryButton to={current.to}>{current.cta}</PrimaryButton>
        <Pressable onPress={() => goToScreen('all-screens')} className="mt-[15px] py-2">
          <KreweText weight="extrabold" className="text-[11px] text-krewe-muted2">
            View all screens
          </KreweText>
        </Pressable>
      </View>
    </KreweShell>
  );
}
