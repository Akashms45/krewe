import { Pressable, View } from 'react-native';
import { KreweHeader, KreweShell, KreweText } from '@/components/krewe';

import { showToast, unblockUser, useAppDispatch, useAppSelector } from '@/store';

export function BlockedUsersScreen() {
  const dispatch = useAppDispatch();
  const blockedUsers = useAppSelector((state) => state.krewe.blockedUsers);

  return (
    <KreweShell>
      <KreweHeader title="Blocked users" />
      <KreweText className="mx-6 mb-5 mt-1 text-[10px] leading-[15px] text-krewe-muted2">
        Blocked people can’t see your profile, posts or message you.
      </KreweText>
      {blockedUsers.length === 0 ? (
        <View className="mx-6 items-center rounded-[18px] bg-white p-8">
          <KreweText weight="bold" className="text-[11px] text-krewe-muted2">
            No blocked users.
          </KreweText>
        </View>
      ) : (
        <View className="gap-2.5 px-6">
          {blockedUsers.map((user) => (
            <View key={user.id} className="flex-row items-center rounded-[18px] bg-white p-3">
              <View className="h-[43px] w-[43px] items-center justify-center rounded-[14px] bg-krewe-violetSoft">
                <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
                  {user.initials}
                </KreweText>
              </View>
              <View className="ml-2.5 flex-1">
                <KreweText weight="extrabold" className="text-[10px]">
                  {user.name}
                </KreweText>
                <KreweText className="mt-1 text-[8px] text-[#888394]">{user.handle}</KreweText>
              </View>
              <Pressable
                onPress={() => {
                  dispatch(unblockUser(user.id));
                  dispatch(showToast({ message: `Unblocked ${user.name}`, tone: 'info' }));
                }}
                className="min-h-[38px] justify-center rounded-full border border-[#D9D4E1] bg-white px-[13px]"
              >
                <KreweText weight="extrabold" className="text-[9px]">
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
