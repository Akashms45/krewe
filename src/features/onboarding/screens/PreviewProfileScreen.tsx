import { Image, Pressable, View } from 'react-native';

import {
  Chip,
  KreweHeader,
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

      <View className="relative mx-6 h-[285px] overflow-hidden rounded-[26px]">
        <Image source={ANANYA_IMAGE} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        <View className="absolute bottom-0 left-0 right-0 top-[45%] bg-[#17132B]/60" />
        <View className="absolute bottom-6 left-6 right-6 z-10">
          <KreweText weight="extrabold" className="text-[9px] tracking-[1.3px] text-white">
            {(profile.creatorTypes[0] ?? 'UGC CREATOR').toUpperCase()}
          </KreweText>
          <KreweText weight="extrabold" className="mt-1.5 text-[32px] tracking-[-1px] text-white">
            {profile.name}
          </KreweText>
          <KreweText className="mt-0.5 text-[11px] text-white/80">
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
              className="flex-1 items-center"
              style={idx < 2 ? { borderRightWidth: 1, borderRightColor: '#E1DDE8' } : undefined}
            >
              <KreweText weight="extrabold" className="text-[16px]">
                {value}
              </KreweText>
              <KreweText className="mt-[3px] text-[8px] text-krewe-muted2">{label}</KreweText>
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
