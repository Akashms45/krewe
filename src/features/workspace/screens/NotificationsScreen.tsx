import { Pressable, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import {
  markAllNotificationsRead,
  markNotificationRead,
  showToast,
  useAppDispatch,
  useAppSelector,
} from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function NotificationsScreen() {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state) => state.krewe.notifications);
  const todayItems = notifications.filter((n) => n.group === 'TODAY');
  const weekItems = notifications.filter((n) => n.group === 'THIS WEEK');

  return (
    <KreweShell>
      <KreweHeader
        title="Notifications"
        action={
          <Pressable
            onPress={() => {
              dispatch(markAllNotificationsRead());
              dispatch(showToast({ message: 'All caught up!', tone: 'info' }));
            }}
          >
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Read all
            </KreweText>
          </Pressable>
        }
      />

      <View className="px-6">
        <KreweText weight="extrabold" className="mb-1 mt-4 text-[10px] text-[#8E899A]">
          TODAY
        </KreweText>

        {todayItems.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              dispatch(markNotificationRead(item.id));
              goToScreen(item.target);
            }}
            className="relative flex-row border-b border-[#E5E1EA] py-3.5"
          >
            <View className="h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] bg-krewe-violetSoft">
              <KreweIcon name={item.icon} size={19} color={kreweColors.violet} />
            </View>
            <View className="ml-3 min-w-0 flex-1 pr-4">
              <KreweText weight="extrabold" className="text-[13px]" style={{ lineHeight: 18 }}>
                {item.title}
              </KreweText>
              <KreweText className="my-1 text-[12px] leading-[17px] text-krewe-muted">
                {item.text}
              </KreweText>
              <KreweText className="text-[11px] text-krewe-muted4">{item.time}</KreweText>
            </View>
            {item.unread ? (
              <View className="absolute right-0 top-[18px] h-2 w-2 rounded-full bg-krewe-violet" />
            ) : null}
          </Pressable>
        ))}

        <KreweText weight="extrabold" className="mb-1 mt-5 text-[10px] text-[#8E899A]">
          THIS WEEK
        </KreweText>

        {weekItems.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              dispatch(markNotificationRead(item.id));
              goToScreen(item.target);
            }}
            className="flex-row border-b border-[#E5E1EA] py-3.5"
          >
            <View className="h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] bg-krewe-violetSoft">
              <KreweIcon name={item.icon} size={19} color={kreweColors.violet} />
            </View>
            <View className="ml-3 min-w-0 flex-1">
              <KreweText weight="extrabold" className="text-[13px]" style={{ lineHeight: 18 }}>
                {item.title}
              </KreweText>
              <KreweText className="my-1 text-[12px] leading-[17px] text-krewe-muted">
                {item.text}
              </KreweText>
              <KreweText className="text-[11px] text-krewe-muted4">{item.time}</KreweText>
            </View>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
