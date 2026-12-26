import { Pressable, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweImage, KreweShell, KreweText } from '@/components/krewe';
import { ANANYA_IMAGE, type ScreenPath } from '@/constants';
import { selectCreator, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function MyProfileScreen() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.krewe.profile);

  const strengthParts = [
    profile.name.trim().length > 0,
    profile.bio.trim().length > 0,
    profile.niches.length > 0,
    profile.portfolioCount >= 2,
    profile.hasPhoto,
  ];
  const strength = Math.round((strengthParts.filter(Boolean).length / strengthParts.length) * 100);

  const mainLinks: { label: string; onPress: () => void }[] = [
    {
      label: 'View public profile',
      onPress: () => {
        dispatch(selectCreator('ananya'));
        goToScreen('creator');
      },
    },
    { label: 'Edit profile', onPress: () => goToScreen('edit-profile') },
    { label: 'Creator dashboard', onPress: () => goToScreen('dashboard') },
    { label: 'Saved items', onPress: () => goToScreen('saved') },
  ];

  const accountLinks: { label: string; to: ScreenPath }[] = [
    { label: 'Settings & privacy', to: 'settings' },
    { label: 'Help & support', to: 'help' },
  ];

  return (
    <KreweShell nav active="my-profile">
      <KreweHeader
        title="My profile"
        back={false}
        action={
          <Pressable
            onPress={() => goToScreen('settings')}
            accessibilityRole="button"
            accessibilityLabel="Open settings"
            className="h-11 w-11 items-center justify-center rounded-full bg-white active:opacity-80"
          >
            <KreweIcon name="more" size={20} />
          </Pressable>
        }
      />

      <View className="items-center px-6 pb-[18px] pt-3">
        <View
          className="h-[94px] w-[94px] overflow-hidden rounded-full border-4 border-white"
          style={{
            shadowColor: kreweColors.violet,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 2,
            elevation: 4,
          }}
        >
          <KreweImage source={ANANYA_IMAGE} />
        </View>
        <KreweText
          weight="extrabold"
          className="mt-[13px] text-center text-[25px]"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          {profile.name}
        </KreweText>
        <KreweText className="mb-[9px] mt-0.5 text-center text-[11px] text-krewe-muted2">
          {profile.handle} · {profile.city.split(',')[0]}
        </KreweText>
        <View className="rounded-full bg-krewe-mint px-2 py-[5px]">
          <KreweText weight="extrabold" className="text-[10px] text-krewe-mintText">
            {profile.isLive ? '● LIVE' : '○ DRAFT'}
          </KreweText>
        </View>
      </View>

      <View className="mx-6 mb-3.5 rounded-[20px] bg-krewe-ink p-4">
        <View className="flex-row items-center justify-between gap-2">
          <KreweText
            weight="extrabold"
            className="min-w-0 flex-1 text-[12px] text-white"
            style={{ lineHeight: 16 }}
            numberOfLines={1}
          >
            Profile strength
          </KreweText>
          <KreweText
            weight="bold"
            className="shrink-0 text-[12px] text-white"
            style={{ lineHeight: 16 }}
          >
            {strength}%
          </KreweText>
        </View>
        <View className="my-2.5 h-[6px] w-full overflow-hidden rounded-full bg-krewe-barDark">
          <View className="h-full rounded-full bg-krewe-lime" style={{ width: `${strength}%` }} />
        </View>
        <KreweText className="text-[11px] text-[#B6B1C2]" style={{ lineHeight: 15 }}>
          {strength === 100
            ? 'Your profile is complete and stands out.'
            : 'Add one more portfolio piece to reach 100%.'}
        </KreweText>
      </View>

      <View className="mx-6 mb-4 rounded-[20px] bg-white px-4">
        {mainLinks.map((item, idx) => (
          <Pressable
            key={item.label}
            onPress={item.onPress}
            className="min-h-[54px] flex-row items-center justify-between gap-2 py-2 active:opacity-75"
            style={
              idx < mainLinks.length - 1
                ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
                : undefined
            }
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px]"
              style={{ lineHeight: 18 }}
            >
              {item.label}
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
        ))}
      </View>

      <KreweText
        weight="extrabold"
        className="mx-6 mb-2 mt-2 text-[10px] tracking-[1px] text-[#9691A3]"
        style={{ lineHeight: 14 }}
      >
        ACCOUNT
      </KreweText>

      <View className="mx-6 mb-4 rounded-[20px] bg-white px-4">
        {accountLinks.map((item, idx) => (
          <Pressable
            key={item.label}
            onPress={() => goToScreen(item.to)}
            className="min-h-[54px] flex-row items-center justify-between gap-2 py-2 active:opacity-75"
            style={
              idx < accountLinks.length - 1
                ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
                : undefined
            }
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px]"
              style={{ lineHeight: 18 }}
            >
              {item.label}
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
