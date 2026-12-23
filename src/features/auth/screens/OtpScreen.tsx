import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, TextInput, type TextStyle, View } from 'react-native';
import { Eyebrow, KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';

import { setAuthenticated, showToast, useAppDispatch, useAppSelector } from '@/store';
import { fontFamily, kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

const noWebOutline = Platform.select<TextStyle>({
  web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
  default: {},
});

export function OtpScreen() {
  const dispatch = useAppDispatch();
  const phone = useAppSelector((state) => state.krewe.phone);
  const expectedOtp = useAppSelector((state) => state.krewe.expectedOtp);

  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(24);
  const inputRefs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChangeDigit = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < 6; i += 1) {
        next[i] = cleaned[i] ?? '';
      }
      setDigits(next);
      const focusIdx = Math.min(cleaned.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    dispatch(setAuthenticated(true));
    dispatch(showToast({ message: 'Phone verified!' }));
    goToScreen('choose');
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(30);
    setDigits(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    dispatch(showToast({ message: `New code sent: ${expectedOtp}`, tone: 'info' }));
  };

  return (
    <KreweShell
      stickyFooter={<PrimaryButton onPress={handleVerify}>Verify & continue</PrimaryButton>}
    >
      <KreweHeader title="" />
      <View className="px-6 pb-7 pt-[34px]">
        <Eyebrow>CHECK YOUR PHONE</Eyebrow>
        <KreweText weight="extrabold" className="text-[40px] leading-[41px] tracking-[-1.9px]">
          Enter the{'\n'}6-digit code.
        </KreweText>
        <View className="mt-[17px] flex-row items-center gap-1">
          <KreweText className="text-[13px] text-krewe-muted">Sent to +91 {phone}.</KreweText>
          <Pressable onPress={() => goToScreen('login')}>
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Change
            </KreweText>
          </Pressable>
        </View>
      </View>

      <View className="flex-row gap-2 px-6 py-2">
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;

          return (
            <View
              key={index}
              className="h-[56px] flex-1 items-center justify-center rounded-[15px]"
              style={{
                borderWidth: 0,
                backgroundColor: isFocused || digit ? '#F1ECFF' : kreweColors.white,
                shadowColor: kreweColors.ink,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 1,
              }}
            >
              <TextInput
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                value={digit}
                onChangeText={(text) => handleChangeDigit(index, text)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex((prev) => (prev === index ? null : prev))}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                }}
                keyboardType="number-pad"
                maxLength={6}
                selectTextOnFocus
                selectionColor={kreweColors.violet}
                underlineColorAndroid="transparent"
                accessibilityLabel={`OTP digit ${index + 1}`}
                className="h-full w-full p-0 text-center text-[19px] text-krewe-ink"
                style={[
                  {
                    fontFamily: fontFamily.extrabold,
                    borderWidth: 0,
                    backgroundColor: 'transparent',
                  },
                  noWebOutline,
                ]}
              />
            </View>
          );
        })}
      </View>

      <Pressable onPress={handleResend} disabled={secondsLeft > 0} className="mt-5 items-center">
        <KreweText
          weight={secondsLeft === 0 ? 'extrabold' : 'regular'}
          className="text-[11px]"
          style={{ color: secondsLeft === 0 ? kreweColors.violet : '#8C879B' }}
        >
          {secondsLeft > 0
            ? `Resend code in 00:${String(secondsLeft).padStart(2, '0')}`
            : 'Resend code'}
        </KreweText>
      </Pressable>
    </KreweShell>
  );
}
