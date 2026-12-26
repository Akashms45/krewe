import { Pressable, View } from 'react-native';
import { KreweHeader, KreweShell, KreweText } from '@/components/krewe';

import { showToast, unblockUser, useAppDispatch, useAppSelector } from '@/store';

export function BlockedUsersScreen() {
  const dispatch = useAppDispatch();
  const blockedUsers = useAppSelector((state) => state.krewe.blockedUsers);

  return (
    <KreweShell>
      <KreweHeader title="Blocked users" />
      <KreweText className="mx-6 mb-5 mt-1 text-[13px] leading-[20px] text-krewe-muted2">
        Blocked people can’t see your profile, posts or message you.
      </KreweText>
      {blockedUsers.length === 0 ? (
        <View className="mx-6 items-center rounded-[18px] bg-white p-8">
          <KreweText weight="bold" className="text-[13px] text-krewe-muted2">
            No blocked users.
          </KreweText>
        </View>
      ) : (
        <View className="gap-2.5 px-6">
          {blockedUsers.map((user) => (
            <View key={user.id} className="flex-row items-center rounded-[18px] bg-white p-3.5">
              <View className="h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-krewe-violetSoft">
                <KreweText weight="extrabold" className="text-[12px] text-krewe-violet">
                  {user.initials}
                </KreweText>
              </View>
              <View className="ml-3 min-w-0 flex-1 pr-2">
                <KreweText
                  weight="extrabold"
                  className="text-[13px]"
                  style={{ lineHeight: 18 }}
                  numberOfLines={1}
                >
                  {user.name}
                </KreweText>
                <KreweText className="mt-0.5 text-[11px] text-[#888394]" numberOfLines={1}>
                  {user.handle}
                </KreweText>
              </View>
              <Pressable
                onPress={() => {
                  dispatch(unblockUser(user.id));
                  dispatch(showToast({ message: `Unblocked ${user.name}`, tone: 'info' }));
                }}
                className="min-h-[40px] shrink-0 justify-center rounded-full border border-[#D9D4E1] bg-white px-4 active:opacity-80"
              >
                <KreweText weight="extrabold" className="text-[12px]">
                  Unblock
                </KreweText>
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </KreweShell>
  );
}
