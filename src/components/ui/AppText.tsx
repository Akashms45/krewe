import { Text, type TextProps } from 'react-native';

import { cn } from '@/utils';

export type AppTextVariant = 'title' | 'subtitle' | 'body' | 'caption';

const variantClasses: Record<AppTextVariant, string> = {
  title: 'text-2xl font-bold text-content dark:text-content-inverse',
  subtitle: 'text-base font-semibold text-content dark:text-content-inverse',
  body: 'text-sm text-content-secondary dark:text-content-muted',
  caption: 'text-xs text-content-muted',
};

export interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  className?: string;
}

export function AppText({ variant = 'body', className, ...rest }: AppTextProps) {
  return <Text className={cn(variantClasses[variant], className)} {...rest} />;
}
