import { type ComponentRef, type ReactNode, type RefObject } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { kreweColors } from '@/theme';

import { BottomNav } from './BottomNav';

export interface KreweShellProps {
  children: ReactNode;
  nav?: boolean;
  active?: string;
  backgroundColor?: string;
  footerBackgroundColor?: string;
  scrollable?: boolean;
  stickyFooter?: ReactNode;
  statusBarStyle?: 'light' | 'dark';
  scrollRef?: RefObject<ComponentRef<typeof ScrollView> | null>;
}

export function KreweShell({
  children,
  nav = false,
  active = 'home',
  backgroundColor = kreweColors.canvas,
  footerBackgroundColor,
  scrollable = true,
  stickyFooter,
  scrollRef,
}: KreweShellProps) {
  const insets = useSafeAreaInsets();
  const safeBottom = Math.max(insets.bottom, 16);
  const bottomPadding = nav ? 88 + safeBottom : stickyFooter ? 112 + safeBottom : 24 + safeBottom;
  const isWeb = Platform.OS === 'web';

  const content = (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {scrollable ? (
          <ScrollView
            ref={scrollRef}
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: bottomPadding }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            {children}
          </ScrollView>
        ) : (
          <View
            style={{
              flex: 1,
              paddingBottom: nav ? 88 + safeBottom : stickyFooter ? 104 + safeBottom : safeBottom,
            }}
          >
            {children}
          </View>
        )}

        {stickyFooter ? (
          <View
            className="absolute bottom-0 left-0 right-0 z-10 px-6 pt-3"
            style={{
              backgroundColor: footerBackgroundColor ?? backgroundColor,
              paddingBottom: Math.max(insets.bottom, 18),
              borderTopWidth: footerBackgroundColor ? 1 : 0,
              borderTopColor: kreweColors.lineLight,
            }}
          >
            {stickyFooter}
          </View>
        ) : null}

        {nav ? <BottomNav active={active} /> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );

  if (isWeb) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: kreweColors.stage,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            flex: 1,
            width: '100%',
            maxWidth: 420,
            maxHeight: 860,
            overflow: 'hidden',
            backgroundColor,
            boxShadow: '0 22px 65px rgba(23,19,43,0.18)',
          }}
        >
          {content}
        </View>
      </View>
    );
  }

  return content;
}
