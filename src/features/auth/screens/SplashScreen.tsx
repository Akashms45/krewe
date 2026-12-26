import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, View } from 'react-native';

import { KreweShell, KreweText } from '@/components/krewe';
import { kreweColors } from '@/theme';
import { replaceScreen } from '@/utils/navigation';

export function SplashScreen() {
  const [opacity] = useState(() => new Animated.Value(0));
  const [scale] = useState(() => new Animated.Value(0.96));
  const hasNavigated = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        tension: 60,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      if (!hasNavigated.current) {
        hasNavigated.current = true;
        replaceScreen('onboarding-1');
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [opacity, scale]);

  const handleContinue = () => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      replaceScreen('onboarding-1');
    }
  };

  return (
    <KreweShell backgroundColor={kreweColors.violet} scrollable={false}>
      <Pressable
        onPress={handleContinue}
        accessibilityRole="button"
        accessibilityLabel="Continue to intro"
        className="flex-1 items-center justify-center px-8"
      >
        <Animated.View className="items-center" style={{ opacity, transform: [{ scale }] }}>
          <KreweText
            weight="extrabold"
            className="text-center text-[56px] tracking-[-2.6px] text-white"
            style={{ lineHeight: 62 }}
          >
            krewe.
          </KreweText>
          <KreweText
            weight="medium"
            className="mt-2.5 text-center text-[13px] tracking-[-0.1px] text-white/90"
            style={{ lineHeight: 19 }}
          >
            Find your people. Make good work.
          </KreweText>
        </Animated.View>
        <View className="h-10" />
      </Pressable>
    </KreweShell>
  );
}
