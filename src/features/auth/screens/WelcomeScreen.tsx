import { Image, Pressable, View } from 'react-native';
import { Eyebrow, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';

import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function WelcomeScreen() {
  return (
    <KreweShell backgroundColor={kreweColors.canvas}>
      <View className="relative h-[370px] w-full overflow-hidden">
        <Pressable
          onPress={() => goToScreen('all-screens')}
          className="absolute right-[22px] top-3 z-20 min-h-[40px] flex-row items-center gap-2 rounded-full border border-[#DDD9E8] bg-white px-3 active:opacity-80"
        >
          <KreweText weight="extrabold" className="text-[11px]">
            All screens
          </KreweText>
          <View className="rounded-full bg-krewe-ink px-1.5 py-[3px]">
            <KreweText weight="extrabold" className="text-[10px] text-white">
              40
            </KreweText>
          </View>
        </Pressable>

        {/* Orbit rings & lavender circle */}
        <View
          className="absolute top-8 h-[325px] w-[325px] items-center justify-center rounded-full border border-[#DCD7ED]"
          style={{ left: '50%', marginLeft: -162.5 }}
        >
          <View className="h-[265px] w-[265px] items-center justify-center rounded-full border border-[#E7E3EF]">
            <View className="h-[193px] w-[193px] rounded-full bg-krewe-violetSoft" />
          </View>
        </View>

        {/* Portrait card */}
        <View
          className="absolute top-[66px] z-10 h-[252px] w-[202px] overflow-hidden rounded-b-[28px] rounded-t-[100px]"
          style={{ left: '50%', marginLeft: -101, transform: [{ rotate: '3deg' }] }}
        >
          <Image
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>

        {/* Tilted stickers */}
        <View
          className="absolute left-[25px] top-[132px] z-20 border-2 border-krewe-ink bg-krewe-lime px-[13px] py-[9px]"
          style={{
            transform: [{ rotate: '-11deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 3, height: 3 },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 4,
          }}
        >
          <KreweText weight="extrabold" className="text-[11px]">
            UGC
          </KreweText>
        </View>

        <View
          className="absolute right-[17px] top-[205px] z-20 border-2 border-krewe-ink bg-krewe-coral px-[13px] py-[9px]"
          style={{
            transform: [{ rotate: '9deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 3, height: 3 },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 4,
          }}
        >
          <KreweText weight="extrabold" className="text-[11px]">
            FASHION
          </KreweText>
        </View>

        <View
          className="absolute bottom-[22px] left-[35px] z-20 border-2 border-krewe-ink bg-white px-[13px] py-[9px]"
          style={{
            transform: [{ rotate: '5deg' }],
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 3, height: 3 },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: 4,
          }}
        >
          <KreweText weight="extrabold" className="text-[11px]">
            FOOD
          </KreweText>
        </View>
      </View>

      <View className="px-6 pb-5 pt-[18px]">
        <Eyebrow>DISCOVER · CREATE · CONNECT</Eyebrow>
        <KreweText weight="extrabold" className="text-[45px] leading-[46px] tracking-[-2.2px]">
          Find your{'\n'}
          <KreweText
            weight="extrabold"
            className="text-[45px] leading-[46px] tracking-[-2.2px] text-krewe-violet"
          >
            people.
          </KreweText>
        </KreweText>
        <KreweText className="mb-6 mt-[18px] text-[14px] leading-[22px] text-krewe-muted">
          Discover creators. Share your work.{'\n'}One profile does both.
        </KreweText>
        <PrimaryButton to="login">Get started</PrimaryButton>
        <KreweText className="mt-3.5 text-center text-[9px] text-[#8A8698]">
          By continuing, you agree to our Terms & Privacy Policy.
        </KreweText>
      </View>
    </KreweShell>
  );
}
