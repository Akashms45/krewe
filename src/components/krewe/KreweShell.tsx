import { type ComponentRef, type ReactNode, type RefObject } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { kreweColors } from '@/theme';

import { BottomNav } from './BottomNav';

export interface KreweShellProps {
  children: ReactNode;
  nav?: boolean;
  active?: string;
  backgroundColor?: string;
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
  scrollable = true,
  stickyFooter,
  scrollRef,
}: KreweShellProps) {
  const bottomPadding = nav ? 112 : stickyFooter ? 108 : 28;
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
          >
            {children}
          </ScrollView>
        ) : (
          <View style={{ flex: 1, paddingBottom: nav ? 90 : 0 }}>{children}</View>
        )}

        {stickyFooter ? (
          <View
            className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-6 pt-3"
            style={{
              backgroundColor,
              borderTopWidth: 1,
              borderTopColor: 'rgba(226, 222, 233, 0.5)',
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
