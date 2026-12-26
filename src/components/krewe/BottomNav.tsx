import { Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { type ScreenPath } from '@/constants';
import { useAppSelector } from '@/store';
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
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);
  const unreadInboxCount = useAppSelector(
    (state) => state.krewe.threads.filter((thread) => thread.unread).length,
  );
  const isWeb = Platform.OS === 'web';

  return (
    <View
      className="absolute bottom-0 left-0 right-0 z-20 rounded-t-[28px] bg-white"
      style={{
        paddingBottom: bottomPadding,
        borderTopWidth: 1,
        borderTopColor: 'rgba(226, 222, 233, 0.55)',
        shadowColor: kreweColors.ink,
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
        elevation: 12,
      }}
    >
      <View className="h-[60px] flex-row items-center justify-around px-2 pt-1">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.to;
          const isPost = item.to === 'upload';
          const showBadge = item.to === 'inbox' && unreadInboxCount > 0;

          if (isPost) {
            return (
              <View key={item.to} className="w-[74px] items-center justify-center">
                <Pressable
                  onPress={() => goToScreen(item.to)}
                  accessibilityRole="button"
                  accessibilityLabel="Create post"
                  className="items-center justify-center overflow-hidden active:scale-95"
                  style={[
                    {
                      width: 54,
                      height: 48,
                      borderRadius: 17,
                      marginTop: -2,
                      backgroundColor: kreweColors.violet,
                    },
                    isWeb
                      ? ({
                          backgroundImage:
                            'radial-gradient(95% 70% at 30% 10%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 28%, rgba(255,255,255,0) 58%), radial-gradient(90% 65% at 72% 92%, rgba(214,200,255,0.46) 0%, rgba(132,102,255,0.12) 42%, rgba(99,64,245,0) 70%), linear-gradient(162deg, #8B6EFF 0%, #6340F5 52%, #4421D6 100%)',
                          boxShadow:
                            'inset 0 -7px 14px rgba(45,16,160,0.34), inset 0 2px 6px rgba(255,255,255,0.18), 0 10px 24px rgba(99,64,245,0.42), 0 2px 6px rgba(99,64,245,0.22)',
                        } as object)
                      : {
                          shadowColor: kreweColors.violet,
                          shadowOffset: { width: 0, height: 10 },
                          shadowOpacity: 0.44,
                          shadowRadius: 16,
                          elevation: 11,
                        },
                  ]}
                >
                  {!isWeb ? (
                    <Svg
                      width={54}
                      height={48}
                      viewBox="0 0 54 48"
                      style={{ position: 'absolute', top: 0, left: 0 }}
                    >
                      <Defs>
                        <RadialGradient id="nativeDrop" cx="34%" cy="22%" rx="76%" ry="76%">
                          <Stop offset="0%" stopColor="#B8A4FF" />
                          <Stop offset="42%" stopColor="#6F4BFF" />
                          <Stop offset="100%" stopColor="#3E1ED1" />
                        </RadialGradient>
                      </Defs>
                      <Rect x={0} y={0} width={54} height={48} fill="url(#nativeDrop)" />
                    </Svg>
                  ) : null}
                  <KreweIcon name="plus" size={25} color={kreweColors.white} />
                </Pressable>
              </View>
            );
          }

          return (
            <Pressable
              key={item.to}
              onPress={() => goToScreen(item.to)}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              className="h-full flex-1 items-center justify-center gap-1 active:opacity-75"
            >
              <View className="relative h-6 w-6 items-center justify-center">
                <KreweIcon
                  name={item.icon}
                  size={21}
                  color={isActive ? kreweColors.ink : '#C3BED0'}
                  fill={isActive ? kreweColors.ink : '#C3BED0'}
                />
                {showBadge ? (
                  <View className="absolute -right-0.5 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-krewe-violet" />
                ) : null}
              </View>
              <KreweText
                weight={isActive ? 'extrabold' : 'semibold'}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                className="text-[11px] tracking-[-0.1px]"
                style={{
                  lineHeight: 14,
                  color: isActive ? kreweColors.ink : '#9B96A8',
                }}
              >
                {item.label}
              </KreweText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
