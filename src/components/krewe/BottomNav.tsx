import { Pressable, View } from 'react-native';

import { type ScreenPath } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

import { KreweIcon, type KreweIconName } from './KreweIcon';
import { KreweText } from './KreweText';

const NAV_ITEMS: { to: ScreenPath; label: string; icon: KreweIconName }[] = [
  { to: 'home', label: 'Home', icon: 'home' },
  { to: 'search', label: 'Search', icon: 'search' },
  { to: 'upload', label: 'Post', icon: 'plus' },
  { to: 'inbox', label: 'Inbox', icon: 'inbox' },
  { to: 'my-profile', label: 'Me', icon: 'user' },
];

export interface BottomNavProps {
  active: string;
}

export function BottomNav({ active }: BottomNavProps) {
  return (
    <View
      className="absolute bottom-3.5 left-4 right-4 z-20 h-[72px] flex-row items-center justify-around rounded-[25px] bg-krewe-ink px-[7px] py-2"
      style={{
        shadowColor: kreweColors.ink,
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.22,
        shadowRadius: 24,
        elevation: 10,
      }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.to;
        const isPost = item.to === 'upload';

        return (
          <Pressable
            key={item.to}
            onPress={() => goToScreen(item.to)}
            accessibilityLabel={item.label}
            className="h-full w-[61px] items-center justify-center gap-[3px] rounded-[18px]"
            style={isActive ? { backgroundColor: kreweColors.violet } : undefined}
          >
            {isPost ? (
              <View className="h-8 w-8 items-center justify-center rounded-full bg-krewe-violet">
                <KreweIcon name={item.icon} size={18} color={kreweColors.white} strokeWidth={2.2} />
              </View>
            ) : (
              <KreweIcon
                name={item.icon}
                size={21}
                color={isActive ? kreweColors.white : kreweColors.muted3}
              />
            )}
            <KreweText
              weight="bold"
              className="text-[9px]"
              style={{
                color: isActive || isPost ? kreweColors.white : kreweColors.muted3,
              }}
            >
              {item.label}
            </KreweText>
          </Pressable>
        );
      })}
    </View>
  );
}
