import {
  Platform,
  Pressable,
  Switch,
  TextInput,
  type TextInputProps,
  type TextStyle,
  View,
} from 'react-native';

import { fontFamily, kreweColors } from '@/theme';
import { cn } from '@/utils';

import { KreweText } from './KreweText';

const noWebOutline = Platform.select<TextStyle>({
  web: { outlineStyle: 'none', outlineWidth: 0 } as unknown as TextStyle,
  default: {},
});

export function ProgressBar({ step, total = 5 }: { step: number; total?: number }) {
  return (
    <View className="mx-6 mb-6 flex-row gap-1.5">
      {Array.from({ length: total }, (_, idx) => {
        const done = idx + 1 <= step;
        return (
          <View
            key={idx}
            className="h-1 flex-1 rounded-full"
            style={{ backgroundColor: done ? kreweColors.violet : '#E0DDE7' }}
          />
        );
      })}
    </View>
  );
}

export function Eyebrow({
  children,
  color = kreweColors.violet,
  className,
}: {
  children: string;
  color?: string;
  className?: string;
}) {
  return (
    <KreweText
      weight="extrabold"
      className={cn('mb-2.5 text-[10px] tracking-[1.4px]', className)}
      style={{ color, lineHeight: 14 }}
    >
      {children}
    </KreweText>
  );
}

export interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export function Chip({ label, active = false, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className="min-h-[40px] items-center justify-center rounded-full border px-4 active:opacity-80"
      style={{
        backgroundColor: active ? kreweColors.violet : kreweColors.white,
        borderColor: active ? kreweColors.violet : '#DDD9E5',
      }}
    >
      <KreweText
        weight="bold"
        className="text-[12px] tracking-[-0.1px]"
        style={{
          lineHeight: 16,
          color: active ? kreweColors.white : kreweColors.muted,
        }}
      >
        {label}
      </KreweText>
    </Pressable>
  );
}

export interface FormFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export function FormField({
  label,
  error,
  containerClassName,
  multiline,
  style,
  ...rest
}: FormFieldProps) {
  return (
    <View>
      <View
        className={cn('min-h-[62px] rounded-[17px] border bg-white px-4 py-3', containerClassName)}
        style={{ borderColor: error ? kreweColors.danger : '#E1DDE8' }}
      >
        {label ? (
          <KreweText
            weight="extrabold"
            className="mb-1.5 text-[10px] tracking-[0.9px] text-krewe-muted2"
            style={{ lineHeight: 13 }}
          >
            {label}
          </KreweText>
        ) : null}
        <TextInput
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          placeholderTextColor="#9C97A9"
          selectionColor={kreweColors.violet}
          underlineColorAndroid="transparent"
          className="p-0 text-[14px] text-krewe-ink"
          style={[
            {
              fontFamily: fontFamily.semibold,
              minHeight: multiline ? 82 : 22,
              lineHeight: multiline ? 20 : 20,
            },
            noWebOutline,
            style,
          ]}
          {...rest}
        />
      </View>
      {error ? (
        <KreweText
          weight="semibold"
          className="ml-2 mt-1 text-[11px] text-krewe-danger"
          style={{ lineHeight: 15 }}
        >
          {error}
        </KreweText>
      ) : null}
    </View>
  );
}

export interface SegmentedControlProps {
  options: string[];
  activeIndex: number;
  onChange: (index: number) => void;
}

export function SegmentedControl({ options, activeIndex, onChange }: SegmentedControlProps) {
  return (
    <View className="mx-6 mb-4 mt-1 flex-row rounded-full bg-krewe-chipBg p-1">
      {options.map((option, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(index)}
            className="min-h-[38px] min-w-0 flex-1 items-center justify-center rounded-full"
            style={
              isActive
                ? {
                    backgroundColor: kreweColors.white,
                    shadowColor: kreweColors.ink,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.08,
                    shadowRadius: 6,
                    elevation: 2,
                  }
                : undefined
            }
          >
            <KreweText
              weight="bold"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.82}
              className="px-2 text-center text-[11px] tracking-[-0.1px]"
              style={{
                lineHeight: 14,
                color: isActive ? kreweColors.ink : kreweColors.muted2,
              }}
            >
              {option}
            </KreweText>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ToggleRow({
  label,
  value,
  onValueChange,
  subtitle,
  borderBottom = true,
}: {
  label: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  borderBottom?: boolean;
}) {
  return (
    <View
      className="min-h-[56px] flex-row items-center justify-between px-4 py-2.5"
      style={
        borderBottom
          ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
          : undefined
      }
    >
      <View className="min-w-0 flex-1 pr-3">
        <KreweText weight="bold" className="text-[13px]" style={{ lineHeight: 18 }}>
          {label}
        </KreweText>
        {subtitle ? (
          <KreweText className="mt-0.5 text-[11px] text-krewe-muted2" style={{ lineHeight: 15 }}>
            {subtitle}
          </KreweText>
        ) : null}
      </View>
      <View className="shrink-0">
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#DDD9E5', true: kreweColors.violetSoft }}
          thumbColor={value ? kreweColors.violet : '#FFFFFF'}
        />
      </View>
    </View>
  );
}
