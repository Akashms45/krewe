import { Image, type ImageContentPosition, type ImageProps } from 'expo-image';
import { StyleSheet } from 'react-native';

export interface KreweImageProps extends Omit<ImageProps, 'contentFit' | 'contentPosition'> {
  position?: ImageContentPosition;
  fill?: boolean;
}

/**
 * Production image wrapper built on expo-image.
 * Uses full-bleed cover scaling and portrait-safe top framing so faces stay centered inside every card.
 * Pass `fill` to pin edge-to-edge inside an unpadded `relative overflow-hidden` container.
 */
export function KreweImage({
  position = { top: '14%', left: '50%' },
  fill = false,
  style,
  transition = 180,
  ...rest
}: KreweImageProps) {
  return (
    <Image
      contentFit="cover"
      contentPosition={position}
      transition={transition}
      style={[fill ? StyleSheet.absoluteFill : { width: '100%', height: '100%' }, style]}
      {...rest}
    />
  );
}
