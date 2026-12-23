import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { AppText, ScreenContainer } from '@/components';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found', headerShown: true }} />
      <ScreenContainer className="items-center justify-center">
        <View className="items-center gap-3">
          <AppText variant="title">Screen not found</AppText>
          <AppText className="text-center">
            The route you tried to open does not exist in this app.
          </AppText>
          <Link
            href={{ pathname: '/[screen]', params: { screen: 'welcome' } }}
            className="mt-2 rounded-full bg-krewe-violet px-5 py-3"
          >
            <AppText className="font-semibold text-white">Go to Welcome</AppText>
          </Link>
        </View>
      </ScreenContainer>
    </>
  );
}
