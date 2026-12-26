import { Pressable, ScrollView, View } from 'react-native';
import { CreatorCard, Eyebrow, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import { setActiveSearchChip, setSearchQuery, useAppDispatch, useAppSelector } from '@/store';
import { goToScreen } from '@/utils/navigation';

export function HomeFeedScreen() {
  const dispatch = useAppDispatch();
  const creators = useAppSelector((state) => state.krewe.creators);
  const profileName = useAppSelector((state) => state.krewe.profile.name.split(' ')[0] || 'Ananya');
  const unreadNotices = useAppSelector(
    (state) => state.krewe.notifications.filter((n) => n.unread).length,
  );

  const vibes = [
    { label: 'Fashion', color: '#E8DFFF' },
    { label: 'Food', color: '#FFF0CE' },
    { label: 'Travel', color: '#DFF5EC' },
    { label: 'Tech', color: '#DFEDFF' },
  ];

  const featuredCreator = creators[0];

  return (
    <KreweShell nav active="home">
      <View className="flex-row items-center justify-between gap-3 px-6 pb-[17px] pt-3.5">
        <View className="min-w-0 flex-1">
          <KreweText className="text-[11px] text-krewe-muted2" numberOfLines={1}>
            Good morning,
          </KreweText>
          <KreweText
            weight="extrabold"
            className="mt-0.5 text-[27px] tracking-[-1.2px]"
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {profileName}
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

      <Pressable
        onPress={() => goToScreen('search')}
        className="mx-6 h-[52px] flex-row items-center gap-2.5 rounded-full border border-[#DFDBE7] bg-white px-[17px]"
      >
        <KreweIcon name="search" size={18} color="#9590A2" />
        <KreweText className="min-w-0 flex-1 text-[11px] text-[#9590A2]" numberOfLines={1}>
          Search creators, niches, cities...
        </KreweText>
      </Pressable>

      <View className="flex-row items-center justify-between gap-2 px-6 pb-3 pt-[22px]">
        <KreweText
          weight="extrabold"
          className="min-w-0 flex-1 text-[17px] tracking-[-0.4px]"
          numberOfLines={1}
        >
          Explore by vibe
        </KreweText>
        <Pressable onPress={() => goToScreen('categories')} className="shrink-0">
          <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
            See all
          </KreweText>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0, flexShrink: 0 }}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 9 }}
      >
        {vibes.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => {
              dispatch(setSearchQuery(item.label));
              dispatch(setActiveSearchChip('For you'));
              goToScreen('search');
            }}
            className="h-[72px] w-[93px] justify-end rounded-[19px] px-[11px] py-[13px] active:opacity-85"
            style={{ backgroundColor: item.color }}
          >
            <KreweText weight="extrabold" className="text-[11px]">
              {item.label}
            </KreweText>
          </Pressable>
        ))}
      </ScrollView>

      <View className="px-6 pb-[11px] pt-[23px]">
        <Eyebrow>CREATOR OF THE WEEK</Eyebrow>
        <KreweText weight="extrabold" className="text-[24px] leading-[27px] tracking-[-0.8px]">
          Storytelling that{'\n'}feels like a friend.
        </KreweText>
      </View>

      {featuredCreator ? <CreatorCard creator={featuredCreator} /> : null}

      <View className="flex-row items-center justify-between gap-2 px-6 pb-3 pt-4">
        <KreweText
          weight="extrabold"
          className="min-w-0 flex-1 text-[17px] tracking-[-0.4px]"
          numberOfLines={1}
        >
          Fresh in Bengaluru
        </KreweText>
        <Pressable
          className="shrink-0"
          onPress={() => {
            dispatch(setSearchQuery(''));
            goToScreen('search');
          }}
        >
          <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
            See all
          </KreweText>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0, flexShrink: 0 }}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}
      >
        {creators.slice(1).map((creator) => (
          <CreatorCard key={creator.id} creator={creator} compact />
        ))}
      </ScrollView>
    </KreweShell>
  );
}
