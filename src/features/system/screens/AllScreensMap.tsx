import { Pressable, View } from 'react-native';

import { Eyebrow, KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';
import { flowGroups } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function AllScreensMap() {
  return (
    <KreweShell>
      <KreweHeader title="Prototype map" />
      <View className="px-6 pb-[15px] pt-[21px]">
        <Eyebrow>KREWE. MOBILE UI</Eyebrow>
        <KreweText weight="extrabold" className="text-[40px] leading-[41px] tracking-[-1.9px]">
          Every flow,{'\n'}one place.
        </KreweText>
        <KreweText className="mt-[13px] text-[10px] text-krewe-muted2">
          40 linked screens · Tap any screen to open it.
        </KreweText>
      </View>

      <View className="px-6 pb-8">
        {flowGroups.map((group) => (
          <View key={group.title} className="mt-5">
            <KreweText
              weight="extrabold"
              className="mb-2 text-[10px] tracking-[0.8px] text-krewe-violet"
            >
              {group.title}
            </KreweText>
            <View className="overflow-hidden rounded-[21px] bg-white px-3.5">
              {group.items.map((item, idx) => (
                <Pressable
                  key={item.path}
                  onPress={() => goToScreen(item.path)}
                  className="min-h-[48px] flex-row items-center"
                  style={
                    idx < group.items.length - 1
                      ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
                      : undefined
                  }
                >
                  <KreweText weight="extrabold" className="w-7 text-[8px] text-krewe-muted5">
                    {String(idx + 1).padStart(2, '0')}
                  </KreweText>
                  <KreweText weight="extrabold" className="flex-1 text-[10px]">
                    {item.label}
                  </KreweText>
                  <KreweIcon name="chevron" size={17} />
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </View>
    </KreweShell>
  );
}
