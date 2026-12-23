import { Image, Pressable, View } from 'react-native';

import { ANANYA_IMAGE } from '@/constants';
import {
  selectCreator,
  showToast,
  toggleSaveCreator,
  useAppDispatch,
  useAppSelector,
  type CreatorProfile,
} from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

import { KreweIcon } from './KreweIcon';
import { KreweText } from './KreweText';

export interface CreatorCardProps {
  creator: CreatorProfile;
  compact?: boolean;
  className?: string;
}

export function CreatorCard({ creator, compact = false, className = '' }: CreatorCardProps) {
  const dispatch = useAppDispatch();
  const isSaved = useAppSelector((state) => state.krewe.savedCreatorIds.includes(creator.id));

  const handleOpen = () => {
    dispatch(selectCreator(creator.id));
    goToScreen('creator');
  };

  const handleToggleSave = () => {
    dispatch(toggleSaveCreator(creator.id));
    dispatch(
      showToast({
        message: isSaved ? `Removed ${creator.name}` : `Saved ${creator.name}`,
        tone: 'info',
      }),
    );
  };

  return (
    <Pressable
      onPress={handleOpen}
      className={`overflow-hidden rounded-[24px] border border-krewe-lineLight bg-white active:opacity-95 ${
        compact ? 'w-[240px]' : 'mx-6 mb-3.5'
      } ${className}`}
    >
      <View
        className="relative items-center justify-center overflow-hidden"
        style={{ height: compact ? 140 : 210, backgroundColor: creator.color }}
      >
        {creator.hasPhoto ? (
          <Image
            source={ANANYA_IMAGE}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <KreweText weight="extrabold" className="text-[34px] text-krewe-violet">
            {creator.initials}
          </KreweText>
        )}

        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            handleToggleSave();
          }}
          accessibilityLabel={isSaved ? 'Remove bookmark' : 'Save creator'}
          className="absolute right-3 top-3 h-[39px] w-[39px] items-center justify-center rounded-full bg-white/90"
        >
          <KreweIcon
            name="bookmark"
            size={18}
            color={isSaved ? kreweColors.violet : kreweColors.ink}
            fill={isSaved ? kreweColors.violet : 'none'}
          />
        </Pressable>
      </View>

      <View className="flex-row items-center justify-between px-[15px] pb-1 pt-3.5">
        <View>
          <KreweText weight="extrabold" className="text-[14px]">
            {creator.name}
          </KreweText>
          <KreweText className="mt-1 text-[9px] text-krewe-muted2">{creator.niche}</KreweText>
        </View>
        <View className="items-end">
          <KreweText className="text-[8px] text-[#8F8A9E]">from</KreweText>
          <KreweText weight="extrabold" className="text-[13px]">
            {creator.rate}
          </KreweText>
        </View>
      </View>

      <View className="mb-3.5 mt-[3px] flex-row items-center gap-1.5 px-[15px]">
        <KreweText className="text-[9px] text-krewe-muted2">{creator.city}</KreweText>
        <KreweText className="text-[9px] text-krewe-muted2">•</KreweText>
        <KreweIcon name="star" size={12} color={kreweColors.violet} fill={kreweColors.violet} />
        <KreweText weight="semibold" className="text-[9px] text-krewe-muted2">
          {creator.rating.toFixed(1)}
        </KreweText>
      </View>
    </Pressable>
  );
}
