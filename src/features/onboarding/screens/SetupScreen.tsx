import { useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import {
  Chip,
  Eyebrow,
  FormField,
  KreweHeader,
  KreweIcon,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
  ProgressBar,
} from '@/components/krewe';
import { ANANYA_IMAGE, type ScreenPath } from '@/constants';
import {
  addPortfolioSlot,
  showToast,
  toggleCreatorType,
  toggleNiche,
  updateProfile,
  useAppDispatch,
  useAppSelector,
} from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

const CREATOR_TYPES = [
  'UGC creator',
  'Influencer',
  'Photographer',
  'Videographer',
  'Writer',
  'Designer',
];

const NICHES = ['Fashion', 'Beauty', 'Lifestyle', 'Food', 'Travel', 'Tech', 'Fitness', 'Finance'];

export function SetupScreen({
  step,
}: {
  step: 'setup-basic' | 'setup-type' | 'setup-niche' | 'setup-portfolio';
}) {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isCompact = width < 360;
  const profile = useAppSelector((state) => state.krewe.profile);
  const [error, setError] = useState('');

  const config: Record<
    typeof step,
    {
      stepNumber: number;
      eyebrow: string;
      title: string;
      desc: string;
      next: ScreenPath;
      cta: string;
    }
  > = {
    'setup-basic': {
      stepNumber: 1,
      eyebrow: 'THE BASICS',
      title: 'Tell us about you.',
      desc: 'This is how people will recognise you.',
      next: 'setup-type',
      cta: 'Next: creator type',
    },
    'setup-type': {
      stepNumber: 2,
      eyebrow: 'YOUR STYLE',
      title: 'What kind of creator are you?',
      desc: 'Pick all that fit. You can update these later.',
      next: 'setup-niche',
      cta: 'Next: niche & rates',
    },
    'setup-niche': {
      stepNumber: 3,
      eyebrow: 'GET SPECIFIC',
      title: 'What do you create?',
      desc: 'Choose your niches and set a starting rate.',
      next: 'setup-portfolio',
      cta: 'Next: show your work',
    },
    'setup-portfolio': {
      stepNumber: 4,
      eyebrow: 'SHOW YOUR WORK',
      title: 'Add your best pieces.',
      desc: 'Three strong examples are enough to start.',
      next: 'setup-preview',
      cta: 'Preview profile',
    },
  };

  const current = config[step];

  const handleNext = () => {
    if (step === 'setup-basic' && !profile.name.trim()) {
      setError('Display name is required.');
      return;
    }
    if (step === 'setup-type' && profile.creatorTypes.length === 0) {
      setError('Pick at least one creator type.');
      return;
    }
    if (step === 'setup-niche' && profile.niches.length === 0) {
      setError('Select at least one niche.');
      return;
    }
    setError('');
    goToScreen(current.next);
  };

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <KreweShell stickyFooter={<PrimaryButton onPress={handleNext}>{current.cta}</PrimaryButton>}>
      <KreweHeader title={`Step ${current.stepNumber} of 5`} />
      <ProgressBar step={current.stepNumber} />

      <View className="px-6 pb-[22px]">
        <Eyebrow>{current.eyebrow}</Eyebrow>
        <KreweText
          weight="extrabold"
          className={
            isCompact
              ? 'text-[30px] leading-[33px] tracking-[-1.3px]'
              : 'text-[35px] leading-[37px] tracking-[-1.6px]'
          }
        >
          {current.title}
        </KreweText>
        <KreweText className="mt-3 text-[12px] leading-[19px] text-krewe-muted">
          {current.desc}
        </KreweText>
        {error ? (
          <KreweText weight="semibold" className="mt-2 text-[11px] text-krewe-danger">
            {error}
          </KreweText>
        ) : null}
      </View>

      {step === 'setup-basic' ? (
        <View className="gap-3.5 px-6">
          <Pressable
            onPress={() => {
              dispatch(updateProfile({ hasPhoto: !profile.hasPhoto }));
              dispatch(
                showToast({
                  message: profile.hasPhoto ? 'Using initials avatar' : 'Profile photo added',
                  tone: 'info',
                }),
              );
            }}
            className="relative mx-auto mb-1.5 h-[82px] w-[82px] items-center justify-center overflow-visible rounded-full bg-krewe-violetSoft"
          >
            {profile.hasPhoto ? (
              <KreweImage
                source={ANANYA_IMAGE}
                style={{ width: 82, height: 82, borderRadius: 41 }}
              />
            ) : (
              <KreweText weight="extrabold" className="text-[25px] text-krewe-violet">
                {initials || 'AR'}
              </KreweText>
            )}
            <View className="absolute -right-[3px] bottom-0 h-8 w-8 items-center justify-center rounded-full border-[3px] border-krewe-canvas bg-krewe-ink">
              <KreweIcon name="plus" size={16} color={kreweColors.white} />
            </View>
          </Pressable>

          <FormField
            label="DISPLAY NAME"
            value={profile.name}
            onChangeText={(text) => {
              setError('');
              dispatch(updateProfile({ name: text }));
            }}
            placeholder="Your full name"
          />
          <FormField
            label="USERNAME"
            value={profile.handle}
            onChangeText={(text) => dispatch(updateProfile({ handle: text }))}
            autoCapitalize="none"
            placeholder="@yourhandle"
          />
          <FormField
            label="CITY"
            value={profile.city}
            onChangeText={(text) => dispatch(updateProfile({ city: text }))}
            placeholder="City, State"
          />
        </View>
      ) : null}

      {step === 'setup-type' ? (
        <View className="flex-row flex-wrap justify-between gap-y-2.5 px-6">
          {CREATOR_TYPES.map((type, idx) => {
            const picked = profile.creatorTypes.includes(type);
            return (
              <Pressable
                key={type}
                onPress={() => {
                  setError('');
                  dispatch(toggleCreatorType(type));
                }}
                className="min-h-[86px] w-[48%] min-w-0 justify-between rounded-[20px] border-[1.5px] p-3.5 active:opacity-85"
                style={{
                  backgroundColor: picked ? kreweColors.violet : kreweColors.white,
                  borderColor: picked ? kreweColors.violet : '#E0DCE7',
                }}
              >
                <KreweText
                  weight="extrabold"
                  className="text-[11px]"
                  style={{ color: picked ? kreweColors.violetMid : kreweColors.muted5 }}
                >
                  0{idx + 1}
                </KreweText>
                <KreweText
                  weight="extrabold"
                  className="text-[12px]"
                  style={{ color: picked ? kreweColors.white : kreweColors.ink }}
                >
                  {type}
                </KreweText>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {step === 'setup-niche' ? (
        <View className="gap-3.5 px-6">
          <View className="flex-row flex-wrap gap-2">
            {NICHES.map((niche) => (
              <Chip
                key={niche}
                label={niche}
                active={profile.niches.includes(niche)}
                onPress={() => {
                  setError('');
                  dispatch(toggleNiche(niche));
                }}
              />
            ))}
          </View>
          <FormField
            label="STARTING RATE (₹)"
            value={profile.rate}
            keyboardType="number-pad"
            onChangeText={(text) => dispatch(updateProfile({ rate: text.replace(/[^\d]/g, '') }))}
            placeholder="4500"
          />
          <View className="flex-row flex-wrap items-center justify-between gap-1 px-1">
            <KreweText className="flex-shrink text-[11px] text-krewe-muted2">
              Typical range for UGC in {profile.city.split(',')[0] || 'your city'}
            </KreweText>
            <KreweText weight="extrabold" className="shrink-0 text-[11px]">
              ₹3k – ₹8k
            </KreweText>
          </View>
        </View>
      ) : null}

      {step === 'setup-portfolio' ? (
        <View className="gap-3.5 px-6">
          <View className="flex-row gap-[9px]">
            {[0, 1, 2].map((slot) => {
              const filled = slot < profile.portfolioCount;
              const palette = [kreweColors.violetSoft, kreweColors.pinkDeep, kreweColors.lime];
              const labels = ['COBALT', 'LOOK 02', 'REEL 03'];

              return filled ? (
                <View
                  key={slot}
                  className="aspect-square flex-1 items-center justify-center overflow-hidden rounded-[17px]"
                  style={{ backgroundColor: palette[slot] }}
                >
                  {slot === 0 ? (
                    <KreweImage source={ANANYA_IMAGE} />
                  ) : (
                    <KreweText weight="extrabold" className="text-[11px]">
                      {labels[slot]}
                    </KreweText>
                  )}
                </View>
              ) : (
                <Pressable
                  key={slot}
                  onPress={() => {
                    dispatch(addPortfolioSlot());
                    dispatch(showToast({ message: `Added portfolio item ${slot + 1}` }));
                  }}
                  className="aspect-square flex-1 items-center justify-center gap-1.5 rounded-[17px] border-[1.5px] border-dashed border-[#CEC9D8] bg-white active:opacity-80"
                >
                  <KreweIcon name="plus" size={20} color={kreweColors.muted2} />
                  <KreweText className="text-[11px] text-krewe-muted2">Add work</KreweText>
                </Pressable>
              );
            })}
          </View>
          <FormField
            label="INSTAGRAM"
            value={profile.instagram}
            autoCapitalize="none"
            onChangeText={(text) => dispatch(updateProfile({ instagram: text }))}
          />
          <FormField
            label="YOUTUBE OR WEBSITE"
            value={profile.website}
            autoCapitalize="none"
            onChangeText={(text) => dispatch(updateProfile({ website: text }))}
            placeholder="Paste a link"
          />
        </View>
      ) : null}
    </KreweShell>
  );
}
