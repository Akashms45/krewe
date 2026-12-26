import { useState } from 'react';
import { Pressable, View } from 'react-native';

import {
  KreweHeader,
  KreweIcon,
  KreweImage,
  KreweShell,
  KreweText,
  SegmentedControl,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { selectPost, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function MyContentScreen() {
  const dispatch = useAppDispatch();
  const [tab, setTab] = useState(0);
  const posts = useAppSelector((state) => state.krewe.posts);

  const published = posts.filter((p) => p.status === 'published');
  const drafts = posts.filter((p) => p.status === 'draft');
  const list = tab === 0 ? published : drafts;

  return (
    <KreweShell nav active="my-profile">
      <KreweHeader
        title="My content"
        action={
          <Pressable
            onPress={() => goToScreen('upload')}
            className="h-[39px] w-[39px] items-center justify-center rounded-full bg-krewe-violet"
          >
            <KreweIcon name="plus" size={18} color={kreweColors.white} />
          </Pressable>
        }
      />

      <SegmentedControl
        options={[`Published · ${published.length}`, `Drafts · ${drafts.length}`]}
        activeIndex={tab}
        onChange={setTab}
      />

      <View className="flex-row flex-wrap justify-between gap-y-2.5 px-6">
        {list.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              dispatch(selectPost(item.id));
              goToScreen('content');
            }}
            className="relative h-[210px] w-[48%] min-w-0 justify-end overflow-hidden rounded-[22px]"
            style={{ backgroundColor: item.bg }}
          >
            {item.hasPhoto ? (
              <KreweImage source={ANANYA_IMAGE} fill position={{ top: '12%', left: '50%' }} />
            ) : null}
            <View
              className="relative z-10 px-[13px] pb-[13px] pt-2.5"
              style={{
                backgroundColor: item.hasPhoto
                  ? 'rgba(23, 19, 43, 0.56)'
                  : 'rgba(23, 19, 43, 0.14)',
              }}
            >
              <KreweText
                weight="extrabold"
                className="text-[12px]"
                style={{ color: item.hasPhoto ? '#FFFFFF' : '#17132B' }}
                numberOfLines={1}
              >
                {item.label}
              </KreweText>
              <KreweText
                className="mt-1 text-[10px]"
                style={{ color: item.hasPhoto ? 'rgba(255, 255, 255, 0.8)' : '#3E3852' }}
                numberOfLines={1}
              >
                {item.status === 'draft' ? 'Draft' : `${item.views} views`}
              </KreweText>
            </View>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
