import { Pressable, View } from 'react-native';

import { KreweIcon, KreweImage, KreweShell, KreweText } from '@/components/krewe';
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
      <View className="flex-row items-center justify-between gap-3 px-6 pb-[17px] pt-3.5">
        <View className="min-w-0 flex-1">
          <KreweText className="text-[11px] text-krewe-muted2" numberOfLines={1}>
            My space
          </KreweText>
          <KreweText
            weight="extrabold"
            className="mt-0.5 text-[27px] tracking-[-1.2px]"
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            Here’s your pulse.
          </KreweText>
        </View>
        <Pressable
          onPress={() => goToScreen('notifications')}
          className="relative h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white"
        >
          <KreweIcon name="bell" size={20} />
          {unreadNotices > 0 ? (
            <View className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-krewe-violet" />
          ) : null}
        </Pressable>
      </View>

      <View className="gap-2.5 px-6">
        <View className="min-h-[142px] justify-center rounded-[22px] bg-krewe-violet p-4">
          <KreweText
            weight="extrabold"
            className="text-[10px] tracking-[0.8px] text-white/70"
            numberOfLines={1}
          >
            PROFILE VIEWS · 7 DAYS
          </KreweText>
          <KreweText
            weight="extrabold"
            className="my-2 text-[46px] leading-[50px] text-white"
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.72}
          >
            {profileViews.toLocaleString('en-IN')}
          </KreweText>
          <KreweText className="text-[10px] text-white/70">↑ 18% this week</KreweText>
        </View>

        <View className="flex-row gap-2.5">
          <Pressable
            onPress={() => goToScreen('inbox')}
            className="min-h-[116px] min-w-0 flex-1 justify-center rounded-[22px] border border-[#E8E4EC] bg-white p-3.5"
          >
            <KreweText
              weight="extrabold"
              className="text-[10px] tracking-[0.8px] text-krewe-muted2"
              numberOfLines={1}
            >
              ENQUIRIES
            </KreweText>
            <KreweText
              weight="extrabold"
              className="my-2 text-[29px]"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              {String(threads.length).padStart(2, '0')}
            </KreweText>
            <KreweText className="text-[10px] text-krewe-muted2" numberOfLines={1}>
              {unreadEnquiries} unread
            </KreweText>
          </Pressable>

          <Pressable
            onPress={() => goToScreen('saved')}
            className="min-h-[116px] min-w-0 flex-1 justify-center rounded-[22px] border border-[#E8E4EC] bg-white p-3.5"
          >
            <KreweText
              weight="extrabold"
              className="text-[10px] tracking-[0.8px] text-krewe-muted2"
              numberOfLines={1}
            >
              SAVES
            </KreweText>
            <KreweText
              weight="extrabold"
              className="my-2 text-[29px]"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              {savedCount}
            </KreweText>
            <KreweText className="text-[10px] text-krewe-muted2" numberOfLines={1}>
              Live bookmarks
            </KreweText>
          </Pressable>
        </View>
      </View>

      <View className="flex-row items-center justify-between gap-2 px-6 pb-3 pt-[22px]">
        <KreweText
          weight="extrabold"
          className="min-w-0 flex-1 text-[17px] tracking-[-0.4px]"
          numberOfLines={1}
        >
          New enquiries
        </KreweText>
        <Pressable onPress={() => goToScreen('inbox')} className="shrink-0">
          <KreweText weight="extrabold" className="text-[12px] text-krewe-violet">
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
          className="mx-6 mb-2.5 min-h-[72px] flex-row items-center rounded-[18px] bg-white px-3.5 py-3 active:opacity-85"
        >
          <View
            className="h-11 w-11 shrink-0 items-center justify-center rounded-[14px]"
            style={{ backgroundColor: item.bg }}
          >
            <KreweText weight="extrabold" className="text-[12px]" style={{ color: item.fg }}>
              {item.initials}
            </KreweText>
          </View>
          <View className="ml-3 min-w-0 flex-1 pr-2">
            <KreweText
              weight="extrabold"
              className="text-[13px]"
              style={{ lineHeight: 18 }}
              numberOfLines={1}
            >
              {item.name}
            </KreweText>
            <KreweText
              className="mt-0.5 text-[11px] text-krewe-muted2"
              style={{ lineHeight: 15 }}
              numberOfLines={1}
            >
              {item.contextMeta}
            </KreweText>
          </View>
          <KreweText className="shrink-0 text-[11px] text-krewe-muted4">{item.lastTime}</KreweText>
        </Pressable>
      ))}

      <View className="flex-row items-center justify-between gap-2 px-6 pb-3 pt-[22px]">
        <KreweText
          weight="extrabold"
          className="min-w-0 flex-1 text-[17px] tracking-[-0.4px]"
          numberOfLines={1}
        >
          Your content
        </KreweText>
        <Pressable onPress={() => goToScreen('my-content')} className="shrink-0">
          <KreweText weight="extrabold" className="text-[12px] text-krewe-violet">
            Manage
          </KreweText>
        </Pressable>
      </View>

      <View className="mx-6 flex-row items-center rounded-[20px] bg-white p-3">
        <KreweImage source={ANANYA_IMAGE} style={{ width: 56, height: 56, borderRadius: 14 }} />
        <View className="ml-3 min-w-0 flex-1 gap-0.5 pr-2">
          <KreweText
            weight="extrabold"
            className="text-[13px]"
            style={{ lineHeight: 18 }}
            numberOfLines={1}
          >
            {publishedPosts.length} posts live
          </KreweText>
          <KreweText
            className="text-[11px] text-krewe-muted2"
            style={{ lineHeight: 15 }}
            numberOfLines={1}
          >
            {(totalViews / 1000).toFixed(1)}k views this week
          </KreweText>
        </View>
        <Pressable
          onPress={() => goToScreen('upload')}
          accessibilityRole="button"
          accessibilityLabel="Upload post"
          className="h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krewe-ink active:opacity-85"
        >
          <KreweIcon name="plus" size={20} color={kreweColors.white} />
        </Pressable>
      </View>
    </KreweShell>
  );
}
