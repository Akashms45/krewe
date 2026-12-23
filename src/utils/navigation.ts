import { router } from 'expo-router';

import { type ScreenPath } from '@/constants';

export function goToScreen(screen: ScreenPath): void {
  router.push({ pathname: '/[screen]', params: { screen } });
}

export function replaceScreen(screen: ScreenPath): void {
  router.replace({ pathname: '/[screen]', params: { screen } });
}

export function goBackSafe(fallback: ScreenPath = 'welcome'): void {
  if (router.canGoBack()) {
    router.back();
  } else {
    replaceScreen(fallback);
  }
}
