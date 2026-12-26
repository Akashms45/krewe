import { Pressable, useWindowDimensions, View } from 'react-native';
import {
  Eyebrow,
  KreweIcon,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import {
  selectCreator,
  showToast,
  toggleLikePost,
  toggleSavePost,
  useAppDispatch,
  useAppSelector,
} from '@/store';
import { kreweColors } from '@/theme';
import { goBackSafe, goToScreen } from '@/utils/navigation';

function formatCount(num: number): string {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return String(num);
}

export function ContentDetailScreen() {
  const dispatch = useAppDispatch();
  const { width, height } = useWindowDimensions();
  const heroHeight = Math.min(445, Math.max(300, Math.round(Math.min(height * 0.5, width * 1.05))));
  const posts = useAppSelector((state) => state.krewe.posts);
  const selectedPostId = useAppSelector((state) => state.krewe.selectedPostId);
  const creators = useAppSelector((state) => state.krewe.creators);
  const savedPostIds = useAppSelector((state) => state.krewe.savedPostIds);
  const likedPostIds = useAppSelector((state) => state.krewe.likedPostIds);

  const post = posts.find((p) => p.id === selectedPostId) ?? posts[0]!;
  const creator = creators.find((c) => c.id === post.creatorId) ?? creators[0]!;
  const isSaved = savedPostIds.includes(post.id);
  const isLiked = likedPostIds.includes(post.id);

  return (
    <KreweShell>
      <View
        className="relative items-center justify-center"
        style={{ backgroundColor: post.bg, height: heroHeight }}
      >
        {post.hasPhoto ? (
          <KreweImage source={ANANYA_IMAGE} />
        ) : (
          <KreweText weight="extrabold" className="text-[42px] text-krewe-ink/30">
            {post.label}
          </KreweText>
        )}
        <View className="absolute bottom-0 left-0 right-0 top-[55%] bg-[#17132B]/55" />

        <Pressable
          onPress={() => goBackSafe('home')}
          className="absolute left-[18px] top-[18px] z-10 h-[43px] w-[43px] items-center justify-center rounded-full bg-white/90"
        >
          <KreweIcon name="arrow" size={20} />
        </Pressable>

        <Pressable
          onPress={() => {
            dispatch(toggleSavePost(post.id));
            dispatch(
              showToast({
                message: isSaved ? 'Removed post from saved' : 'Saved post',
                tone: 'info',
              }),
            );
          }}
          className="absolute right-[18px] top-[18px] z-10 h-[43px] w-[43px] items-center justify-center rounded-full bg-white/90"
        >
          <KreweIcon
            name="bookmark"
            size={20}
            color={isSaved ? kreweColors.violet : kreweColors.ink}
            fill={isSaved ? kreweColors.violet : 'none'}
          />
        </Pressable>

        <View className="absolute bottom-[18px] right-[18px] z-10 rounded-full bg-krewe-ink px-2.5 py-[7px]">
          <KreweText weight="bold" className="text-[11px] text-white">
            1 / 4
          </KreweText>
        </View>
      </View>

      <View className="px-6 py-[21px]">
        <Eyebrow>{`${post.category.toUpperCase()} · UGC POST`}</Eyebrow>
        <KreweText
          weight="extrabold"
          className="mb-[17px] text-[28px] leading-[31px] tracking-[-1px]"
        >
          {post.title}
        </KreweText>

        <View className="flex-row items-center gap-2 border-y border-krewe-line py-[13px]">
          <View
            className="h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-full"
            style={{ backgroundColor: creator.color }}
          >
            {creator.hasPhoto ? (
              <KreweImage source={ANANYA_IMAGE} style={{ width: 42, height: 42 }} />
            ) : (
              <KreweText weight="extrabold" className="text-[12px] text-krewe-violet">
                {creator.initials}
              </KreweText>
            )}
          </View>
          <View className="min-w-0 flex-1 pr-1">
            <KreweText weight="extrabold" className="text-[11px]" numberOfLines={1}>
              {creator.name}
            </KreweText>
            <KreweText className="mt-[3px] text-[11px] text-krewe-muted2" numberOfLines={1}>
              {creator.handle}
            </KreweText>
          </View>
          <Pressable
            className="shrink-0"
            onPress={() => {
              dispatch(selectCreator(creator.id));
              goToScreen('creator');
            }}
          >
            <KreweText weight="extrabold" className="text-[11px] text-krewe-violet">
              View profile
            </KreweText>
          </Pressable>
        </View>

        <KreweText className="mt-4 text-[11px] leading-[21px] text-krewe-muted">
          {post.caption}
        </KreweText>

        <View className="my-[15px] flex-row gap-[18px]">
          <Pressable
            onPress={() => dispatch(toggleLikePost(post.id))}
            className="flex-row items-center gap-[5px] rounded-full bg-white px-3 py-1.5"
          >
            <KreweIcon
              name="heart"
              size={16}
              color={isLiked ? kreweColors.danger : kreweColors.ink}
              fill={isLiked ? kreweColors.danger : 'none'}
            />
            <KreweText weight="bold" className="text-[10px]">
              {formatCount(post.likes)}
            </KreweText>
          </Pressable>
          <Pressable
            onPress={() => dispatch(toggleSavePost(post.id))}
            className="flex-row items-center gap-[5px] rounded-full bg-white px-3 py-1.5"
          >
            <KreweIcon
              name="bookmark"
              size={16}
              color={isSaved ? kreweColors.violet : kreweColors.ink}
              fill={isSaved ? kreweColors.violet : 'none'}
            />
            <KreweText weight="bold" className="text-[10px]">
              {formatCount(post.saves)}
            </KreweText>
          </Pressable>
        </View>

        <PrimaryButton
          onPress={() => {
            dispatch(selectCreator(creator.id));
            goToScreen('enquiry');
          }}
        >
          Work with {creator.name.split(' ')[0]}
        </PrimaryButton>
      </View>
    </KreweShell>
  );
}
