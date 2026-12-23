import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { type ScreenPath } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

import { KreweText } from './KreweText';

export interface PrimaryButtonProps {
  children: ReactNode;
  to?: ScreenPath;
  dark?: boolean;
  onPress?: () => void;
  disabled?: boolean;
}

export function PrimaryButton({
  children,
  to,
  dark = false,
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

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      className="min-h-[56px] w-full flex-row items-center justify-between rounded-full pl-6 pr-[18px] active:opacity-90"
      style={{
        backgroundColor: dark ? kreweColors.ink : kreweColors.violet,
        opacity: disabled ? 0.55 : 1,
      }}
    >
      <KreweText weight="extrabold" className="text-[15px] text-white">
        {children}
      </KreweText>
      <View className="h-9 w-9 items-center justify-center rounded-full bg-white/20">
        <KreweText weight="bold" className="text-[18px] text-white">
          →
        </KreweText>
      </View>
    </Pressable>
  );
}
