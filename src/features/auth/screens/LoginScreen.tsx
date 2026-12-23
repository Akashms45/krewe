import { useState } from 'react';
import { Platform, Pressable, TextInput, type TextStyle, View } from 'react-native';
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
  const storedPhone = useAppSelector((state) => state.krewe.phone);
  const [phoneInput, setPhoneInput] = useState(storedPhone);

  const handleSendOtp = () => {
    if (phoneInput.trim()) {
      dispatch(setPhone(phoneInput.trim()));
    }
    dispatch(setExpectedOtp('482016'));
    dispatch(showToast({ message: 'OTP sent!', tone: 'info' }));
    goToScreen('otp');
  };

  return (
    <KreweShell>
      <KreweHeader title="" />
      <View className="px-6 pb-7 pt-[34px]">
        <Eyebrow>WELCOME TO KREWE</Eyebrow>
        <KreweText weight="extrabold" className="text-[40px] leading-[41px] tracking-[-1.9px]">
          Let’s start with{'\n'}your number.
        </KreweText>
        <KreweText className="mt-[17px] text-[13px] leading-[21px] text-krewe-muted">
          We’ll send you a one-time code. No passwords to remember.
        </KreweText>
      </View>

      <View className="gap-3.5 px-6">
        <View
          className="h-[58px] flex-row items-center rounded-[18px] bg-white px-4"
          style={{
            borderWidth: 0,
            shadowColor: kreweColors.ink,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 1,
          }}
        >
          <View className="border-r border-[#DDD8E5] pr-[13px]">
            <KreweText weight="bold" className="text-[14px]">
              +91
            </KreweText>
          </View>
          <TextInput
            value={phoneInput}
            onChangeText={setPhoneInput}
            keyboardType="phone-pad"
            maxLength={14}
            placeholder="98765 43210"
            placeholderTextColor="#9C97A9"
            selectionColor={kreweColors.violet}
            underlineColorAndroid="transparent"
            onSubmitEditing={handleSendOtp}
            accessibilityLabel="Mobile number"
            className="ml-[13px] flex-1 p-0 text-[15px] text-krewe-ink"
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

        <PrimaryButton onPress={handleSendOtp}>Send OTP</PrimaryButton>

        <View className="flex-row items-center justify-center gap-2.5 py-1">
          <View className="h-px flex-1 bg-krewe-line" />
          <KreweText className="text-[10px] text-[#9893A5]">OR</KreweText>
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
