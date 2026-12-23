import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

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
    <View className="h-[66px] flex-row items-center justify-between px-6 pb-2.5 pt-2">
      <View className="w-16 items-start justify-center">
        {back ? (
          <Pressable
            onPress={onBack ?? (() => goBackSafe())}
            accessibilityLabel="Go back"
            className="h-11 w-11 items-center justify-center rounded-full bg-white"
          >
            <KreweIcon name="arrow" size={20} />
          </Pressable>
        ) : (
          <KreweText weight="extrabold" className="text-[19px] tracking-[-0.5px]">
            krewe.
          </KreweText>
        )}
      </View>

      <KreweText weight="extrabold" className="flex-1 text-center text-[16px]" numberOfLines={1}>
        {title}
      </KreweText>

      <View className="w-16 items-end justify-center">{action ?? null}</View>
    </View>
  );
}
