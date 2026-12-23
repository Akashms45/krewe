import { type ComponentRef, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, TextInput, type TextStyle, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import { sendMessage, showToast, useAppDispatch, useAppSelector } from '@/store';
import { fontFamily, kreweColors } from '@/theme';

export function ChatScreen() {
  const dispatch = useAppDispatch();
  const threads = useAppSelector((state) => state.krewe.threads);
  const activeThreadId = useAppSelector((state) => state.krewe.activeThreadId);
  const thread = threads.find((t) => t.id === activeThreadId) ?? threads[0]!;

  const [draft, setDraft] = useState('');
  const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    dispatch(sendMessage({ threadId: thread.id, text: trimmed }));
    setDraft('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  const handleAttach = () => {
    dispatch(
      sendMessage({
        threadId: thread.id,
        text: 'Campaign_brief.pdf',
        fileSize: '1.8 MB',
      }),
    );
    dispatch(showToast({ message: 'Attachment added', tone: 'info' }));
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <KreweShell
      scrollRef={scrollRef}
      stickyFooter={
        <View className="-mx-6 -mb-6 -mt-3 flex-row items-center gap-2 bg-white px-[18px] pb-5 pt-3">
          <Pressable
            onPress={handleAttach}
            accessibilityLabel="Attach file"
            className="h-11 w-11 items-center justify-center rounded-full bg-[#EEEBF3] active:opacity-80"
          >
            <KreweIcon name="plus" size={20} />
          </Pressable>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a message..."
            placeholderTextColor="#8F8A9E"
            onSubmitEditing={handleSend}
            returnKeyType="send"
            className="h-11 flex-1 rounded-full bg-krewe-inputBg px-[15px] text-[12px] text-krewe-ink"
            style={[
              { fontFamily: fontFamily.medium },
              Platform.select<TextStyle>({
                web: { outlineWidth: 0 } as unknown as TextStyle,
                default: {},
              }),
            ]}
          />
          <Pressable
            onPress={handleSend}
            disabled={!draft.trim()}
            className="h-11 w-11 items-center justify-center rounded-full bg-krewe-violet"
            style={{ opacity: draft.trim() ? 1 : 0.45 }}
          >
            <KreweIcon name="send" size={18} color={kreweColors.white} />
          </Pressable>
        </View>
      }
    >
      <KreweHeader
        title={thread.name}
        action={
          <View className="mr-2.5 h-[9px] w-[9px] rounded-full border-2 border-white bg-[#45C486]" />
        }
      />

      <View className="mx-6 flex-row items-center justify-between rounded-2xl bg-krewe-violetSoft px-3.5 py-[11px]">
        <KreweText weight="extrabold" className="text-[8px] text-krewe-violet">
          {thread.contextLabel}
        </KreweText>
        <KreweText weight="extrabold" className="text-[9px]">
          {thread.contextMeta}
        </KreweText>
      </View>

      <View className="gap-2.5 px-6 py-[18px]">
        <KreweText className="mb-1 self-center text-[8px] text-krewe-muted4">TODAY</KreweText>
        {thread.messages.map((msg) => (
          <View
            key={msg.id}
            className={`max-w-[78%] rounded-[17px] px-3.5 py-3 ${
              msg.mine
                ? 'self-end rounded-br-[4px] bg-krewe-violet'
                : 'self-start rounded-bl-[4px] border border-[#E6E2EC] bg-white'
            } ${msg.fileSize ? 'flex-row items-center gap-[18px]' : ''}`}
          >
            <KreweText
              className="text-[11px] leading-[16px]"
              style={{ color: msg.mine ? kreweColors.white : kreweColors.ink }}
            >
              {msg.text}
            </KreweText>
            {msg.fileSize ? (
              <KreweText className="text-[8px] text-white/70">{msg.fileSize}</KreweText>
            ) : null}
          </View>
        ))}
      </View>
    </KreweShell>
  );
}
