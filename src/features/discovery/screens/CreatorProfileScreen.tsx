import { Pressable, useWindowDimensions, View } from 'react-native';
import {
  Chip,
  KreweIcon,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { selectPost, showToast, toggleSaveCreator, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goBackSafe, goToScreen } from '@/utils/navigation';

export function CreatorProfileScreen() {
  const dispatch = useAppDispatch();
  const { width, height } = useWindowDimensions();
  const heroHeight = Math.min(
    395,
    Math.max(290, Math.round(Math.min(height * 0.46, width * 0.94))),
  );
  const creators = useAppSelector((state) => state.krewe.creators);
  const selectedId = useAppSelector((state) => state.krewe.selectedCreatorId);
  const savedCreatorIds = useAppSelector((state) => state.krewe.savedCreatorIds);
  const posts = useAppSelector((state) =>
    state.krewe.posts.filter((p) => p.status === 'published'),
  );

  const creator = creators.find((c) => c.id === selectedId) ?? creators[0]!;
  const isSaved = savedCreatorIds.includes(creator.id);

  return (
    <KreweShell nav active="search">
      <View
        className="relative items-center justify-center overflow-hidden"
        style={{ backgroundColor: creator.color, height: heroHeight }}
      >
        {creator.hasPhoto ? (
          <KreweImage source={ANANYA_IMAGE} fill position={{ top: '12%', left: '50%' }} />
        ) : (
          <KreweText weight="extrabold" className="text-[76px] text-krewe-violet/50">
            {creator.initials}
          </KreweText>
        )}

        <View className="absolute left-5 right-5 top-5 z-10 flex-row justify-between">
          <Pressable
            onPress={() => goBackSafe('home')}
            className="h-[43px] w-[43px] items-center justify-center rounded-full bg-white/90"
          >
            <KreweIcon name="arrow" size={20} />
          </Pressable>
          <Pressable
            onPress={() => {
              dispatch(toggleSaveCreator(creator.id));
              dispatch(
                showToast({
                  message: isSaved ? `Removed ${creator.name}` : `Saved ${creator.name}`,
                  tone: 'info',
                }),
              );
            }}
            className="h-[43px] w-[43px] items-center justify-center rounded-full bg-white/90"
          >
            <KreweIcon
              name="bookmark"
              size={20}
              color={isSaved ? kreweColors.violet : kreweColors.ink}
              fill={isSaved ? kreweColors.violet : 'none'}
            />
          </Pressable>
        </View>

        <View
          className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-5 pt-4"
          style={{ backgroundColor: 'rgba(23, 19, 43, 0.56)' }}
        >
          <KreweText
            weight="extrabold"
            className="text-[11px] tracking-[1.3px] text-white"
            numberOfLines={1}
          >
            {creator.creatorType}
          </KreweText>
          <KreweText
            weight="extrabold"
            className="mt-1 text-[29px] tracking-[-1px] text-white"
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {creator.name}
          </KreweText>
          <KreweText className="mt-0.5 text-[11px] text-white/80" numberOfLines={1}>
            {creator.handle} · {creator.city}
          </KreweText>
        </View>
      </View>

      <View className="px-6 pb-8 pt-[19px]">
        <View className="flex-row border-b border-[#E1DDE8] pb-4">
          {[
            [creator.rating.toFixed(1), `${creator.reviewsCount} reviews`],
            [creator.followers, 'followers'],
            [creator.rate, 'starts at'],
          ].map(([value, label], idx) => (
            <View
              key={label}
              className="min-w-0 flex-1 items-center px-1"
              style={idx < 2 ? { borderRightWidth: 1, borderRightColor: '#E1DDE8' } : undefined}
            >
              <KreweText
                weight="extrabold"
                className="text-[16px]"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.78}
              >
                {value}
              </KreweText>
              <KreweText className="mt-[3px] text-[10px] text-krewe-muted2" numberOfLines={1}>
                {label}
              </KreweText>
            </View>
          ))}
        </View>

        <KreweText weight="extrabold" className="mb-2 mt-[17px] text-[17px] leading-[24px]">
          {creator.tagline}
        </KreweText>
        <KreweText className="mb-3.5 text-[11px] leading-[21px] text-krewe-muted">
          {creator.bio}
        </KreweText>

        <View className="flex-row flex-wrap gap-2">
          {creator.categories.map((cat) => (
            <Chip key={cat} label={cat} />
          ))}
        </View>

        <View className="flex-row items-center justify-between gap-2 pb-3 pt-[22px]">
          <KreweText
            weight="extrabold"
            className="min-w-0 flex-1 text-[17px] tracking-[-0.4px]"
            numberOfLines={1}
          >
            Selected work
          </KreweText>
          <Pressable
            className="shrink-0"
            onPress={() => {
              if (posts[0]) dispatch(selectPost(posts[0].id));
              goToScreen('content');
            }}
          >
            <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
              View all
            </KreweText>
          </Pressable>
        </View>

        <View className="mb-5 flex-row gap-[7px]">
          {posts.slice(0, 3).map((post, idx) => (
            <Pressable
              key={post.id}
              onPress={() => {
                dispatch(selectPost(post.id));
                goToScreen('content');
              }}
              className="relative h-[118px] min-w-0 justify-end overflow-hidden rounded-[14px]"
              style={{ flex: idx === 0 ? 1.3 : 1, backgroundColor: post.bg }}
            >
              {post.hasPhoto ? (
                <KreweImage source={ANANYA_IMAGE} fill position={{ top: '12%', left: '50%' }} />
              ) : (
                <View className="p-[9px]">
                  <KreweText
                    weight="extrabold"
                    className="text-[11px] leading-[16px]"
                    numberOfLines={2}
                  >
                    {post.label}
                  </KreweText>
                </View>
              )}
            </Pressable>
          ))}
        </View>

        <View className="gap-2.5">
          <PrimaryButton to="enquiry">Send enquiry · from {creator.rate}</PrimaryButton>
          <Pressable
            onPress={() => goToScreen('review')}
            className="items-center rounded-full border border-[#DDD9E5] bg-white py-3.5"
          >
            <KreweText weight="extrabold" className="text-[11px] text-krewe-ink">
              Leave a review
            </KreweText>
          </Pressable>
        </View>
      </View>
    </KreweShell>
  );
}
