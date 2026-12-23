import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';

import {
  KreweHeader,
  KreweIcon,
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
            className="relative h-[220px] w-[48.4%] justify-end overflow-hidden rounded-[22px] p-[13px]"
            style={{ backgroundColor: item.bg }}
          >
            {item.hasPhoto ? (
              <Image
                source={ANANYA_IMAGE}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            ) : null}
            <View className="absolute bottom-0 left-0 right-0 top-1/2 bg-[#17132B]/60" />
            <KreweText weight="extrabold" className="z-10 text-[12px] text-white" numberOfLines={1}>
              {item.label}
            </KreweText>
            <KreweText className="z-10 mt-1 text-[8px] text-white/75" numberOfLines={1}>
              {item.status === 'draft' ? 'Draft' : `${item.views} views`}
            </KreweText>
          </Pressable>
        ))}
      </View>
    </KreweShell>
  );
}
