import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { KreweHeader, KreweShell, KreweText, SegmentedControl } from '@/components/krewe';

import { selectThread, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function InboxScreen() {
  const dispatch = useAppDispatch();
  const [tab, setTab] = useState(0);
  const threads = useAppSelector((state) => state.krewe.threads);

  const unreadCount = threads.filter((t) => t.unread).length;
  const visibleThreads =
    tab === 0
      ? threads
      : tab === 1
        ? threads.filter((t) => t.status === 'enquiry')
        : threads.filter((t) => t.status === 'active');

  return (
    <KreweShell nav active="inbox">
      <KreweHeader
        title="Inbox"
        back={false}
        action={
          <View className="rounded-full bg-krewe-violetSoft px-[9px] py-1.5">
            <KreweText weight="extrabold" className="text-[11px] text-krewe-violet">
              {unreadCount} new
            </KreweText>
          </View>
        }
      />

      <SegmentedControl
        options={['All', 'Enquiries', 'Active']}
        activeIndex={tab}
        onChange={setTab}
      />

      {visibleThreads.map((item) => {
        const lastMsg = item.messages[item.messages.length - 1];
        return (
          <Pressable
            key={item.id}
            onPress={() => {
              dispatch(selectThread(item.id));
              goToScreen('chat');
            }}
            className="mx-6 min-h-[78px] flex-row items-center gap-3 border-b border-[#E6E2EB] py-3 active:opacity-75"
          >
            <View
              className="h-11 w-11 shrink-0 items-center justify-center rounded-[14px]"
              style={{ backgroundColor: item.bg }}
            >
              <KreweText weight="extrabold" className="text-[12px]" style={{ color: item.fg }}>
                {item.initials}
              </KreweText>
            </View>
            <View className="min-w-0 flex-1 pr-2">
              <KreweText
                weight="extrabold"
                className="text-[13px]"
                style={{
                  lineHeight: 18,
                  color: item.unread ? kreweColors.violet : kreweColors.ink,
                }}
                numberOfLines={1}
              >
                {item.name}
              </KreweText>
              <KreweText
                className="mt-0.5 text-[12px] text-krewe-muted2"
                style={{ lineHeight: 16 }}
                numberOfLines={1}
              >
                {lastMsg?.text ?? item.contextMeta}
              </KreweText>
            </View>
            <View className="shrink-0 items-end">
              <KreweText className="text-[11px] text-krewe-muted4">{item.lastTime}</KreweText>
              {item.unread ? (
                <View className="mt-1.5 h-2 w-2 rounded-full bg-krewe-violet" />
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </KreweShell>
  );
}
