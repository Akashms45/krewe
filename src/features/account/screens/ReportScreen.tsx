import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Eyebrow, KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';

import { addReport, showToast, useAppDispatch } from '@/store';
import { kreweColors } from '@/theme';
import { goToScreen } from '@/utils/navigation';

export function ReportScreen() {
  const dispatch = useAppDispatch();
  const [selected, setSelected] = useState('Spam or scam');
  const options = [
    'Spam or scam',
    'Harassment or bullying',
    'Inappropriate content',
    'Impersonation',
    'Something else',
  ];

  return (
    <KreweShell
      stickyFooter={
        <PrimaryButton
          onPress={() => {
            dispatch(addReport(selected));
            dispatch(showToast({ message: 'Report submitted privately.' }));
            goToScreen('settings');
          }}
        >
          Submit report
        </PrimaryButton>
      }
    >
      <KreweHeader title="Report a problem" />
      <View className="px-6 pb-[22px]">
        <Eyebrow>TELL US WHAT HAPPENED</Eyebrow>
        <KreweText weight="extrabold" className="text-[35px] leading-[37px] tracking-[-1.6px]">
          Help us make{'\n'}krewe. safer.
        </KreweText>
        <KreweText className="mt-3 text-[12px] leading-[19px] text-krewe-muted">
          Your report is private. We’ll review it and take action where needed.
        </KreweText>
      </View>

      <View className="mx-6">
        {options.map((option) => {
          const isSelected = selected === option;
          return (
            <Pressable
              key={option}
              onPress={() => setSelected(option)}
              className="min-h-[54px] flex-row items-center justify-between gap-3 border-b border-[#E3DFE8] py-2"
            >
              <KreweText weight="bold" className="min-w-0 flex-1 pr-2 text-[12px]">
                {option}
              </KreweText>
              <View
                className="h-[19px] w-[19px] shrink-0 rounded-full border-[1.5px]"
                style={{
                  borderColor: isSelected ? kreweColors.violet : '#C4BFCE',
                  backgroundColor: isSelected ? kreweColors.violet : 'transparent',
                }}
              />
            </Pressable>
          );
        })}
      </View>
    </KreweShell>
  );
}
