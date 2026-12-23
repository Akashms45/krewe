import { Image, Pressable, View } from 'react-native';
import { KreweIcon, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE, onboardingSlides } from '@/constants';

import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function OnboardingScreen({ id }: { id: keyof typeof onboardingSlides }) {
  const slide = onboardingSlides[id];
  const slideKeys: (keyof typeof onboardingSlides)[] = [
    'onboarding-1',
    'onboarding-2',
    'onboarding-3',
  ];

  return (
    <KreweShell>
      <View
        className="relative mx-[18px] mt-2.5 h-[370px] overflow-hidden rounded-[28px]"
        style={{ backgroundColor: slide.bg }}
      >
        <KreweText weight="extrabold" className="absolute left-[22px] top-[18px] text-[12px]">
          {slide.n}
        </KreweText>

        <Pressable
          onPress={() => goToScreen('welcome')}
          className="absolute right-[18px] top-3.5 z-20 rounded-full bg-white/80 px-3 py-1.5"
        >
          <KreweText weight="bold" className="text-[10px]">
            Skip
          </KreweText>
        </Pressable>

        <View
          className="absolute bottom-[-44px] h-[315px] w-[210px] overflow-hidden rounded-t-[110px]"
          style={{ left: '50%', marginLeft: -105 }}
        >
          <Image
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>

        <View
          className="absolute bottom-[55px] left-5 z-10 rounded-2xl bg-white p-[15px]"
          style={{
            transform: [{ rotate: '-7deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
            elevation: 4,
          }}
        >
          <KreweText weight="extrabold" className="text-[14px]">
            ₹4.5k
          </KreweText>
        </View>

        <View
          className="absolute right-[18px] top-[54px] z-10 rounded-2xl bg-white p-[15px]"
          style={{
            transform: [{ rotate: '8deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.12,
            shadowRadius: 16,
            elevation: 4,
          }}
        >
          <KreweIcon name="star" size={20} color={kreweColors.violet} fill={kreweColors.violet} />
        </View>
      </View>

      <View className="px-6 py-[25px]">
        <View className="mb-5 flex-row gap-[5px]">
          {slideKeys.map((key, index) => (
            <Pressable
              key={key}
              onPress={() => goToScreen(key)}
              className="h-[7px] rounded-full"
              style={{
                width: index === slide.activeIndex ? 25 : 7,
                backgroundColor: index === slide.activeIndex ? kreweColors.violet : '#D9D5E2',
              }}
            />
          ))}
        </View>

        <KreweText weight="extrabold" className="text-[36px] leading-[40px] tracking-[-1.6px]">
          {slide.titleStart}
          <KreweText
            weight="extrabold"
            className="text-[36px] leading-[40px] tracking-[-1.6px] text-krewe-violet"
          >
            {slide.titleAccent}
          </KreweText>
        </KreweText>

        <KreweText className="mb-[21px] mt-3.5 text-[13px] leading-[20px] text-krewe-muted">
          {slide.text}
        </KreweText>

        <PrimaryButton to={slide.next}>Continue</PrimaryButton>
      </View>
    </KreweShell>
  );
}
