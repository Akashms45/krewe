import { useWindowDimensions, View } from 'react-native';
import { Eyebrow, KreweImage, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';

import { kreweColors } from '@/theme';

export function WelcomeScreen() {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 360;
  const artHeight = Math.min(370, Math.max(280, Math.round(height * 0.44)));
  const outerRing = Math.min(325, Math.round(Math.min(width - 40, artHeight - 36)));
  const midRing = Math.round(outerRing * 0.82);
  const innerCircle = Math.round(outerRing * 0.6);
  const cardWidth = Math.round(outerRing * 0.62);
  const cardHeight = Math.round(cardWidth * 1.25);
  const cardTop = Math.round((artHeight - cardHeight) / 2);

  return (
    <KreweShell backgroundColor={kreweColors.canvas}>
      <View className="relative w-full overflow-hidden" style={{ height: artHeight }}>
        {/* Orbit rings & lavender circle */}
        <View
          className="absolute items-center justify-center rounded-full border border-[#DCD7ED]"
          style={{
            width: outerRing,
            height: outerRing,
            top: Math.round((artHeight - outerRing) / 2),
            left: '50%',
            marginLeft: -outerRing / 2,
          }}
        >
          <View
            className="items-center justify-center rounded-full border border-[#E7E3EF]"
            style={{ width: midRing, height: midRing }}
          >
            <View
              className="rounded-full bg-krewe-violetSoft"
              style={{ width: innerCircle, height: innerCircle }}
            />
          </View>
        </View>

        {/* Portrait card */}
        <View
          className="absolute z-10 overflow-hidden rounded-b-[28px] rounded-t-[100px]"
          style={{
            width: cardWidth,
            height: cardHeight,
            top: cardTop,
            left: '50%',
            marginLeft: -cardWidth / 2,
            transform: [{ rotate: '3deg' }],
          }}
        >
          <KreweImage source={ANANYA_IMAGE} />
        </View>

        {/* Tilted stickers */}
        <View
          className="absolute z-20 border-2 border-krewe-ink bg-krewe-lime px-[13px] py-[9px]"
          style={{
            left: '6%',
            top: '35%',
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
          className="absolute z-20 border-2 border-krewe-ink bg-krewe-coral px-[13px] py-[9px]"
          style={{
            right: '4%',
            top: '54%',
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
          className="absolute bottom-[18px] z-20 border-2 border-krewe-ink bg-white px-[13px] py-[9px]"
          style={{
            left: '9%',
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
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[38px] leading-[40px] tracking-[-1.8px]'
              : 'text-[45px] leading-[46px] tracking-[-2.2px]'
          }
        >
          Find your{'\n'}
          <KreweText
            weight="extrabold"
            className={
              isCompact
                ? 'text-[38px] leading-[40px] tracking-[-1.8px] text-krewe-violet'
                : 'text-[45px] leading-[46px] tracking-[-2.2px] text-krewe-violet'
            }
          >
            people.
          </KreweText>
        </KreweText>
        <KreweText className="mb-6 mt-[18px] text-[14px] leading-[22px] text-krewe-muted">
          Discover creators. Share your work.{'\n'}One profile does both.
        </KreweText>
        <PrimaryButton to="login">Get started</PrimaryButton>
        <KreweText
          className="mt-3.5 text-center text-[11px] text-[#8A8698]"
          style={{ lineHeight: 16 }}
        >
          By continuing, you agree to our Terms & Privacy Policy.
        </KreweText>
      </View>
    </KreweShell>
  );
}
