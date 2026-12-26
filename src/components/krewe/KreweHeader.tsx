import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { kreweColors } from '@/theme';
import { goBackSafe } from '@/utils/navigation';

import { KreweIcon } from './KreweIcon';
import { KreweText } from './KreweText';

export interface KreweHeaderProps {
  title: string;
  action?: ReactNode;
  back?: boolean;
  onBack?: () => void;
}

export function KreweHeader({ title, action, back = true, onBack }: KreweHeaderProps) {
  return (
    <View className="min-h-[64px] flex-row items-center justify-between px-5 pb-2 pt-2">
      <View className="min-w-[44px] flex-1 shrink-0 items-start justify-center">
        {back ? (
          <Pressable
            onPress={onBack ?? (() => goBackSafe())}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-11 w-11 items-center justify-center rounded-full bg-white active:opacity-80"
            style={{
              shadowColor: kreweColors.ink,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 6,
              elevation: 1,
            }}
          >
            <KreweIcon name="arrow" size={20} />
          </Pressable>
        ) : (
          <KreweText
            weight="extrabold"
            numberOfLines={1}
            className="text-[19px] tracking-[-0.6px]"
            style={{ lineHeight: 24 }}
          >
            krewe.
          </KreweText>
        )}
      </View>

      <KreweText
        weight="extrabold"
        className="flex-[1.8] px-2 text-center text-[16px] tracking-[-0.3px]"
        style={{ lineHeight: 22 }}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.85}
      >
        {title}
      </KreweText>

      <View className="min-w-[44px] flex-1 shrink-0 items-end justify-center">
        {action ?? null}
      </View>
    </View>
  );
}
