import { useEffect } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { clearToast, useAppDispatch, useAppSelector } from '@/store';
import { kreweColors } from '@/theme';

import { KreweIcon } from './KreweIcon';
import { KreweText } from './KreweText';

export function ToastBanner() {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const toast = useAppSelector((state) => state.krewe.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      dispatch(clearToast());
    }, 2600);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  const bg =
    toast.tone === 'error'
      ? kreweColors.danger
      : toast.tone === 'info'
        ? kreweColors.violet
        : kreweColors.ink;

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-4 right-4 z-50 items-center"
      style={[
        { top: Math.max(insets.top, 12) + 8 },
        Platform.OS === 'web'
          ? { maxWidth: 388, alignSelf: 'center', left: 0, right: 0, marginHorizontal: 'auto' }
          : undefined,
      ]}
    >
      <Pressable
        onPress={() => dispatch(clearToast())}
        className="max-w-full flex-row items-center gap-2 rounded-2xl px-4 py-2.5"
        style={{
          backgroundColor: bg,
          shadowColor: kreweColors.ink,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.22,
          shadowRadius: 16,
          elevation: 8,
        }}
      >
        <View className="shrink-0">
          <KreweIcon
            name={toast.tone === 'error' ? 'x' : 'star'}
            size={14}
            color={toast.tone === 'success' ? kreweColors.lime : kreweColors.white}
            fill={toast.tone === 'success' ? kreweColors.lime : 'none'}
          />
        </View>
        <KreweText
          weight="bold"
          className="flex-shrink text-[12px] text-white"
          style={{ lineHeight: 16 }}
        >
          {toast.message}
        </KreweText>
      </Pressable>
    </View>
  );
}
