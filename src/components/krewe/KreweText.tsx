import { Text, type TextProps } from 'react-native';

import { fontFamily, type FontWeightKey } from '@/theme';
import { cn } from '@/utils';

export interface KreweTextProps extends TextProps {
  weight?: FontWeightKey;
  className?: string;
}

export function KreweText({ weight = 'regular', className, style, ...rest }: KreweTextProps) {
  return (
    <Text
      className={cn('text-krewe-ink', className)}
      style={[{ fontFamily: fontFamily[weight] }, style]}
      {...rest}
    />
  );
}
