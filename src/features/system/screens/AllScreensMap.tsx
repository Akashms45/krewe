import { Pressable, View } from 'react-native';

import { Eyebrow, KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';
import { flowGroups } from '@/constants';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function AllScreensMap() {
  return (
    <KreweShell>
      <KreweHeader title="Prototype map" />
      <View className="px-6 pb-4 pt-5">
        <Eyebrow>KREWE. MOBILE UI</Eyebrow>
        <KreweText weight="extrabold" className="text-[38px] leading-[42px] tracking-[-1.8px]">
          Every flow,{'\n'}one place.
        </KreweText>
        <KreweText className="mt-3 text-[12px] text-krewe-muted2" style={{ lineHeight: 18 }}>
          40 linked screens · Tap any screen to open it.
        </KreweText>
      </View>

      <View className="px-6 pb-8">
        {flowGroups.map((group) => (
          <View key={group.title} className="mt-5">
            <KreweText
              weight="extrabold"
              className="mb-2 text-[11px] tracking-[0.8px] text-krewe-violet"
              style={{ lineHeight: 16 }}
            >
              {group.title}
            </KreweText>
            <View className="overflow-hidden rounded-[21px] bg-white px-4">
              {group.items.map((item, idx) => (
                <Pressable
                  key={item.path}
                  onPress={() => goToScreen(item.path)}
                  className="min-h-[52px] flex-row items-center active:opacity-75"
                  style={
                    idx < group.items.length - 1
                      ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
                      : undefined
                  }
                >
                  <KreweText
                    weight="extrabold"
                    className="w-8 shrink-0 text-[11px] text-krewe-muted5"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </KreweText>
                  <KreweText
                    weight="bold"
                    className="min-w-0 flex-1 pr-2 text-[13px]"
                    style={{ lineHeight: 18 }}
                  >
                    {item.label}
                  </KreweText>
                  <View className="shrink-0">
                    <KreweIcon name="chevron" size={18} />
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </View>
    </KreweShell>
  );
}
