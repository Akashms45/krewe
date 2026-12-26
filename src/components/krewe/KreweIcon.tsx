import { Ionicons } from '@expo/vector-icons';
import { type ComponentProps } from 'react';

import { kreweColors } from '@/theme';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export type KreweIconName =
  | 'arrow'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'bell'
  | 'bookmark'
  | 'chevron'
  | 'heart'
  | 'home'
  | 'inbox'
  | 'more'
  | 'plus'
  | 'search'
  | 'send'
  | 'sparkle'
  | 'star'
  | 'user'
  | 'wifi'
  | 'x';

const OUTLINE_MAP: Record<KreweIconName, IoniconName> = {
  arrow: 'arrow-back',
  'arrow-right': 'arrow-forward',
  'arrow-up-right': 'arrow-up-outline',
  bell: 'notifications-outline',
  bookmark: 'bookmark-outline',
  chevron: 'chevron-forward',
  heart: 'heart-outline',
  home: 'home-outline',
  inbox: 'mail-outline',
  more: 'ellipsis-horizontal',
  plus: 'add',
  search: 'search-outline',
  send: 'send-outline',
  sparkle: 'sparkles-outline',
  star: 'star-outline',
  user: 'person-outline',
  wifi: 'wifi-outline',
  x: 'close',
};

const FILLED_MAP: Partial<Record<KreweIconName, IoniconName>> = {
  bell: 'notifications',
  bookmark: 'bookmark',
  heart: 'heart',
  home: 'home',
  inbox: 'mail',
  search: 'search',
  send: 'send',
  sparkle: 'sparkles',
  star: 'star',
  user: 'person',
};

export interface KreweIconProps {
  name: KreweIconName;
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
}

export function KreweIcon({
  name,
  size = 21,
  color = kreweColors.ink,
  fill = 'none',
}: KreweIconProps) {
  const isFilled = fill !== 'none' && fill !== 'transparent';
  const iconName = (isFilled ? FILLED_MAP[name] : undefined) ?? OUTLINE_MAP[name];
  const isDiagonal = name === 'arrow-up-right';

  return (
    <Ionicons
      name={iconName}
      size={size}
      color={color}
      style={{
        textAlign: 'center',
        lineHeight: size,
        ...(isDiagonal ? { transform: [{ rotate: '45deg' }] } : undefined),
      }}
    />
  );
}
