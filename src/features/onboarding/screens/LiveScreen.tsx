import { Image, Pressable, View } from 'react-native';

import { Eyebrow, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function LiveScreen() {
  const profile = useAppSelector((state) => state.krewe.profile);

  return (
    <KreweShell backgroundColor={kreweColors.violet}>
      <View className="relative h-[370px] items-center justify-center">
        <View
          className="h-[220px] w-[220px] items-center justify-center rounded-[44px] bg-krewe-lime"
          style={{ transform: [{ rotate: '-8deg' }] }}
        >
          <View
            className="h-[220px] w-[220px] items-center justify-center rounded-[44px] bg-krewe-lime"
            style={{ transform: [{ rotate: '45deg' }], position: 'absolute' }}
          />
          <KreweText weight="extrabold" className="z-10 text-[42px]">
            LIVE
          </KreweText>
        </View>

        <View
          className="absolute h-[190px] w-[158px] rounded-[22px] bg-white p-[9px]"
          style={{
            transform: [{ rotate: '7deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 0, height: 14 },
            shadowOpacity: 0.22,
            shadowRadius: 24,
            elevation: 8,
          }}
        >
          <Image
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: 125, borderRadius: 15 }}
            resizeMode="cover"
          />
          <KreweText weight="extrabold" className="mx-[3px] mt-2 text-[11px]" numberOfLines={1}>
            {profile.name}
          </KreweText>
          <KreweText className="mx-[3px] mt-0.5 text-[8px] text-krewe-muted2" numberOfLines={1}>
            {profile.creatorTypes[0] ?? 'UGC'} · {profile.city.split(',')[0]}
          </KreweText>
        </View>
      </View>

      <View className="px-6 py-4">
        <Eyebrow color={kreweColors.lime}>JUST LIKE THAT</Eyebrow>
        <KreweText weight="extrabold" className="text-[45px] tracking-[-1.8px] text-white">
          You’re live.
        </KreweText>
        <KreweText className="mb-5 mt-3 text-[13px] leading-[21px] text-white/80">
          Your profile is ready to be discovered. Add your first post to make it even stronger.
        </KreweText>
        <PrimaryButton dark to="upload">
          Create my first post
        </PrimaryButton>
        <Pressable onPress={() => goToScreen('dashboard')} className="mt-4 items-center py-2">
          <KreweText weight="extrabold" className="text-[11px] text-white">
            Go to my space
          </KreweText>
        </Pressable>
      </View>
    </KreweShell>
  );
}
