import { Pressable, useWindowDimensions, View } from 'react-native';

import { Eyebrow, KreweImage, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function LiveScreen() {
  const profile = useAppSelector((state) => state.krewe.profile);
  const { width, height } = useWindowDimensions();
  const isCompact = width < 360;
  const artHeight = Math.min(370, Math.max(270, Math.round(height * 0.42)));
  const burstSize = Math.min(220, Math.round(artHeight * 0.6));
  const cardWidth = Math.min(162, Math.round(burstSize * 0.72));
  const cardHeight = Math.round(cardWidth * 1.2);

  return (
    <KreweShell backgroundColor={kreweColors.violet}>
      <View className="relative items-center justify-center" style={{ height: artHeight }}>
        <View
          className="items-center justify-center rounded-[44px] bg-krewe-lime"
          style={{ width: burstSize, height: burstSize, transform: [{ rotate: '-8deg' }] }}
        >
          <View
            className="items-center justify-center rounded-[44px] bg-krewe-lime"
            style={{
              width: burstSize,
              height: burstSize,
              transform: [{ rotate: '45deg' }],
              position: 'absolute',
            }}
          />
          <KreweText weight="extrabold" className="z-10 text-[42px]">
            LIVE
          </KreweText>
        </View>

        <View
          className="absolute rounded-[22px] bg-white p-[9px]"
          style={{
            width: cardWidth,
            height: cardHeight,
            transform: [{ rotate: '7deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 0, height: 14 },
            shadowOpacity: 0.22,
            shadowRadius: 24,
            elevation: 8,
          }}
        >
          <KreweImage
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: Math.round(cardHeight * 0.66), borderRadius: 15 }}
          />
          <KreweText weight="extrabold" className="mx-[3px] mt-2 text-[11px]" numberOfLines={1}>
            {profile.name}
          </KreweText>
          <KreweText className="mx-[3px] mt-0.5 text-[10px] text-krewe-muted2" numberOfLines={1}>
            {profile.creatorTypes[0] ?? 'UGC'} · {profile.city.split(',')[0]}
          </KreweText>
        </View>
      </View>

      <View className="px-6 py-4">
        <Eyebrow color={kreweColors.lime}>JUST LIKE THAT</Eyebrow>
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[38px] leading-[42px] tracking-[-1.6px] text-white'
              : 'text-[45px] leading-[50px] tracking-[-1.8px] text-white'
          }
        >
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
