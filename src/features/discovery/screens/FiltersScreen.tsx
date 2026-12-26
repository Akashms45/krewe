import { Pressable, View } from 'react-native';
import {
  Chip,
  FormField,
  KreweHeader,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';

import {
  resetFilters,
  showToast,
  updateFilters,
  useAppDispatch,
  useAppSelector,
  type CreatorProfile,
  type FilterState,
} from '@/store';
import { kreweColors } from '@/theme';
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

export function FiltersScreen() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.krewe.filters);
  const creators = useAppSelector((state) => state.krewe.creators);

  const toggleItem = (list: string[], val: string) =>
    list.includes(val) ? list.filter((i) => i !== val) : [...list, val];

  const matchingCount = filterCreators(creators, '', 'For you', filters).length;
  const budgetSteps = [4000, 5000, 6000, 8000, 10000];
  const progressPercent = Math.min(100, Math.max(20, (filters.maxBudget / 10000) * 100));

  return (
    <KreweShell
      stickyFooter={
        <PrimaryButton
          onPress={() => {
            dispatch(
              showToast({
                message: `Filters applied (${matchingCount} match${matchingCount === 1 ? '' : 'es'})`,
                tone: 'info',
              }),
            );
            goToScreen('search');
          }}
        >
          Show {matchingCount} {matchingCount === 1 ? 'creator' : 'creators'}
        </PrimaryButton>
      }
    >
      <KreweHeader
        title="Filters"
        action={
          <Pressable
            onPress={() => {
              dispatch(resetFilters());
              dispatch(showToast({ message: 'Filters reset', tone: 'info' }));
            }}
          >
            <KreweText weight="extrabold" className="text-[13px] text-krewe-violet">
              Reset
            </KreweText>
          </Pressable>
        }
      />

      <View className="px-6">
        <View className="border-b border-krewe-line py-[15px]">
          <KreweText weight="extrabold" className="mb-3 text-[13px]">
            Category
          </KreweText>
          <View className="flex-row flex-wrap gap-2">
            {['UGC', 'Fashion', 'Food', 'Travel'].map((item) => (
              <Chip
                key={item}
                label={item}
                active={filters.categories.includes(item)}
                onPress={() =>
                  dispatch(updateFilters({ categories: toggleItem(filters.categories, item) }))
                }
              />
            ))}
          </View>
        </View>

        <View className="border-b border-krewe-line py-[15px]">
          <KreweText weight="extrabold" className="mb-2 text-[13px]">
            City
          </KreweText>
          <FormField
            value={filters.city}
            onChangeText={(city) => dispatch(updateFilters({ city }))}
            placeholder="Any city"
            containerClassName="border-0 bg-transparent px-0 min-h-[38px] py-1"
          />
        </View>

        <View className="border-b border-krewe-line py-[15px]">
          <KreweText weight="extrabold" className="mb-3 text-[13px]">
            Language
          </KreweText>
          <View className="flex-row flex-wrap gap-2">
            {['English', 'Hindi', 'Tamil', 'Kannada'].map((item) => (
              <Chip
                key={item}
                label={item}
                active={filters.languages.includes(item)}
                onPress={() =>
                  dispatch(updateFilters({ languages: toggleItem(filters.languages, item) }))
                }
              />
            ))}
          </View>
        </View>

        <View className="border-b border-krewe-line py-[15px]">
          <View className="mb-3 flex-row flex-wrap items-center justify-between gap-2">
            <KreweText weight="extrabold" className="text-[13px]">
              Budget per post
            </KreweText>
            <KreweText weight="extrabold" className="shrink-0 text-[12px] text-krewe-violet">
              Up to ₹{filters.maxBudget.toLocaleString('en-IN')}
            </KreweText>
          </View>

          <View className="relative mb-3 h-1.5 w-full rounded-full bg-krewe-chipBg">
            <View
              className="h-full rounded-full bg-krewe-violet"
              style={{ width: `${progressPercent}%` }}
            />
          </View>

          <View className="flex-row justify-between gap-1.5">
            {budgetSteps.map((amount) => (
              <Pressable
                key={amount}
                onPress={() => dispatch(updateFilters({ maxBudget: amount }))}
                className="min-h-[34px] min-w-0 flex-1 items-center justify-center rounded-full border px-1 py-1.5"
                style={{
                  backgroundColor:
                    filters.maxBudget === amount ? kreweColors.violet : kreweColors.white,
                  borderColor: filters.maxBudget === amount ? kreweColors.violet : '#DDD9E5',
                }}
              >
                <KreweText
                  weight="bold"
                  className="text-[11px]"
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.78}
                  style={{
                    color: filters.maxBudget === amount ? kreweColors.white : kreweColors.muted,
                  }}
                >
                  ₹{amount / 1000}k
                </KreweText>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="border-b border-krewe-line py-[15px]">
          <KreweText weight="extrabold" className="mb-3 text-[13px]">
            Followers
          </KreweText>
          <View className="flex-row flex-wrap gap-2">
            {(['Any', '5k–25k', '25k+'] as const).map((item) => (
              <Chip
                key={item}
                label={item}
                active={filters.followers === item}
                onPress={() => dispatch(updateFilters({ followers: item }))}
              />
            ))}
          </View>
        </View>

        <View className="py-[15px]">
          <KreweText weight="extrabold" className="mb-3 text-[13px]">
            Rating
          </KreweText>
          <View className="flex-row flex-wrap gap-2">
            {[
              { label: '4.5+ ★', value: 4.5 },
              { label: '4.0+ ★', value: 4.0 },
            ].map((item) => (
              <Chip
                key={item.label}
                label={item.label}
                active={filters.minRating === item.value}
                onPress={() => dispatch(updateFilters({ minRating: item.value }))}
              />
            ))}
          </View>
        </View>
      </View>
    </KreweShell>
  );
}
