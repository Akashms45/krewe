import { Pressable, View } from 'react-native';
import { KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';
import { discoveryCategories } from '@/constants';
import { setActiveSearchChip, setSearchQuery, useAppDispatch } from '@/store';
import { goToScreen } from '@/utils/navigation';

export function CategoriesScreen() {
  const dispatch = useAppDispatch();

  return (
    <KreweShell nav active="search">
      <KreweHeader title="Categories" />
      <View className="flex-row flex-wrap justify-between gap-y-[11px] px-6 py-2">
        {discoveryCategories.map((cat, index) => (
          <Pressable
            key={cat.name}
            onPress={() => {
              dispatch(setSearchQuery(cat.name));
              dispatch(setActiveSearchChip('For you'));
              goToScreen('search');
            }}
            className="min-h-[152px] w-[48%] min-w-0 justify-between rounded-[24px] p-[15px] active:opacity-85"
            style={{ backgroundColor: cat.color }}
          >
            <KreweText weight="extrabold" className="text-[11px] opacity-60">
              0{index + 1}
            </KreweText>
            <View className="min-w-0">
              <KreweText
                weight="extrabold"
                className="text-[20px]"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                {cat.name}
              </KreweText>
              <KreweText className="mt-0.5 text-[11px] text-krewe-muted" numberOfLines={1}>
                {cat.count}
              </KreweText>
            </View>
            <View className="self-end">
              <KreweIcon name="arrow-up-right" size={18} />
            </View>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
