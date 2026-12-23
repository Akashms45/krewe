import { Image, Pressable, View } from 'react-native';

import { KreweIcon, KreweShell, KreweText } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { selectThread, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function DashboardScreen() {
  const dispatch = useAppDispatch();
  const profileViews = useAppSelector((state) => state.krewe.profileViews);
  const threads = useAppSelector((state) => state.krewe.threads);
  const savedCount = useAppSelector(
    (state) => state.krewe.savedCreatorIds.length + state.krewe.savedPostIds.length,
  );
  const publishedPosts = useAppSelector((state) =>
    state.krewe.posts.filter((p) => p.status === 'published'),
  );
  const unreadNotices = useAppSelector(
    (state) => state.krewe.notifications.filter((n) => n.unread).length,
  );

  const unreadEnquiries = threads.filter((t) => t.unread).length;
  const totalViews = publishedPosts.reduce((sum, p) => sum + p.views, 0);

  return (
    <KreweShell nav active="my-profile">
      <View className="flex-row items-center justify-between px-6 pb-[17px] pt-3.5">
        <View>
          <KreweText className="text-[11px] text-krewe-muted2">My space</KreweText>
          <KreweText weight="extrabold" className="mt-0.5 text-[27px] tracking-[-1.2px]">
            Here’s your pulse.
          </KreweText>
        </View>
        <Pressable
          onPress={() => goToScreen('notifications')}
          className="relative h-11 w-11 items-center justify-center rounded-full bg-white"
        >
          <KreweIcon name="bell" size={20} />
          {unreadNotices > 0 ? (
            <View className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-krewe-violet" />
          ) : null}
        </Pressable>
      </View>

      <View className="gap-2.5 px-6">
        <View className="h-[145px] justify-center rounded-[22px] bg-krewe-violet p-4">
          <KreweText weight="extrabold" className="text-[7px] tracking-[0.8px] text-white/70">
            PROFILE VIEWS · 7 DAYS
          </KreweText>
          <KreweText weight="extrabold" className="my-2 text-[46px] leading-[50px] text-white">
            {profileViews.toLocaleString('en-IN')}
          </KreweText>
          <KreweText className="text-[8px] text-white/70">↑ 18% this week</KreweText>
        </View>

        <View className="flex-row gap-2.5">
          <Pressable
            onPress={() => goToScreen('inbox')}
            className="h-[116px] flex-1 justify-center rounded-[22px] border border-[#E8E4EC] bg-white p-3.5"
          >
            <KreweText weight="extrabold" className="text-[7px] tracking-[0.8px] text-krewe-muted2">
              ENQUIRIES
            </KreweText>
            <KreweText weight="extrabold" className="my-2 text-[29px]">
              {String(threads.length).padStart(2, '0')}
            </KreweText>
            <KreweText className="text-[8px] text-krewe-muted2">{unreadEnquiries} unread</KreweText>
          </Pressable>

          <Pressable
            onPress={() => goToScreen('saved')}
            className="h-[116px] flex-1 justify-center rounded-[22px] border border-[#E8E4EC] bg-white p-3.5"
          >
            <KreweText weight="extrabold" className="text-[7px] tracking-[0.8px] text-krewe-muted2">
              SAVES
            </KreweText>
            <KreweText weight="extrabold" className="my-2 text-[29px]">
              {savedCount}
            </KreweText>
            <KreweText className="text-[8px] text-krewe-muted2">Live bookmarks</KreweText>
          </Pressable>
        </View>
      </View>

      <View className="flex-row items-center justify-between px-6 pb-3 pt-[22px]">
        <KreweText weight="extrabold" className="text-[17px] tracking-[-0.4px]">
          New enquiries
        </KreweText>
        <Pressable onPress={() => goToScreen('inbox')}>
          <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
            View all
          </KreweText>
        </Pressable>
      </View>

      {threads.slice(0, 2).map((item) => (
        <Pressable
          key={item.id}
          onPress={() => {
            dispatch(selectThread(item.id));
            goToScreen('chat');
          }}
          className="mx-6 mb-[9px] min-h-[68px] flex-row items-center rounded-[18px] bg-white p-[11px]"
        >
          <View
            className="h-[43px] w-[43px] items-center justify-center rounded-[14px]"
            style={{ backgroundColor: item.bg }}
          >
            <KreweText weight="extrabold" className="text-[10px]" style={{ color: item.fg }}>
              {item.initials}
            </KreweText>
          </View>
          <View className="ml-[11px] flex-1">
            <KreweText weight="extrabold" className="text-[11px]">
              {item.name}
            </KreweText>
            <KreweText className="mt-1 text-[8px] text-krewe-muted2" numberOfLines={1}>
              {item.contextMeta}
            </KreweText>
          </View>
          <KreweText className="text-[8px] text-krewe-muted4">{item.lastTime}</KreweText>
        </Pressable>
      ))}

      <View className="flex-row items-center justify-between px-6 pb-3 pt-[22px]">
        <KreweText weight="extrabold" className="text-[17px] tracking-[-0.4px]">
          Your content
        </KreweText>
        <Pressable onPress={() => goToScreen('my-content')}>
          <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
            Manage
          </KreweText>
        </Pressable>
      </View>

      <View className="mx-6 flex-row items-center rounded-[20px] bg-white p-2.5">
        <Image
          source={ANANYA_IMAGE}
          style={{ width: 55, height: 55, borderRadius: 13 }}
          resizeMode="cover"
        />
        <View className="ml-2.5 flex-1 gap-1">
          <KreweText weight="extrabold" className="text-[10px]">
            {publishedPosts.length} posts live
          </KreweText>
          <KreweText className="text-[8px] text-krewe-muted2">
            {(totalViews / 1000).toFixed(1)}k views this week
          </KreweText>
        </View>
        <Pressable
          onPress={() => goToScreen('upload')}
          className="h-[38px] w-[38px] items-center justify-center rounded-full bg-krewe-ink"
        >
          <KreweIcon name="plus" size={18} color={kreweColors.white} />
        </Pressable>
      </View>
    </KreweShell>
  );
}
