import { View, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { cn } from '@/utils';

export interface ScreenContainerProps extends ViewProps {
  edges?: Edge[];
  className?: string;
}

export function ScreenContainer({
  edges = ['top', 'bottom', 'left', 'right'],
  className,
  children,
  ...rest
}: ScreenContainerProps) {
  return (
    <SafeAreaView edges={edges} className="flex-1 bg-surface-muted dark:bg-surface-dark">
      <View className={cn('flex-1 px-4', className)} {...rest}>
        {children}
      </View>
    </SafeAreaView>
  );
}
