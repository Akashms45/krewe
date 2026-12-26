import { useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  FormField,
  KreweHeader,
  KreweIcon,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { showToast, submitReview, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function ReviewScreen() {
  const dispatch = useAppDispatch();
  const creators = useAppSelector((state) => state.krewe.creators);
  const selectedId = useAppSelector((state) => state.krewe.selectedCreatorId);
  const creator = creators.find((c) => c.id === selectedId) ?? creators[0]!;

  const [stars, setStars] = useState(4);
  const [comment, setComment] = useState('');
  const labels = ['Okay', 'Fair', 'Good', 'Great', 'Amazing'];

  const handlePublish = () => {
    dispatch(submitReview({ creatorId: creator.id, rating: stars, comment: comment.trim() }));
    dispatch(showToast({ message: 'Review published! Thank you.' }));
    goToScreen('dashboard');
  };

  return (
    <KreweShell
      stickyFooter={<PrimaryButton onPress={handlePublish}>Publish review</PrimaryButton>}
    >
      <KreweHeader title="Rate & review" />

      <View className="items-center px-6 pb-3 pt-[22px]">
        <View
          className="h-[88px] w-[88px] items-center justify-center overflow-hidden rounded-full"
          style={{ backgroundColor: creator.color }}
        >
          {creator.hasPhoto ? (
            <KreweImage source={ANANYA_IMAGE} style={{ width: 88, height: 88 }} />
          ) : (
            <KreweText weight="extrabold" className="text-[28px] text-krewe-violet">
              {creator.initials}
            </KreweText>
          )}
        </View>
        <KreweText className="mb-1 mt-3.5 text-[11px] text-krewe-muted2">
          How was it working with
        </KreweText>
        <KreweText
          weight="extrabold"
          className="text-center text-[30px]"
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          {creator.name.split(' ')[0]}?
        </KreweText>
        <KreweText className="mt-1 text-[10px] text-krewe-muted4">
          Summer Edit · Completed 12 Jun
        </KreweText>
      </View>

      <View className="mt-5 flex-row justify-center gap-[7px]">
        {[1, 2, 3, 4, 5].map((value) => (
          <Pressable key={value} onPress={() => setStars(value)} className="p-0.5">
            <KreweIcon
              name="star"
              size={34}
              color={kreweColors.violet}
              fill={value <= stars ? kreweColors.violet : 'none'}
            />
          </Pressable>
        ))}
      </View>

      <KreweText weight="extrabold" className="mt-2 text-center text-[11px] text-krewe-violet">
        {labels[stars - 1] ?? 'Great'}
      </KreweText>

      <View className="mx-6 mt-5">
        <FormField
          label="SHARE A FEW WORDS"
          multiline
          value={comment}
          onChangeText={setComment}
          placeholder="What stood out about working together?"
        />
      </View>
    </KreweShell>
  );
}
