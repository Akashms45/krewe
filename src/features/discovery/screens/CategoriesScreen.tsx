import { Pressable, View } from 'react-native';
import { KreweHeader, KreweShell, KreweText } from '@/components/krewe';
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
            className="h-[158px] w-[48.3%] justify-between rounded-[24px] p-[15px] active:opacity-85"
            style={{ backgroundColor: cat.color }}
          >
            <KreweText weight="extrabold" className="text-[9px] opacity-60">
              0{index + 1}
            </KreweText>
            <View>
              <KreweText weight="extrabold" className="text-[20px]">
                {cat.name}
              </KreweText>
              <KreweText className="mt-0.5 text-[9px] text-krewe-muted">{cat.count}</KreweText>
            </View>
            <KreweText weight="extrabold" className="self-end text-[15px]">
              ↗
            </KreweText>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
