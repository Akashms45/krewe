import { Image, Pressable, View } from 'react-native';
import { Chip, KreweIcon, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { selectPost, showToast, toggleSaveCreator, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goBackSafe, goToScreen } from '@/utils/navigation';

export function CreatorProfileScreen() {
  const dispatch = useAppDispatch();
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
        className="relative h-[385px] items-center justify-center overflow-hidden"
        style={{ backgroundColor: creator.color }}
      >
        {creator.hasPhoto ? (
          <Image
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <KreweText weight="extrabold" className="text-[76px] text-krewe-violet/50">
            {creator.initials}
          </KreweText>
        )}
        <View className="absolute bottom-0 left-0 right-0 top-[45%] bg-[#17132B]/60" />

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

        <View className="absolute bottom-6 left-6 right-6 z-10">
          <KreweText weight="extrabold" className="text-[9px] tracking-[1.3px] text-white">
            {creator.creatorType}
          </KreweText>
          <KreweText weight="extrabold" className="mt-1.5 text-[32px] tracking-[-1px] text-white">
            {creator.name}
          </KreweText>
          <KreweText className="mt-0.5 text-[11px] text-white/80">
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
              className="flex-1 items-center"
              style={idx < 2 ? { borderRightWidth: 1, borderRightColor: '#E1DDE8' } : undefined}
            >
              <KreweText weight="extrabold" className="text-[16px]">
                {value}
              </KreweText>
              <KreweText className="mt-[3px] text-[8px] text-krewe-muted2">{label}</KreweText>
            </View>
          ))}
        </View>

        <KreweText weight="extrabold" className="mb-2 mt-[17px] text-[17px] leading-[24px]">
          {creator.tagline}
        </KreweText>
        <KreweText className="mb-3.5 text-[11px] leading-[18px] text-krewe-muted">
          {creator.bio}
        </KreweText>

        <View className="flex-row flex-wrap gap-2">
          {creator.categories.map((cat) => (
            <Chip key={cat} label={cat} />
          ))}
        </View>

        <View className="flex-row items-center justify-between pb-3 pt-[22px]">
          <KreweText weight="extrabold" className="text-[17px] tracking-[-0.4px]">
            Selected work
          </KreweText>
          <Pressable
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
              className="h-[115px] justify-end overflow-hidden rounded-[14px] p-[9px]"
              style={{ flex: idx === 0 ? 1.3 : 1, backgroundColor: post.bg }}
            >
              {post.hasPhoto ? (
                <Image
                  source={ANANYA_IMAGE}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
              ) : (
                <KreweText weight="extrabold" className="text-[11px] leading-[13px]">
                  {post.label}
                </KreweText>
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
