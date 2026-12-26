import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { type ScreenPath } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

import { KreweIcon } from './KreweIcon';
import { KreweText } from './KreweText';

export interface PrimaryButtonProps {
  children: ReactNode;
  to?: ScreenPath;
  dark?: boolean;
  variant?: 'arrow' | 'center';
  onPress?: () => void;
  disabled?: boolean;
}

export function PrimaryButton({
  children,
  to,
  dark = false,
  variant = 'arrow',
  onPress,
  disabled = false,
}: PrimaryButtonProps) {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (to) {
      goToScreen(to);
    }
  };

  if (variant === 'center') {
    return (
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        accessibilityRole="button"
        className="min-h-[54px] w-full items-center justify-center rounded-full px-5 py-2 active:opacity-90"
        style={{
          backgroundColor: dark ? kreweColors.ink : kreweColors.violet,
          opacity: disabled ? 0.55 : 1,
        }}
      >
        <KreweText
          weight="bold"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
          className="text-center text-[15px] tracking-[-0.2px] text-white"
          style={{ lineHeight: 20 }}
        >
          {children}
        </KreweText>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      className="min-h-[56px] w-full flex-row items-center justify-between rounded-full py-2 pl-6 pr-[14px] active:opacity-90"
      style={{
        backgroundColor: dark ? kreweColors.ink : kreweColors.violet,
        opacity: disabled ? 0.55 : 1,
      }}
    >
      <KreweText
        weight="extrabold"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.82}
        className="min-w-0 flex-1 pr-3 text-[15px] tracking-[-0.2px] text-white"
        style={{ lineHeight: 20 }}
      >
        {children}
      </KreweText>
      <View className="h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
        <KreweIcon name="arrow-right" size={18} color={kreweColors.white} />
      </View>
    </Pressable>
  );
}
