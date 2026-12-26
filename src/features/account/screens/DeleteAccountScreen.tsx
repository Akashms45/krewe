import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import { logout, showToast, useAppDispatch } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function DeleteAccountScreen() {
  const dispatch = useAppDispatch();
  const [confirming, setConfirming] = useState(false);

  return (
    <KreweShell
      stickyFooter={
        <View>
          {confirming ? (
            <View className="mb-3 rounded-[18px] bg-krewe-dangerBg p-3">
              <KreweText weight="bold" className="text-center text-[10px] text-krewe-danger">
                Tap again to confirm permanent deletion (demo resets session).
              </KreweText>
            </View>
          ) : null}
          <Pressable
            onPress={() => {
              if (!confirming) {
                setConfirming(true);
                return;
              }
              dispatch(logout());
              dispatch(showToast({ message: 'Account deletion scheduled (demo)', tone: 'error' }));
              goToScreen('welcome');
            }}
            className="min-h-[54px] w-full items-center justify-center rounded-full bg-krewe-danger"
          >
            <KreweText weight="extrabold" className="text-[11px] text-white">
              {confirming ? 'Confirm delete account' : 'Delete my account'}
            </KreweText>
          </Pressable>
          <Pressable
            onPress={() => {
              setConfirming(false);
              goToScreen('settings');
            }}
            className="mt-[13px] items-center py-1"
          >
            <KreweText weight="extrabold" className="text-[10px]">
              Keep my account
            </KreweText>
          </Pressable>
        </View>
      }
    >
      <KreweHeader title="Delete account" />
      <View
        className="mx-auto mb-6 mt-[30px] h-[75px] w-[75px] items-center justify-center rounded-[25px] bg-krewe-dangerBg"
        style={{ transform: [{ rotate: '-5deg' }] }}
      >
        <KreweIcon name="x" size={32} color={kreweColors.danger} />
      </View>

      <View className="items-center px-[30px]">
        <KreweText weight="extrabold" className="text-[34px]">
          Before you go.
        </KreweText>
        <KreweText className="mt-2 text-center text-[11px] leading-[21px] text-krewe-muted">
          Deleting your account is permanent. Your profile, posts, messages and saved items will be
          removed after 30 days.
        </KreweText>
      </View>

      <View className="mx-6 mt-[22px] rounded-[22px] bg-white p-[17px]">
        <KreweText weight="extrabold" className="mb-[11px] text-[11px]">
          You won’t be able to:
        </KreweText>
        {[
          'Access active enquiries',
          'Restore your creator profile',
          'Recover your content or reviews',
        ].map((line) => (
          <View key={line} className="flex-row items-center gap-2 py-2">
            <View className="shrink-0">
              <KreweIcon name="x" size={15} color={kreweColors.danger} />
            </View>
            <KreweText
              className="min-w-0 flex-1 text-[12px] text-krewe-muted"
              style={{ lineHeight: 17 }}
            >
              {line}
            </KreweText>
          </View>
        ))}
      </View>
    </KreweShell>
  );
}
