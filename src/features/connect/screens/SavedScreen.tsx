import { useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  CreatorCard,
  KreweHeader,
  KreweImage,
  KreweShell,
  KreweText,
  SegmentedControl,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { selectPost, useAppDispatch, useAppSelector } from '@/store';

import { goToScreen } from '@/utils/navigation';

export function SavedScreen() {
  const dispatch = useAppDispatch();
  const [tab, setTab] = useState(0);

  const creators = useAppSelector((state) => state.krewe.creators);
  const savedCreatorIds = useAppSelector((state) => state.krewe.savedCreatorIds);
  const posts = useAppSelector((state) => state.krewe.posts);
  const savedPostIds = useAppSelector((state) => state.krewe.savedPostIds);

  const savedCreators = creators.filter((c) => savedCreatorIds.includes(c.id));
  const savedPosts = posts.filter((p) => savedPostIds.includes(p.id));
  const totalSaved = savedCreators.length + savedPosts.length;

  return (
    <KreweShell nav active="home">
      <KreweHeader
        title="Saved"
        action={
          <View className="rounded-full bg-krewe-violetSoft px-[9px] py-1.5">
            <KreweText weight="extrabold" className="text-[11px] text-krewe-violet">
              {totalSaved}
            </KreweText>
          </View>
        }
      />
      <SegmentedControl
        options={[`Creators (${savedCreators.length})`, `Posts (${savedPosts.length})`]}
        activeIndex={tab}
        onChange={setTab}
      />

      {tab === 0 ? (
        savedCreators.length === 0 ? (
          <View className="mx-6 items-center rounded-[24px] bg-white px-6 py-10">
            <KreweText weight="extrabold" className="text-[14px]">
              No saved creators yet
            </KreweText>
            <Pressable
              onPress={() => goToScreen('search')}
              className="mt-4 rounded-full bg-krewe-violet px-4 py-2.5"
            >
              <KreweText weight="extrabold" className="text-[10px] text-white">
                Discover creators
              </KreweText>
            </Pressable>
          </View>
        ) : (
          savedCreators.map((creator) => <CreatorCard key={creator.id} creator={creator} />)
        )
      ) : savedPosts.length === 0 ? (
        <View className="mx-6 items-center rounded-[24px] bg-white px-6 py-10">
          <KreweText weight="extrabold" className="text-[14px]">
            No saved posts yet
          </KreweText>
        </View>
      ) : (
        <View className="flex-row flex-wrap justify-between gap-y-2.5 px-6">
          {savedPosts.map((post) => (
            <Pressable
              key={post.id}
              onPress={() => {
                dispatch(selectPost(post.id));
                goToScreen('content');
              }}
              className="relative h-[196px] w-[48%] min-w-0 justify-end overflow-hidden rounded-[22px]"
              style={{ backgroundColor: post.bg }}
            >
              {post.hasPhoto ? (
                <KreweImage source={ANANYA_IMAGE} fill position={{ top: '12%', left: '50%' }} />
              ) : null}
              <View
                className="relative z-10 px-3 pb-3 pt-2.5"
                style={{
                  backgroundColor: post.hasPhoto
                    ? 'rgba(23, 19, 43, 0.56)'
                    : 'rgba(23, 19, 43, 0.14)',
                }}
              >
                <KreweText
                  weight="extrabold"
                  className="text-[12px]"
                  style={{ color: post.hasPhoto ? '#FFFFFF' : '#17132B' }}
                  numberOfLines={1}
                >
                  {post.label}
                </KreweText>
                <KreweText
                  className="mt-0.5 text-[10px]"
                  style={{ color: post.hasPhoto ? 'rgba(255, 255, 255, 0.82)' : '#3E3852' }}
                  numberOfLines={1}
                >
                  {post.title}
                </KreweText>
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </KreweShell>
  );
}
