import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { FormField, KreweHeader, KreweShell, KreweText, PrimaryButton } from '@/components/krewe';
import { ANANYA_IMAGE } from '@/constants';
import { showToast, updateProfile, useAppDispatch, useAppSelector } from '@/store';

import { goToScreen } from '@/utils/navigation';

export function EditProfileScreen() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.krewe.profile);

  const [name, setName] = useState(profile.name);
  const [handle, setHandle] = useState(profile.handle);
  const [city, setCity] = useState(profile.city);
  const [bio, setBio] = useState(profile.bio);
  const [rate, setRate] = useState(profile.rate);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      setError('Display name is required.');
      return;
    }
    dispatch(
      updateProfile({
        name: name.trim(),
        handle: handle.trim() || '@creator',
        city: city.trim(),
        bio: bio.trim(),
        rate: rate.replace(/[^\d]/g, '') || '4500',
      }),
    );
    dispatch(showToast({ message: 'Profile changes saved!' }));
    goToScreen('my-profile');
  };

  return (
    <KreweShell stickyFooter={<PrimaryButton onPress={handleSave}>Save changes</PrimaryButton>}>
      <KreweHeader title="Edit profile" />

      <View className="mb-5 mt-2 items-center">
        <Image
          source={ANANYA_IMAGE}
          style={{ width: 91, height: 91, borderRadius: 45.5, marginBottom: 8 }}
          resizeMode="cover"
        />
        <Pressable onPress={() => dispatch(showToast({ message: 'Photo updated', tone: 'info' }))}>
          <KreweText weight="extrabold" className="text-[9px] text-krewe-violet">
            Change photo
          </KreweText>
        </Pressable>
      </View>

      <View className="gap-3.5 px-6">
        <FormField
          label="DISPLAY NAME"
          value={name}
          onChangeText={(text) => {
            setError('');
            setName(text);
          }}
          error={error}
        />
        <FormField label="USERNAME" value={handle} onChangeText={setHandle} autoCapitalize="none" />
        <FormField label="CITY" value={city} onChangeText={setCity} />
        <FormField label="BIO" multiline value={bio} onChangeText={setBio} />
        <FormField
          label="STARTING RATE (₹)"
          value={rate}
          keyboardType="number-pad"
          onChangeText={setRate}
        />
      </View>
    </KreweShell>
  );
}
