import { Pressable, useWindowDimensions, View } from 'react-native';

import {
  Chip,
  KreweHeader,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
  ProgressBar,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { publishProfile, showToast, useAppDispatch, useAppSelector } from '@/store';

import { goToScreen } from '@/utils/navigation';

export function PreviewProfileScreen() {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const heroHeight = Math.min(295, Math.max(225, Math.round(width * 0.72)));
  const profile = useAppSelector((state) => state.krewe.profile);
  const formattedRate = `₹${Number(profile.rate || 4500).toLocaleString('en-IN')}`;

  return (
    <KreweShell
      stickyFooter={
        <PrimaryButton
          onPress={() => {
            dispatch(publishProfile());
            dispatch(showToast({ message: 'Profile published live!' }));
            goToScreen('live');
          }}
        >
          Publish my profile
        </PrimaryButton>
      }
    >
      <KreweHeader
        title="Preview"
        action={
          <Pressable onPress={() => goToScreen('setup-basic')}>
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Edit
            </KreweText>
          </Pressable>
        }
      />
      <ProgressBar step={5} />

      <View className="relative mx-6 overflow-hidden rounded-[26px]" style={{ height: heroHeight }}>
        <KreweImage source={ANANYA_IMAGE} fill position={{ top: '12%', left: '50%' }} />
        <View
          className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-5 pt-4"
          style={{ backgroundColor: 'rgba(23, 19, 43, 0.56)' }}
        >
          <KreweText
            weight="extrabold"
            className="text-[11px] tracking-[1.3px] text-white"
            numberOfLines={1}
          >
            {(profile.creatorTypes[0] ?? 'UGC CREATOR').toUpperCase()}
          </KreweText>
          <KreweText
            weight="extrabold"
            className="mt-1 text-[28px] tracking-[-1px] text-white"
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {profile.name}
          </KreweText>
          <KreweText className="mt-0.5 text-[11px] text-white/80" numberOfLines={1}>
            {profile.handle} · {profile.city.split(',')[0]}
          </KreweText>
        </View>
      </View>

      <View className="px-6 pb-8 pt-[18px]">
        <View className="flex-row border-b border-[#E1DDE8] pb-4">
          {[
            ['4.9', 'rating'],
            ['12.8k', 'followers'],
            [formattedRate, 'from'],
          ].map(([value, label], idx) => (
            <View
              key={label}
              className="min-w-0 flex-1 items-center px-1"
              style={idx < 2 ? { borderRightWidth: 1, borderRightColor: '#E1DDE8' } : undefined}
            >
              <KreweText
                weight="extrabold"
                className="text-[16px]"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.78}
              >
                {value}
              </KreweText>
              <KreweText className="mt-[3px] text-[10px] text-krewe-muted2" numberOfLines={1}>
                {label}
              </KreweText>
            </View>
          ))}
        </View>

        <KreweText weight="extrabold" className="mb-3 mt-[17px] text-[17px] leading-[24px]">
          {profile.bio}
        </KreweText>

        <View className="flex-row flex-wrap gap-2">
          {profile.niches.map((niche) => (
            <Chip key={niche} label={niche} />
          ))}
        </View>
      </View>
    </KreweShell>
  );
}
