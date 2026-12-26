import { Pressable, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweShell, KreweText, ToggleRow } from '@/components/krewe';

import { logout, showToast, updateSettings, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function SettingsScreen() {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.krewe.settings);
  const phone = useAppSelector((state) => state.krewe.phone);

  const languages: ('English' | 'Hindi' | 'Tamil' | 'Kannada')[] = [
    'English',
    'Hindi',
    'Tamil',
    'Kannada',
  ];

  const cycleLanguage = () => {
    const nextIdx = (languages.indexOf(settings.language) + 1) % languages.length;
    const nextLang = languages[nextIdx] ?? 'English';
    dispatch(updateSettings({ language: nextLang }));
    dispatch(showToast({ message: `Language set to ${nextLang}`, tone: 'info' }));
  };

  return (
    <KreweShell>
      <KreweHeader title="Settings" />

      <View className="mx-6 mb-5 mt-2">
        <KreweText
          weight="extrabold"
          className="mb-[7px] ml-[3px] text-[10px] tracking-[1px] text-[#9893A4]"
        >
          PREFERENCES
        </KreweText>
        <View className="overflow-hidden rounded-[18px] bg-white">
          <ToggleRow
            label="Push notifications"
            subtitle="Enquiries, saves and replies"
            value={settings.notificationsEnabled}
            onValueChange={(value) => dispatch(updateSettings({ notificationsEnabled: value }))}
          />
          <Pressable
            onPress={cycleLanguage}
            className="min-h-[56px] flex-row items-center justify-between gap-2 border-b border-krewe-lineLight px-4 py-2 active:opacity-75"
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px]"
              style={{ lineHeight: 18 }}
            >
              Language · {settings.language}
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
          <ToggleRow
            label="Visible in discovery"
            subtitle="Let brands find your profile"
            value={settings.discoverable}
            onValueChange={(value) => dispatch(updateSettings({ discoverable: value }))}
            borderBottom={false}
          />
        </View>
      </View>

      <View className="mx-6 mb-5">
        <KreweText
          weight="extrabold"
          className="mb-2 ml-1 text-[10px] tracking-[1px] text-[#9893A4]"
        >
          PRIVACY & SAFETY
        </KreweText>
        <View className="overflow-hidden rounded-[18px] bg-white">
          <ToggleRow
            label="Private contact details"
            value={settings.privacyPrivate}
            onValueChange={(value) => dispatch(updateSettings({ privacyPrivate: value }))}
          />
          <Pressable
            onPress={() => goToScreen('blocked')}
            className="min-h-[56px] flex-row items-center justify-between gap-2 border-b border-krewe-lineLight px-4 py-2 active:opacity-75"
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px]"
              style={{ lineHeight: 18 }}
            >
              Blocked users
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
          <Pressable
            onPress={() => goToScreen('report')}
            className="min-h-[56px] flex-row items-center justify-between gap-2 px-4 py-2 active:opacity-75"
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px]"
              style={{ lineHeight: 18 }}
            >
              Report a problem
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
        </View>
      </View>

      <View className="mx-6 mb-5">
        <KreweText
          weight="extrabold"
          className="mb-2 ml-1 text-[10px] tracking-[1px] text-[#9893A4]"
        >
          ACCOUNT
        </KreweText>
        <View className="overflow-hidden rounded-[18px] bg-white">
          <Pressable
            onPress={() => goToScreen('login')}
            className="min-h-[56px] flex-row items-center justify-between gap-2 border-b border-krewe-lineLight px-4 py-2 active:opacity-75"
          >
            <View className="min-w-0 flex-1 pr-2">
              <KreweText weight="bold" className="text-[13px]" style={{ lineHeight: 18 }}>
                Mobile number
              </KreweText>
              <KreweText className="mt-0.5 text-[11px] text-krewe-muted2" numberOfLines={1}>
                +91 {phone}
              </KreweText>
            </View>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} />
            </View>
          </Pressable>
          <Pressable
            onPress={() => goToScreen('delete')}
            className="min-h-[56px] flex-row items-center justify-between gap-2 px-4 py-2 active:opacity-75"
          >
            <KreweText
              weight="bold"
              className="min-w-0 flex-1 pr-2 text-[13px] text-krewe-danger"
              style={{ lineHeight: 18 }}
            >
              Delete account
            </KreweText>
            <View className="shrink-0">
              <KreweIcon name="chevron" size={18} color={kreweColors.danger} />
            </View>
          </Pressable>
        </View>
      </View>

      <Pressable
        onPress={() => {
          dispatch(logout());
          dispatch(showToast({ message: 'Logged out', tone: 'info' }));
          goToScreen('login');
        }}
        className="mx-6 mt-1 min-h-[54px] items-center justify-center rounded-full bg-krewe-dangerBg active:opacity-85"
      >
        <KreweText weight="extrabold" className="text-[13px] text-krewe-danger">
          Log out
        </KreweText>
      </Pressable>

      <KreweText className="mt-3 text-center text-[11px] text-krewe-muted5">
        krewe. version 1.0
      </KreweText>
    </KreweShell>
  );
}
