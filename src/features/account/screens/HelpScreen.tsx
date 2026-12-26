import { useState } from 'react';
import { Platform, Pressable, TextInput, type TextStyle, View } from 'react-native';
import { Eyebrow, KreweHeader, KreweIcon, KreweShell, KreweText } from '@/components/krewe';

import { showToast, useAppDispatch } from '@/store';
import { fontFamily, kreweColors } from '@/theme';

export function HelpScreen() {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState('');

  const topics = [
    'Getting discovered',
    'Sending and managing enquiries',
    'Rates, payments and safety',
    'Account and profile',
  ];
  const filteredTopics = search.trim()
    ? topics.filter((t) => t.toLowerCase().includes(search.toLowerCase()))
    : topics;

  return (
    <KreweShell>
      <KreweHeader title="Help" />
      <View className="pb-[22px] pt-3">
        <View className="px-6">
          <Eyebrow>HOW CAN WE HELP?</Eyebrow>
          <KreweText weight="extrabold" className="text-[37px] tracking-[-1.5px]">
            We’re here.
          </KreweText>
        </View>
        <View className="mx-6 mt-[21px] h-[52px] flex-row items-center gap-2.5 rounded-full border border-[#DFDBE7] bg-white px-[17px]">
          <View className="shrink-0">
            <KreweIcon name="search" size={18} color="#9590A2" />
          </View>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search help articles"
            placeholderTextColor="#9590A2"
            selectionColor={kreweColors.violet}
            underlineColorAndroid="transparent"
            className="min-w-0 flex-1 p-0 text-[14px] text-krewe-ink"
            style={[
              { fontFamily: fontFamily.medium },
              Platform.select<TextStyle>({
                web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
                default: {},
              }),
            ]}
          />
        </View>
      </View>

      <View className="mx-6 mb-5">
        <KreweText
          weight="extrabold"
          className="mb-[7px] ml-[3px] text-[10px] tracking-[1px] text-[#9893A4]"
        >
          POPULAR
        </KreweText>
        <View className="overflow-hidden rounded-[18px] bg-white">
          {filteredTopics.length === 0 ? (
            <KreweText className="p-4 text-[10px] text-krewe-muted2">
              No articles matched “{search}”.
            </KreweText>
          ) : (
            filteredTopics.map((topic, idx) => (
              <Pressable
                key={topic}
                onPress={() => dispatch(showToast({ message: `Opened: ${topic}`, tone: 'info' }))}
                className="min-h-[56px] flex-row items-center justify-between gap-2 px-4 py-2 active:opacity-75"
                style={
                  idx < filteredTopics.length - 1
                    ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
                    : undefined
                }
              >
                <KreweText
                  weight="bold"
                  className="min-w-0 flex-1 pr-2 text-[13px]"
                  style={{ lineHeight: 18 }}
                >
                  {topic}
                </KreweText>
                <View className="shrink-0">
                  <KreweIcon name="chevron" size={18} />
                </View>
              </Pressable>
            ))
          )}
        </View>
      </View>

      <View className="mx-6 mt-2 rounded-[23px] bg-krewe-violetSoft p-[19px]">
        <KreweText weight="extrabold" className="text-[16px]">
          Still stuck?
        </KreweText>
        <KreweText className="my-2 text-[11px] leading-[21px] text-krewe-muted">
          Our support team usually replies within a day.
        </KreweText>
        <Pressable
          onPress={() => dispatch(showToast({ message: 'Support chat started!' }))}
          className="mt-1 min-h-[40px] self-start justify-center rounded-full bg-krewe-violet px-4"
        >
          <KreweText weight="extrabold" className="text-[11px] text-white">
            Message support
          </KreweText>
        </Pressable>
      </View>
    </KreweShell>
  );
}
