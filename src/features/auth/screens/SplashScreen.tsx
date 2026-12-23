import { Pressable, View } from 'react-native';
import { KreweShell, KreweText } from '@/components/krewe';

import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function SplashScreen() {
  return (
    <KreweShell backgroundColor={kreweColors.violet} scrollable={false}>
      <Pressable
        onPress={() => goToScreen('onboarding-1')}
        className="flex-1 items-center justify-center"
      >
        <View
          className="mb-6 h-[92px] w-[92px] items-center justify-center rounded-[31px] bg-krewe-ink"
          style={{ transform: [{ rotate: '-7deg' }] }}
        >
          <KreweText weight="extrabold" className="text-[42px] text-white">
            k.
          </KreweText>
        </View>
        <KreweText weight="extrabold" className="text-[45px] tracking-[-2px] text-white">
          krewe.
        </KreweText>
        <KreweText className="mt-1 text-[12px] tracking-[1.5px] text-white/70">
          made to be found
        </KreweText>

        <View className="absolute bottom-9 px-6 py-3">
          <KreweText weight="bold" className="text-[11px] text-white">
            Tap to begin
          </KreweText>
        </View>
      </Pressable>
    </KreweShell>
  );
}
