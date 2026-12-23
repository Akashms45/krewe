import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';

import {
  FormField,
  KreweHeader,
  KreweIcon,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { addPost, showToast, useAppDispatch } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function UploadScreen() {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [caption, setCaption] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [hasMedia, setHasMedia] = useState(false);
  const [error, setError] = useState('');

  const handleSave = (status: 'published' | 'draft') => {
    if (!title.trim()) {
      setError('Give your post a title before continuing.');
      return;
    }
    setError('');
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    dispatch(
      addPost({
        title: title.trim(),
        category: category.trim() || 'Fashion',
        caption: caption.trim() || 'New creative post shared on krewe.',
        tags,
        status,
        hasPhoto: hasMedia,
      }),
    );
    dispatch(
      showToast({
        message: status === 'draft' ? 'Saved to drafts' : 'Post published live!',
      }),
    );
    goToScreen('my-content');
  };

  return (
    <KreweShell
      stickyFooter={
        <PrimaryButton onPress={() => handleSave('published')}>Publish post</PrimaryButton>
      }
    >
      <KreweHeader
        title="New post"
        action={
          <Pressable onPress={() => handleSave('draft')}>
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Save draft
            </KreweText>
          </Pressable>
        }
      />

      <Pressable
        onPress={() => {
          setHasMedia((prev) => !prev);
          dispatch(
            showToast({
              message: !hasMedia ? 'Sample photo attached' : 'Attachment removed',
              tone: 'info',
            }),
          );
        }}
        className="mx-6 mb-[19px] mt-1.5 h-[215px] items-center justify-center overflow-hidden rounded-[26px] border-[1.5px] border-dashed border-[#C9C4D5]"
      >
        {hasMedia ? (
          <View className="relative h-full w-full">
            <Image
              source={ANANYA_IMAGE}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
            <View className="absolute bottom-3 right-3 rounded-full bg-krewe-ink/85 px-3 py-1.5">
              <KreweText weight="bold" className="text-[10px] text-white">
                Tap to remove
              </KreweText>
            </View>
          </View>
        ) : (
          <>
            <View className="h-[55px] w-[55px] items-center justify-center rounded-[18px] bg-krewe-violetSoft">
              <KreweIcon name="plus" size={28} color={kreweColors.violet} />
            </View>
            <KreweText weight="extrabold" className="mb-[3px] mt-[13px] text-[15px]">
              Add photos or video
            </KreweText>
            <KreweText className="mb-2 text-[8px] text-[#888394]">
              Up to 6 items · 60 sec max
            </KreweText>
            <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
              Tap to attach sample media
            </KreweText>
          </>
        )}
      </Pressable>

      <View className="gap-3.5 px-6">
        <FormField
          label="TITLE"
          value={title}
          onChangeText={(text) => {
            setError('');
            setTitle(text);
          }}
          placeholder="Give your work a title"
          error={error}
        />
        <FormField label="CATEGORY" value={category} onChangeText={setCategory} />
        <FormField
          label="CAPTION"
          multiline
          value={caption}
          onChangeText={setCaption}
          placeholder="Tell people about the idea, process or result..."
        />
        <FormField
          label="TAGS (COMMA SEPARATED)"
          value={tagsText}
          onChangeText={setTagsText}
          placeholder="fashion, ugc, reels"
        />
      </View>
    </KreweShell>
  );
}
