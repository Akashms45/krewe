import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { screenPaths, type ScreenPath } from '@/constants';
import { renderScreen } from '@/features';

const validScreenSet = new Set<string>(screenPaths);

function resolveScreen(param: string | string[] | undefined): ScreenPath {
  const raw = Array.isArray(param) ? param[0] : param;
  if (raw && validScreenSet.has(raw)) {
    return raw as ScreenPath;
  }
  return 'welcome';
}

export default function DynamicKreweRoute() {
  const params = useLocalSearchParams<{ screen?: string | string[] }>();
  const screen = resolveScreen(params.screen);
  const isDarkBg = screen === 'splash' || screen === 'live';

  return (
    <>
      <StatusBar style={isDarkBg ? 'light' : 'dark'} />
      {renderScreen(screen)}
    </>
  );
}
