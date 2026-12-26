import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { type ComponentRef, useCallback, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, TextInput, type TextStyle, View } from 'react-native';

import { KreweHeader, KreweIcon, KreweImage, KreweShell, KreweText } from '@/components/krewe';
import { sendMessage, showToast, useAppDispatch, useAppSelector } from '@/store';
import { fontFamily, kreweColors } from '@/theme';

function formatBytes(bytes?: number | null): string | undefined {
  if (!bytes || bytes <= 0) return undefined;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface PendingAttachment {
  id: string;
  type: 'image' | 'video' | 'document';
  uri: string;
  name: string;
  fileSize?: string;
}

interface AttachOption {
  id: 'photo' | 'camera' | 'video' | 'document' | 'paste';
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const ATTACH_OPTIONS: AttachOption[] = [
  { id: 'photo', label: 'Photos', icon: 'images-outline' },
  { id: 'camera', label: 'Camera', icon: 'camera-outline' },
  { id: 'video', label: 'Videos', icon: 'videocam-outline' },
  { id: 'document', label: 'Documents', icon: 'document-text-outline' },
  { id: 'paste', label: 'Paste from clipboard', icon: 'clipboard-outline' },
];

let pendingSeq = 0;
function makePendingId(): string {
  pendingSeq += 1;
  return `att-${Date.now()}-${pendingSeq}`;
}

export function ChatScreen() {
  const dispatch = useAppDispatch();
  const threads = useAppSelector((state) => state.krewe.threads);
  const activeThreadId = useAppSelector((state) => state.krewe.activeThreadId);
  const thread = threads.find((t) => t.id === activeThreadId) ?? threads[0]!;

  const [draft, setDraft] = useState('');
  const [attachOpen, setAttachOpen] = useState(false);
  const [pending, setPending] = useState<PendingAttachment[]>([]);
  const scrollRef = useRef<ComponentRef<typeof ScrollView> | null>(null);

  const scrollToLatest = useCallback(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  }, []);

  const addPendingItems = useCallback(
    (items: Omit<PendingAttachment, 'id'>[]) => {
      if (items.length === 0) return;
      setPending((prev) => [...prev, ...items.map((item) => ({ ...item, id: makePendingId() }))]);
      scrollToLatest();
    },
    [scrollToLatest],
  );

  const removePendingItem = (id: string) => {
    setPending((prev) => prev.filter((item) => item.id !== id));
  };

  // Support pasting images, videos, or documents directly on web (Ctrl+V / Cmd+V).
  // Plain text continues pasting natively into the TextInput.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    const handleWindowPaste = (event: Event) => {
      const clipboardEvent = event as ClipboardEvent;
      const items = clipboardEvent.clipboardData?.items;
      if (!items || items.length === 0) return;

      const fileEntries: Omit<PendingAttachment, 'id'>[] = [];
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (!item || item.kind !== 'file') continue;
        const file = item.getAsFile();
        if (!file) continue;

        const uri = URL.createObjectURL(file);
        const type: PendingAttachment['type'] = file.type.startsWith('image/')
          ? 'image'
          : file.type.startsWith('video/')
            ? 'video'
            : 'document';
        const fallbackName =
          type === 'image' ? 'Pasted_image.png' : type === 'video' ? 'Pasted_video.mp4' : 'File';
        fileEntries.push({
          type,
          uri,
          name: file.name || fallbackName,
          fileSize: formatBytes(file.size),
        });
      }

      if (fileEntries.length > 0) {
        clipboardEvent.preventDefault();
        addPendingItems(fileEntries);
        dispatch(
          showToast({
            message:
              fileEntries.length === 1 ? 'Attachment pasted' : `${fileEntries.length} items pasted`,
            tone: 'info',
          }),
        );
      }
    };

    window.addEventListener('paste', handleWindowPaste);
    return () => window.removeEventListener('paste', handleWindowPaste);
  }, [addPendingItems, dispatch]);

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed && pending.length === 0) return;

    for (const item of pending) {
      dispatch(
        sendMessage({
          threadId: thread.id,
          text: item.name,
          fileSize: item.fileSize,
          attachmentType: item.type,
          attachmentUri: item.uri,
          attachmentName: item.name,
        }),
      );
    }

    if (trimmed) {
      dispatch(sendMessage({ threadId: thread.id, text: trimmed }));
    }

    setPending([]);
    setDraft('');
    setAttachOpen(false);
    scrollToLatest();
  };

  const handlePasteFromClipboard = async () => {
    try {
      const hasImage = await Clipboard.hasImageAsync();
      if (hasImage) {
        const image = await Clipboard.getImageAsync({ format: 'png' });
        if (image?.data) {
          addPendingItems([
            {
              type: 'image',
              uri: image.data,
              name: 'Pasted_image.png',
            },
          ]);
          dispatch(showToast({ message: 'Image pasted from clipboard', tone: 'info' }));
          return;
        }
      }

      const text = await Clipboard.getStringAsync();
      if (text && text.trim()) {
        setDraft((prev) => (prev ? `${prev}${text}` : text));
        dispatch(showToast({ message: 'Text pasted', tone: 'info' }));
        return;
      }

      dispatch(showToast({ message: 'Nothing found in clipboard', tone: 'info' }));
    } catch {
      dispatch(
        showToast({
          message: 'Could not read clipboard. Long-press the box to paste.',
          tone: 'error',
        }),
      );
    }
  };

  const handleSelectOption = async (type: AttachOption['id']) => {
    setAttachOpen(false);

    if (type === 'paste') {
      await handlePasteFromClipboard();
      return;
    }

    try {
      if (type === 'photo' || type === 'video') {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: type === 'photo' ? ['images'] : ['videos'],
          allowsMultipleSelection: true,
          quality: 0.85,
        });
        if (result.canceled || !result.assets?.length) return;
        const picked: Omit<PendingAttachment, 'id'>[] = result.assets.map((asset, idx) => ({
          type: type === 'photo' ? 'image' : 'video',
          uri: asset.uri,
          name:
            asset.fileName || (type === 'photo' ? `Photo_${idx + 1}.jpg` : `Video_${idx + 1}.mp4`),
          fileSize: formatBytes(asset.fileSize),
        }));
        addPendingItems(picked);
        return;
      }

      if (type === 'camera') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          dispatch(
            showToast({
              message: 'Camera permission is needed to take a photo',
              tone: 'error',
            }),
          );
          return;
        }
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          quality: 0.85,
        });
        if (result.canceled || !result.assets?.[0]) return;
        const asset = result.assets[0];
        addPendingItems([
          {
            type: 'image',
            uri: asset.uri,
            name: asset.fileName || 'Camera_photo.jpg',
            fileSize: formatBytes(asset.fileSize),
          },
        ]);
        return;
      }

      // Multiple documents / PDFs / files
      const docResult = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        multiple: true,
        copyToCacheDirectory: true,
      });
      if (docResult.canceled || !docResult.assets?.length) return;
      const docs: Omit<PendingAttachment, 'id'>[] = docResult.assets.map((doc) => ({
        type: 'document',
        uri: doc.uri,
        name: doc.name,
        fileSize: formatBytes(doc.size),
      }));
      addPendingItems(docs);
    } catch {
      dispatch(
        showToast({
          message:
            type === 'camera'
              ? 'Camera is not available on this device'
              : 'Could not open picker. Please try again.',
          tone: 'error',
        }),
      );
    }
  };

  const canSend = draft.trim().length > 0 || pending.length > 0;

  return (
    <KreweShell
      scrollRef={scrollRef}
      footerBackgroundColor={kreweColors.white}
      stickyFooter={
        <View className="relative">
          {/* Minimal floating plain icons directly above input bar */}
          {attachOpen ? (
            <View
              className="absolute left-0 z-20 flex-row items-center gap-1 rounded-full border border-[#EBE7F2] bg-white px-2 py-1.5"
              style={{
                bottom: '100%',
                marginBottom: 14,
                shadowColor: kreweColors.ink,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.12,
                shadowRadius: 16,
                elevation: 8,
              }}
            >
              {ATTACH_OPTIONS.map((opt) => (
                <Pressable
                  key={opt.id}
                  onPress={() => {
                    void handleSelectOption(opt.id);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={opt.label}
                  className="h-10 w-10 items-center justify-center rounded-full active:bg-[#F3F0F9]"
                >
                  <Ionicons name={opt.icon} size={21} color={kreweColors.ink} />
                </Pressable>
              ))}
            </View>
          ) : null}

          {/* Staged multi-item attachment preview tray above input */}
          {pending.length > 0 ? (
            <View className="mb-2.5">
              <View className="mb-1.5 flex-row items-center justify-between px-0.5">
                <KreweText weight="bold" className="text-[11px] text-krewe-muted2">
                  {pending.length === 1
                    ? '1 attachment ready'
                    : `${pending.length} attachments ready`}
                </KreweText>
                <Pressable onPress={() => setPending([])} hitSlop={8}>
                  <KreweText weight="extrabold" className="text-[11px] text-krewe-violet">
                    Clear all
                  </KreweText>
                </Pressable>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ flexGrow: 0, flexShrink: 0 }}
                contentContainerStyle={{ gap: 8, paddingVertical: 2 }}
              >
                {pending.map((item) => (
                  <View key={item.id} className="relative">
                    {item.type === 'image' ? (
                      <View className="h-[58px] w-[58px] overflow-hidden rounded-[14px] border border-[#E5E0EE] bg-[#F4F1FA]">
                        <KreweImage
                          source={{ uri: item.uri }}
                          position={{ top: '50%', left: '50%' }}
                        />
                      </View>
                    ) : (
                      <View
                        className="h-[58px] max-w-[168px] flex-row items-center gap-2 rounded-[14px] border border-[#E5E0EE] px-2.5"
                        style={{
                          backgroundColor: item.type === 'video' ? '#FFF8E6' : '#FAF9FD',
                        }}
                      >
                        <View
                          className="h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
                          style={{
                            backgroundColor: item.type === 'video' ? '#FFF0CE' : '#FFE2EA',
                          }}
                        >
                          <Ionicons
                            name={item.type === 'video' ? 'videocam' : 'document-text'}
                            size={16}
                            color={item.type === 'video' ? '#8E5B08' : '#B63F63'}
                          />
                        </View>
                        <View className="min-w-0 flex-shrink pr-3">
                          <KreweText
                            weight="bold"
                            className="text-[11px] text-krewe-ink"
                            numberOfLines={1}
                          >
                            {item.name}
                          </KreweText>
                          <KreweText className="mt-0.5 text-[10px] text-krewe-muted2">
                            {item.type === 'video' ? 'Video' : 'Doc'}
                            {item.fileSize ? ` · ${item.fileSize}` : ''}
                          </KreweText>
                        </View>
                      </View>
                    )}

                    <Pressable
                      onPress={() => removePendingItem(item.id)}
                      accessibilityLabel={`Remove ${item.name}`}
                      hitSlop={6}
                      className="absolute -right-1.5 -top-1.5 h-5 w-5 items-center justify-center rounded-full bg-krewe-ink"
                    >
                      <Ionicons name="close" size={12} color={kreweColors.white} />
                    </Pressable>
                  </View>
                ))}
              </ScrollView>
            </View>
          ) : null}

          {/* Input Row */}
          <View className="flex-row items-center gap-2.5">
            <Pressable
              onPress={() => setAttachOpen((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel="Share attachment"
              className="h-11 w-11 shrink-0 items-center justify-center rounded-full active:opacity-80"
              style={{
                backgroundColor: attachOpen ? kreweColors.violet : '#EEEBF3',
                transform: [{ rotate: attachOpen ? '45deg' : '0deg' }],
              }}
            >
              <KreweIcon
                name="plus"
                size={20}
                color={attachOpen ? kreweColors.white : kreweColors.ink}
              />
            </Pressable>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              onFocus={() => setAttachOpen(false)}
              placeholder={pending.length > 0 ? 'Add a caption...' : 'Write a message...'}
              placeholderTextColor="#8F8A9E"
              selectionColor={kreweColors.violet}
              underlineColorAndroid="transparent"
              onSubmitEditing={handleSend}
              returnKeyType="send"
              className="h-11 min-w-0 flex-1 rounded-full bg-krewe-inputBg px-4 text-[14px] text-krewe-ink"
              style={[
                { fontFamily: fontFamily.medium },
                Platform.select<TextStyle>({
                  web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
                  default: {},
                }),
              ]}
            />
            <Pressable
              onPress={handleSend}
              disabled={!canSend}
              accessibilityRole="button"
              accessibilityLabel="Send message"
              className="h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krewe-violet"
              style={{ opacity: canSend ? 1 : 0.45 }}
            >
              <KreweIcon name="send" size={18} color={kreweColors.white} />
            </Pressable>
          </View>
        </View>
      }
    >
      <KreweHeader
        title={thread.name}
        action={
          <View className="mr-2.5 h-[9px] w-[9px] rounded-full border-2 border-white bg-[#45C486]" />
        }
      />

      <Pressable onPress={() => attachOpen && setAttachOpen(false)} className="flex-1">
        <View className="mx-6 flex-row flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl bg-krewe-violetSoft px-3.5 py-[11px]">
          <KreweText weight="extrabold" className="flex-shrink text-[10px] text-krewe-violet">
            {thread.contextLabel}
          </KreweText>
          <KreweText weight="extrabold" className="shrink-0 text-[11px]">
            {thread.contextMeta}
          </KreweText>
        </View>

        <View
          className="gap-2.5 px-6 pt-[18px]"
          style={{
            paddingBottom: (pending.length > 0 ? 86 : 0) + 18,
          }}
        >
          <KreweText className="mb-1 self-center text-[10px] text-krewe-muted4">TODAY</KreweText>
          {thread.messages.map((msg) => {
            const isImage = msg.attachmentType === 'image' && msg.attachmentUri;
            const isVideo = msg.attachmentType === 'video';
            const isDoc =
              msg.attachmentType === 'document' || (!isImage && !isVideo && msg.fileSize);

            return (
              <View
                key={msg.id}
                className={`max-w-[82%] rounded-[17px] ${
                  isImage ? 'overflow-hidden p-1.5' : 'px-3.5 py-3'
                } ${
                  msg.mine
                    ? 'self-end rounded-br-[4px] bg-krewe-violet'
                    : 'self-start rounded-bl-[4px] border border-[#E6E2EC] bg-white'
                }`}
              >
                {isImage ? (
                  <View>
                    <View className="h-[164px] w-[220px] max-w-full overflow-hidden rounded-[12px] bg-[#17132B]/10">
                      <KreweImage
                        source={{ uri: msg.attachmentUri }}
                        position={{ top: '50%', left: '50%' }}
                      />
                    </View>
                    <View className="flex-row items-center justify-between gap-2 px-1.5 pb-0.5 pt-1.5">
                      <KreweText
                        className="min-w-0 flex-1 text-[11px]"
                        style={{ color: msg.mine ? kreweColors.white : kreweColors.ink }}
                        numberOfLines={1}
                      >
                        {msg.attachmentName || 'Photo'}
                      </KreweText>
                      {msg.fileSize ? (
                        <KreweText
                          className="shrink-0 text-[10px]"
                          style={{
                            color: msg.mine ? 'rgba(255,255,255,0.75)' : kreweColors.muted2,
                          }}
                        >
                          {msg.fileSize}
                        </KreweText>
                      ) : null}
                    </View>
                  </View>
                ) : isVideo || isDoc ? (
                  <View className="flex-row items-center gap-2.5">
                    <View
                      className="h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                      style={{
                        backgroundColor: msg.mine
                          ? 'rgba(255,255,255,0.18)'
                          : kreweColors.violetSoft,
                      }}
                    >
                      <Ionicons
                        name={isVideo ? 'play' : 'document-text'}
                        size={18}
                        color={msg.mine ? kreweColors.white : kreweColors.violet}
                      />
                    </View>
                    <View className="min-w-0 flex-shrink">
                      <KreweText
                        weight="semibold"
                        className="text-[13px] leading-[18px]"
                        style={{ color: msg.mine ? kreweColors.white : kreweColors.ink }}
                        numberOfLines={1}
                      >
                        {msg.text}
                      </KreweText>
                      <KreweText
                        className="mt-0.5 text-[10px]"
                        style={{
                          color: msg.mine ? 'rgba(255,255,255,0.75)' : kreweColors.muted2,
                        }}
                      >
                        {isVideo ? 'Video' : 'Document'}
                        {msg.fileSize ? ` · ${msg.fileSize}` : ''}
                      </KreweText>
                    </View>
                  </View>
                ) : (
                  <KreweText
                    className="text-[13px] leading-[19px]"
                    style={{ color: msg.mine ? kreweColors.white : kreweColors.ink }}
                  >
                    {msg.text}
                  </KreweText>
                )}
              </View>
            );
          })}
        </View>
      </Pressable>
    </KreweShell>
  );
}
