import { Pressable, useWindowDimensions, View } from 'react-native';
import { Eyebrow, KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import { setIntent, useAppDispatch } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function ChooseScreen() {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isCompact = width < 360;

  return (
    <KreweShell>
      <KreweHeader title="" />
      <View className="px-6 pb-7 pt-[22px]">
        <Eyebrow>NO LABELS, NO LIMITS</Eyebrow>
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[34px] leading-[36px] tracking-[-1.6px]'
              : 'text-[40px] leading-[41px] tracking-[-1.9px]'
          }
        >
          What brings you{'\n'}here today?
        </KreweText>
        <KreweText className="mt-[17px] text-[13px] leading-[21px] text-krewe-muted">
          You can do both anytime. This just helps us personalise your start.
        </KreweText>
      </View>

      <View className="gap-[13px] px-6">
        <Pressable
          onPress={() => {
            dispatch(setIntent('discover'));
            goToScreen('home');
          }}
          className="min-h-[100px] flex-row items-center gap-[13px] rounded-[24px] border-[1.5px] border-[#E0DCE8] bg-white p-4 active:opacity-90"
        >
          <View className="h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] bg-krewe-violetSoft">
            <KreweIcon name="search" color={kreweColors.violet} />
          </View>
          <View className="min-w-0 flex-1">
            <KreweText weight="extrabold" className="text-[14px]">
              Discover creators
            </KreweText>
            <KreweText className="mt-1.5 text-[11px] leading-[19px] text-krewe-muted2">
              Find people for your next idea
            </KreweText>
          </View>
          <View className="shrink-0">
            <KreweIcon name="chevron" size={20} color={kreweColors.ink} />
          </View>
        </Pressable>

        <Pressable
          onPress={() => {
            dispatch(setIntent('create'));
            goToScreen('setup-basic');
          }}
          className="min-h-[100px] flex-row items-center gap-[13px] rounded-[24px] border-[1.5px] border-[#E0DCE8] bg-white p-4 active:opacity-90"
        >
          <View className="h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] bg-krewe-ink">
            <KreweIcon name="plus" color={kreweColors.white} />
          </View>
          <View className="min-w-0 flex-1">
            <KreweText weight="extrabold" className="text-[14px]">
              Put my work out there
            </KreweText>
            <KreweText className="mt-1.5 text-[11px] leading-[19px] text-krewe-muted2">
              Create a profile and get discovered
            </KreweText>
          </View>
          <View className="shrink-0">
            <KreweIcon name="chevron" size={20} color={kreweColors.ink} />
          </View>
        </Pressable>
      </View>

      <Pressable onPress={() => goToScreen('home')} className="mt-[22px] items-center py-2">
        <KreweText weight="extrabold" className="text-[12px] text-krewe-muted">
          I’ll explore first
        </KreweText>
      </Pressable>
    </KreweShell>
  );
}
