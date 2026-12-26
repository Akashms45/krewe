import { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  TextInput,
  type TextStyle,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { Eyebrow, KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { setAuthenticated, showToast, useAppDispatch, useAppSelector } from '@/store';
import { fontFamily, kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

const noWebOutline = Platform.select<TextStyle>({
  web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
  default: {},
});

const smoothBoxTransition = Platform.select<ViewStyle>({
  web: {
    transitionProperty: 'background-color, box-shadow',
    transitionDuration: '120ms',
    transitionTimingFunction: 'ease-out',
  } as unknown as ViewStyle,
  default: {},
});

const OTP_LENGTH = 6;

export function OtpScreen() {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isCompact = width < 360;
  const phone = useAppSelector((state) => state.krewe.phone);
  const expectedOtp = useAppSelector((state) => state.krewe.expectedOtp);

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(24);
  const inputRefs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);
  const skipNextChangeRef = useRef(false);

  const focusBox = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(OTP_LENGTH - 1, nextIndex));
    setFocusedIndex(clamped);
    inputRefs.current[clamped]?.focus();
  };

  useEffect(() => {
    const focusTimer = setTimeout(() => {
      setFocusedIndex(0);
      inputRefs.current[0]?.focus();
    }, 180);
    return () => clearTimeout(focusTimer);
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChangeDigit = (index: number, raw: string) => {
    if (skipNextChangeRef.current) {
      skipNextChangeRef.current = false;
      if (!raw) return;
    }

    if (error) setError('');
    const cleaned = raw.replace(/\D/g, '');

    // User cleared current box
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Handle full/partial paste (e.g. "123456")
    if (cleaned.length > 2) {
      const next = Array(OTP_LENGTH).fill('');
      for (let i = 0; i < OTP_LENGTH; i += 1) {
        next[i] = cleaned[i] ?? '';
      }
      setDigits(next);
      const focusIdx = Math.min(cleaned.length, OTP_LENGTH) - 1;
      focusBox(focusIdx);
      return;
    }

    // Single digit typed (or replacing an existing digit smoothly)
    const char = cleaned.slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      focusBox(index + 1);
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key !== 'Backspace') return;

    if (error) setError('');

    if (digits[index]) {
      // Clear current digit smoothly without jumping unexpectedly
      skipNextChangeRef.current = Platform.OS === 'web';
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Current box is already empty: step back AND clear the previous box immediately
    if (index > 0) {
      setDigits((prev) => {
        const next = [...prev];
        next[index - 1] = '';
        return next;
      });
      focusBox(index - 1);
    }
  };

  const handleVerify = () => {
    const code = digits.join('');
    if (code.length < OTP_LENGTH) {
      setError('Please enter all 6 digits.');
      return;
    }
    if (code !== expectedOtp) {
      setError(`Invalid code. Enter ${expectedOtp} to continue.`);
      return;
    }
    setError('');
    dispatch(setAuthenticated(true));
    dispatch(showToast({ message: 'Phone verified!' }));
    goToScreen('choose');
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(30);
    setDigits(Array(OTP_LENGTH).fill(''));
    setError('');
    focusBox(0);
    dispatch(showToast({ message: `New code sent: ${expectedOtp}`, tone: 'info' }));
  };

  return (
    <KreweShell
      stickyFooter={<PrimaryButton onPress={handleVerify}>Verify & continue</PrimaryButton>}
    >
      <KreweHeader title="" />
      <View className="px-6 pb-7 pt-8">
        <Eyebrow>CHECK YOUR PHONE</Eyebrow>
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[34px] leading-[36px] tracking-[-1.6px]'
              : 'text-[40px] leading-[42px] tracking-[-1.9px]'
          }
        >
          Enter the{'\n'}6-digit code.
        </KreweText>
        <View className="mt-4 flex-row flex-wrap items-center gap-x-1 gap-y-0.5">
          <KreweText className="text-[13px] text-krewe-muted">Sent to +91 {phone}.</KreweText>
          <Pressable onPress={() => goToScreen('login')}>
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Change
            </KreweText>
          </Pressable>
        </View>
      </View>

      <View className={isCompact ? 'flex-row gap-1.5 px-5 py-2' : 'flex-row gap-2 px-6 py-2'}>
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;

          return (
            <View
              key={index}
              className="flex-1 items-center justify-center rounded-[15px]"
              style={[
                {
                  height: isCompact ? 50 : 56,
                  borderWidth: 0,
                  backgroundColor: error
                    ? '#FFF4F6'
                    : isFocused
                      ? '#EAE2FF'
                      : digit
                        ? '#F4F1FC'
                        : kreweColors.white,
                  shadowColor: isFocused ? kreweColors.violet : kreweColors.ink,
                  shadowOffset: { width: 0, height: isFocused ? 4 : 2 },
                  shadowOpacity: isFocused ? 0.14 : 0.05,
                  shadowRadius: isFocused ? 10 : 8,
                  elevation: isFocused ? 2 : 1,
                },
                smoothBoxTransition,
              ]}
            >
              <TextInput
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                value={digit}
                onChangeText={(text) => handleChangeDigit(index, text)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex((prev) => (prev === index ? null : prev))}
                onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                maxLength={OTP_LENGTH}
                selectionColor={kreweColors.violet}
                underlineColorAndroid="transparent"
                onSubmitEditing={index === OTP_LENGTH - 1 ? handleVerify : undefined}
                accessibilityLabel={`OTP digit ${index + 1}`}
                className="h-full w-full p-0 text-center text-[20px] text-krewe-ink"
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

      {error ? (
        <KreweText
          weight="semibold"
          className="mt-2.5 text-center text-[12px] text-krewe-danger"
          style={{ lineHeight: 16 }}
        >
          {error}
        </KreweText>
      ) : null}

      <Pressable onPress={handleResend} disabled={secondsLeft > 0} className="mt-5 items-center">
        <KreweText
          weight={secondsLeft === 0 ? 'extrabold' : 'regular'}
          className="text-[12px]"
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
