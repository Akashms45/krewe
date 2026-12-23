import { Platform, Pressable, ScrollView, TextInput, type TextStyle, View } from 'react-native';
import {
  Chip,
  CreatorCard,
  KreweHeader,
  KreweIcon,
  KreweShell,
  KreweText,
} from '@/components/krewe';

import {
  resetFilters,
  setActiveSearchChip,
  setSearchQuery,
  useAppDispatch,
  useAppSelector,
  type CreatorProfile,
  type FilterState,
} from '@/store';
import { fontFamily } from '@/theme';
import { goToScreen } from '@/utils/navigation';
function filterCreators(
  list: CreatorProfile[],
  query: string,
  chip: string,
  filters: FilterState,
): CreatorProfile[] {
  return list.filter((creator) => {
    if (query.trim()) {
      const q = query.toLowerCase();
      const hit =
        creator.name.toLowerCase().includes(q) ||
        creator.niche.toLowerCase().includes(q) ||
        creator.city.toLowerCase().includes(q) ||
        creator.handle.toLowerCase().includes(q) ||
        creator.categories.some((c) => c.toLowerCase().includes(q));
      if (!hit) return false;
    }

    if (chip === 'Under ₹5k' && creator.rateValue >= 5000) return false;
    if (chip === 'UGC' && !creator.categories.includes('UGC')) return false;
    if (chip === 'Fashion' && !creator.categories.includes('Fashion')) return false;

    if (
      filters.categories.length > 0 &&
      !filters.categories.some((c) => creator.categories.includes(c))
    ) {
      return false;
    }

    if (filters.maxBudget < 10000 && creator.rateValue > filters.maxBudget) return false;

    if (filters.followers !== 'Any' && creator.followerBucket !== filters.followers) return false;

    if (creator.rating < filters.minRating) return false;

    if (
      filters.languages.length > 0 &&
      !filters.languages.some((l) => creator.languages.includes(l))
    ) {
      return false;
    }

    return true;
  });
}

export function SearchScreen() {
  const dispatch = useAppDispatch();
  const creators = useAppSelector((state) => state.krewe.creators);
  const query = useAppSelector((state) => state.krewe.searchQuery);
  const selectedChip = useAppSelector((state) => state.krewe.activeSearchChip);
  const filters = useAppSelector((state) => state.krewe.filters);

  const chips = ['For you', 'UGC', 'Fashion', 'Under ₹5k'];
  const activeFilterCount =
    filters.categories.length +
    filters.languages.length +
    (filters.maxBudget < 10000 ? 1 : 0) +
    (filters.followers !== 'Any' ? 1 : 0);

  const filtered = filterCreators(creators, query, selectedChip, {
    ...filters,
    // Keep Search chips responsive without hiding results on initial default state
    categories: query || activeFilterCount === 3 ? [] : filters.categories,
    languages: [],
  });

  const displayList =
    filtered.length > 0 || query.trim() || selectedChip !== 'For you' ? filtered : creators;

  return (
    <KreweShell nav active="search">
      <KreweHeader
        title="Discover"
        back={false}
        action={
          <Pressable
            onPress={() => goToScreen('filters')}
            className="min-h-[38px] flex-row items-center gap-[5px] rounded-full bg-krewe-ink px-[11px]"
          >
            <KreweText weight="extrabold" className="text-[9px] text-white">
              Filters
            </KreweText>
            <View className="h-[18px] w-[18px] items-center justify-center rounded-full bg-krewe-violet">
              <KreweText weight="extrabold" className="text-[9px] text-white">
                {activeFilterCount}
              </KreweText>
            </View>
          </Pressable>
        }
      />

      <View className="mx-6 mt-[3px] h-[52px] flex-row items-center gap-2.5 rounded-full border border-[#DFDBE7] bg-white px-[17px]">
        <KreweIcon name="search" size={18} color="#9590A2" />
        <TextInput
          value={query}
          onChangeText={(text) => dispatch(setSearchQuery(text))}
          placeholder="Search creators, niches, cities..."
          placeholderTextColor="#9590A2"
          className="flex-1 p-0 text-[12px] text-krewe-ink"
          style={[
            { fontFamily: fontFamily.medium },
            Platform.select<TextStyle>({
              web: { outlineWidth: 0 } as unknown as TextStyle,
              default: {},
            }),
          ]}
        />
        {query ? (
          <Pressable onPress={() => dispatch(setSearchQuery(''))} hitSlop={8}>
            <KreweIcon name="x" size={16} color="#9590A2" />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 4, gap: 8 }}
      >
        {chips.map((label) => (
          <Chip
            key={label}
            label={label}
            active={selectedChip === label}
            onPress={() => dispatch(setActiveSearchChip(label))}
          />
        ))}
      </ScrollView>

      <View className="flex-row justify-between px-6 pb-3 pt-[17px]">
        <KreweText weight="extrabold" className="text-[10px]">
          {displayList.length} {displayList.length === 1 ? 'creator' : 'creators'}
        </KreweText>
        <KreweText className="text-[10px] text-krewe-muted2">Best match ↓</KreweText>
      </View>

      {displayList.length === 0 ? (
        <View className="mx-6 items-center rounded-[24px] bg-white px-6 py-10">
          <KreweText weight="extrabold" className="text-[15px]">
            No matching creators
          </KreweText>
          <KreweText className="mt-1.5 text-center text-[11px] text-krewe-muted2">
            Try clearing your search or widening your filters.
          </KreweText>
          <Pressable
            onPress={() => {
              dispatch(setSearchQuery(''));
              dispatch(setActiveSearchChip('For you'));
              dispatch(resetFilters());
            }}
            className="mt-4 rounded-full bg-krewe-violetSoft px-4 py-2"
          >
            <KreweText weight="extrabold" className="text-[10px] text-krewe-violet">
              Clear search & filters
            </KreweText>
          </Pressable>
        </View>
      ) : (
        displayList.map((creator) => <CreatorCard key={creator.id} creator={creator} />)
      )}
    </KreweShell>
  );
}
