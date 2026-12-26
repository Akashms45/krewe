import { useEffect, useState } from 'react';
import { Animated, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { onboardingSlides } from '@/constants';
import { kreweColors } from '@/theme';
import { goBackSafe, goToScreen, replaceScreen } from '@/utils/navigation';

function SparkleMark() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z"
        stroke={kreweColors.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function OnboardingScreen({ id }: { id: keyof typeof onboardingSlides }) {
  const { height, width } = useWindowDimensions();
  const isCompact = width < 360;
  const heroHeight = Math.min(256, Math.max(180, Math.round(height * 0.3)));
  const slide = onboardingSlides[id];
  const slideKeys: (keyof typeof onboardingSlides)[] = [
    'onboarding-1',
    'onboarding-2',
    'onboarding-3',
  ];

  const [fade] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(12));

  useEffect(() => {
    fade.setValue(0);
    translateY.setValue(12);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start();
  }, [id, fade, translateY]);

  const handleBack = () => {
    if (id === 'onboarding-1') {
      replaceScreen('splash');
    } else if (id === 'onboarding-2') {
      goBackSafe('onboarding-1');
    } else {
      goBackSafe('onboarding-2');
    }
  };

  return (
    <KreweShell
      backgroundColor={kreweColors.canvas}
      scrollable={false}
      stickyFooter={
        <View>
          <PrimaryButton variant="center" onPress={() => goToScreen(slide.next)}>
            {slide.cta}
          </PrimaryButton>
          {slide.showSkip ? (
            <Pressable
              onPress={() => replaceScreen('welcome')}
              accessibilityRole="button"
              className="mt-3 h-10 items-center justify-center"
            >
              <KreweText
                weight="bold"
                className="text-[13px] tracking-[-0.1px] text-krewe-violet"
                style={{ lineHeight: 18 }}
              >
                Skip intro
              </KreweText>
            </Pressable>
          ) : (
            <View className="mt-3 h-10" />
          )}
        </View>
      }
    >
      <KreweHeader title="krewe." onBack={handleBack} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          className="flex-1 px-6 pt-2"
          style={{ opacity: fade, transform: [{ translateY }] }}
        >
          {/* Hero pastel card */}
          <View
            className="justify-between rounded-[26px] p-6"
            style={{ backgroundColor: slide.bg, height: heroHeight }}
          >
            <View className="flex-row items-center justify-between gap-2">
              <KreweText
                weight="extrabold"
                className="flex-shrink text-[10px] tracking-[1.2px] text-krewe-ink"
                style={{ lineHeight: 14 }}
                numberOfLines={1}
              >
                THE KREWE CLUB
              </KreweText>
              <View className="shrink-0">
                <SparkleMark />
              </View>
            </View>

            <KreweText
              weight="extrabold"
              className="tracking-[-2.2px] text-krewe-ink"
              style={{ fontSize: isCompact ? 40 : 48, lineHeight: isCompact ? 46 : 54 }}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
            >
              {slide.cardTitle}
            </KreweText>
          </View>

          {/* 3-segment progress bar */}
          <View className="mt-5 flex-row gap-2">
            {slideKeys.map((key, index) => (
              <Pressable
                key={key}
                onPress={() => goToScreen(key)}
                accessibilityLabel={`Go to step ${index + 1}`}
                className="flex-1 py-1"
              >
                <View
                  className="h-[3.5px] w-full rounded-full"
                  style={{
                    backgroundColor:
                      index <= slide.activeIndex ? kreweColors.violet : kreweColors.line,
                  }}
                />
              </Pressable>
            ))}
          </View>

          {/* Copy block */}
          <View className="mt-3">
            <KreweText
              weight="extrabold"
              className="text-[11px] tracking-[0.8px] text-krewe-violet"
              style={{ lineHeight: 16 }}
            >
              {slide.step}
            </KreweText>

            <KreweText
              weight="extrabold"
              className="mt-2 tracking-[-1.2px] text-krewe-ink"
              style={{ fontSize: isCompact ? 26 : 30, lineHeight: isCompact ? 32 : 36 }}
            >
              {slide.title}
            </KreweText>

            <KreweText className="mt-2.5 text-[14px] text-krewe-muted" style={{ lineHeight: 21 }}>
              {slide.text}
            </KreweText>
          </View>
        </Animated.View>
      </ScrollView>
    </KreweShell>
  );
}
