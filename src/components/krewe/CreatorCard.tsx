import { Pressable, useWindowDimensions, View } from 'react-native';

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
import { KreweImage } from './KreweImage';
import { KreweText } from './KreweText';

export interface CreatorCardProps {
  creator: CreatorProfile;
  compact?: boolean;
  className?: string;
}

export function CreatorCard({ creator, compact = false, className = '' }: CreatorCardProps) {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isSaved = useAppSelector((state) => state.krewe.savedCreatorIds.includes(creator.id));
  const compactWidth = Math.min(244, Math.max(204, Math.round(width * 0.64)));
  const imageHeight = compact ? 140 : Math.min(220, Math.max(176, Math.round(width * 0.52)));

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
        compact ? '' : 'mx-6 mb-4'
      } ${className}`}
      style={compact ? { width: compactWidth } : undefined}
    >
      <View
        className="relative items-center justify-center overflow-hidden"
        style={{ height: imageHeight, backgroundColor: creator.color }}
      >
        {creator.hasPhoto ? (
          <KreweImage source={ANANYA_IMAGE} />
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
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Remove bookmark' : 'Save creator'}
          className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white/90"
        >
          <KreweIcon
            name="bookmark"
            size={18}
            color={isSaved ? kreweColors.violet : kreweColors.ink}
            fill={isSaved ? kreweColors.violet : 'none'}
          />
        </Pressable>
      </View>

      <View className="flex-row items-center justify-between gap-2 px-4 pb-1 pt-3.5">
        <View className="min-w-0 flex-1">
          <KreweText
            weight="extrabold"
            className="text-[15px] tracking-[-0.2px]"
            style={{ lineHeight: 20 }}
            numberOfLines={1}
          >
            {creator.name}
          </KreweText>
          <KreweText
            className="mt-0.5 text-[11px] text-krewe-muted2"
            style={{ lineHeight: 15 }}
            numberOfLines={1}
          >
            {creator.niche}
          </KreweText>
        </View>
        <View className="shrink-0 items-end">
          <KreweText className="text-[10px] text-[#8F8A9E]" style={{ lineHeight: 13 }}>
            from
          </KreweText>
          <KreweText weight="extrabold" className="text-[14px]" style={{ lineHeight: 18 }}>
            {creator.rate}
          </KreweText>
        </View>
      </View>

      <View className="mb-3.5 mt-1 flex-row items-center gap-1.5 px-4">
        <KreweText
          className="flex-shrink text-[11px] text-krewe-muted2"
          style={{ lineHeight: 15 }}
          numberOfLines={1}
        >
          {creator.city}
        </KreweText>
        <KreweText className="text-[11px] text-krewe-muted2" style={{ lineHeight: 15 }}>
          •
        </KreweText>
        <KreweIcon name="star" size={12} color={kreweColors.violet} fill={kreweColors.violet} />
        <KreweText
          weight="semibold"
          className="text-[11px] text-krewe-muted2"
          style={{ lineHeight: 15 }}
        >
          {creator.rating.toFixed(1)}
        </KreweText>
      </View>
    </Pressable>
  );
}
