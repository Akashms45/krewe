import { useState } from 'react';
import { View } from 'react-native';
import {
  FormField,
  KreweHeader,
  KreweImage,
  KreweShell,
  KreweText,
  PrimaryButton,
} from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { sendEnquiry, showToast, useAppDispatch, useAppSelector } from '@/store';

import { goToScreen } from '@/utils/navigation';

export function EnquiryScreen() {
  const dispatch = useAppDispatch();
  const creators = useAppSelector((state) => state.krewe.creators);
  const selectedId = useAppSelector((state) => state.krewe.selectedCreatorId);
  const creator = creators.find((c) => c.id === selectedId) ?? creators[0]!;

  const [deliverable, setDeliverable] = useState('UGC video');
  const [budget, setBudget] = useState('₹ 6,000');
  const [timeline, setTimeline] = useState('Within 2 weeks');
  const [message, setMessage] = useState(
    `Hi ${creator.name.split(' ')[0]}! We’re launching a summer edit and love your natural, story-led style. We’d love one 30-sec reel...`,
  );
  const [error, setError] = useState('');

  const handleSend = () => {
    if (!deliverable.trim() || !message.trim()) {
      setError('Please describe what you need and add a message.');
      return;
    }
    setError('');
    dispatch(
      sendEnquiry({
        creatorId: creator.id,
        deliverable: deliverable.trim(),
        budget: budget.trim() || creator.rate,
        timeline: timeline.trim() || 'Flexible',
        message: message.trim(),
      }),
    );
    dispatch(showToast({ message: `Enquiry sent to ${creator.name}!` }));
    goToScreen('chat');
  };

  return (
    <KreweShell stickyFooter={<PrimaryButton onPress={handleSend}>Send enquiry</PrimaryButton>}>
      <KreweHeader title="Send enquiry" />

      <View className="mx-6 mb-5 flex-row items-center rounded-[22px] bg-krewe-violetSoft p-3.5">
        <View
          className="h-[57px] w-[57px] shrink-0 items-center justify-center overflow-hidden rounded-[17px]"
          style={{ backgroundColor: creator.color }}
        >
          {creator.hasPhoto ? (
            <KreweImage source={ANANYA_IMAGE} style={{ width: 57, height: 57 }} />
          ) : (
            <KreweText weight="extrabold" className="text-[16px] text-krewe-violet">
              {creator.initials}
            </KreweText>
          )}
        </View>
        <View className="ml-3 min-w-0 flex-1">
          <KreweText weight="extrabold" className="text-[10px] text-krewe-violet" numberOfLines={1}>
            ENQUIRY TO
          </KreweText>
          <KreweText weight="extrabold" className="mt-1 text-[13px]" numberOfLines={1}>
            {creator.name}
          </KreweText>
          <KreweText className="mt-[3px] text-[10px] text-krewe-muted" numberOfLines={1}>
            {creator.replyTime}
          </KreweText>
        </View>
      </View>

      <View className="gap-3.5 px-6">
        <FormField
          label="WHAT DO YOU NEED?"
          value={deliverable}
          onChangeText={(text) => {
            setError('');
            setDeliverable(text);
          }}
        />
        <FormField label="BUDGET" value={budget} onChangeText={setBudget} />
        <FormField label="TIMELINE" value={timeline} onChangeText={setTimeline} />
        <FormField
          label="TELL THEM ABOUT THE IDEA"
          multiline
          value={message}
          onChangeText={(text) => {
            setError('');
            setMessage(text);
          }}
          error={error}
        />
      </View>
    </KreweShell>
  );
}
