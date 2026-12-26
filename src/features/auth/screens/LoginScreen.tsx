import { useState } from 'react';
import {
  Platform,
  Pressable,
  TextInput,
  type TextStyle,
  useWindowDimensions,
  View,
} from 'react-native';

import { Eyebrow, KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import {
  setAuthenticated,
  setExpectedOtp,
  setPhone,
  showToast,
  useAppDispatch,
  useAppSelector,
} from '@/store';
import { fontFamily, kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

const noWebOutline = Platform.select<TextStyle>({
  web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
  default: {},
});

export function LoginScreen() {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isCompact = width < 360;
  const storedPhone = useAppSelector((state) => state.krewe.phone);
  const [phoneInput, setPhoneInput] = useState(storedPhone);
  const [error, setError] = useState('');

  const handleChangePhone = (raw: string) => {
    const cleaned = raw.replace(/[^\d\s]/g, '');
    setPhoneInput(cleaned);
    if (error) setError('');
  };

  const handleSendOtp = () => {
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    dispatch(setPhone(phoneInput.trim()));
    dispatch(setExpectedOtp('123456'));
    dispatch(showToast({ message: 'OTP sent: 123456', tone: 'info' }));
    goToScreen('otp');
  };

  return (
    <KreweShell>
      <KreweHeader title="" />
      <View className="px-6 pb-7 pt-8">
        <Eyebrow>WELCOME TO KREWE</Eyebrow>
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[34px] leading-[36px] tracking-[-1.6px]'
              : 'text-[40px] leading-[42px] tracking-[-1.9px]'
          }
        >
          Let’s start with{'\n'}your number.
        </KreweText>
        <KreweText className="mt-4 text-[13px] leading-[21px] text-krewe-muted">
          We’ll send you a one-time code. No passwords to remember.
        </KreweText>
      </View>

      <View className="gap-3.5 px-6">
        <View>
          <View
            className="h-[58px] flex-row items-center rounded-[18px] px-4"
            style={{
              borderWidth: 0,
              backgroundColor: error ? '#FFF4F6' : kreweColors.white,
              shadowColor: kreweColors.ink,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 1,
            }}
          >
            <View className="shrink-0 border-r border-[#DDD8E5] pr-[13px]">
              <KreweText weight="bold" className="text-[14px]">
                +91
              </KreweText>
            </View>
            <TextInput
              value={phoneInput}
              onChangeText={handleChangePhone}
              keyboardType="phone-pad"
              maxLength={12}
              placeholder="98765 43210"
              placeholderTextColor="#9C97A9"
              selectionColor={kreweColors.violet}
              underlineColorAndroid="transparent"
              onSubmitEditing={handleSendOtp}
              returnKeyType="done"
              accessibilityLabel="Mobile number"
              className="ml-[13px] min-w-0 flex-1 p-0 text-[15px] text-krewe-ink"
              style={[
                {
                  fontFamily: fontFamily.bold,
                  borderWidth: 0,
                  backgroundColor: 'transparent',
                },
                noWebOutline,
              ]}
            />
          </View>
          {error ? (
            <KreweText
              weight="semibold"
              className="ml-2 mt-1.5 text-[11px] text-krewe-danger"
              style={{ lineHeight: 15 }}
            >
              {error}
            </KreweText>
          ) : null}
        </View>

        <PrimaryButton onPress={handleSendOtp}>Send OTP</PrimaryButton>

        <View className="flex-row items-center justify-center gap-2.5 py-1">
          <View className="h-px flex-1 bg-krewe-line" />
          <KreweText className="text-[11px] text-[#9893A5]">OR</KreweText>
          <View className="h-px flex-1 bg-krewe-line" />
        </View>

        <Pressable
          onPress={() => {
            dispatch(setAuthenticated(true));
            dispatch(showToast({ message: 'Signed in with Google' }));
            goToScreen('choose');
          }}
          className="min-h-[54px] items-center justify-center rounded-full border-[1.5px] border-krewe-lineStrong bg-white active:opacity-80"
        >
          <KreweText weight="bold" className="text-[14px]">
            Continue with Google
          </KreweText>
        </Pressable>
      </View>
    </KreweShell>
  );
}
