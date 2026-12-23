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
  web: { outlineWidth: 0 } as unknown as TextStyle,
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
      className={cn('mb-2.5 text-[10px] tracking-[1.5px]', className)}
      style={{ color }}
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
      className="min-h-[40px] items-center justify-center rounded-full border px-[15px] active:opacity-80"
      style={{
        backgroundColor: active ? kreweColors.violet : kreweColors.white,
        borderColor: active ? kreweColors.violet : '#DDD9E5',
      }}
    >
      <KreweText
        weight="bold"
        className="text-[11px]"
        style={{ color: active ? kreweColors.white : kreweColors.muted }}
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
        className={cn(
          'min-h-[59px] rounded-[17px] border bg-white px-[15px] py-[11px]',
          containerClassName,
        )}
        style={{ borderColor: error ? kreweColors.danger : '#E1DDE8' }}
      >
        {label ? (
          <KreweText
            weight="extrabold"
            className="mb-1.5 text-[8px] tracking-[1px] text-krewe-muted2"
          >
            {label}
          </KreweText>
        ) : null}
        <TextInput
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          placeholderTextColor="#9C97A9"
          className="p-0 text-[13px] text-krewe-ink"
          style={[
            {
              fontFamily: fontFamily.bold,
              minHeight: multiline ? 78 : 22,
              lineHeight: multiline ? 19 : undefined,
            },
            noWebOutline,
            style,
          ]}
          {...rest}
        />
      </View>
      {error ? (
        <KreweText weight="semibold" className="ml-2 mt-1 text-[10px] text-krewe-danger">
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
    <View className="mx-6 mb-[17px] mt-1 flex-row rounded-full bg-krewe-chipBg p-1">
      {options.map((option, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(index)}
            className="min-h-[36px] flex-1 items-center justify-center rounded-full"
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
              weight="extrabold"
              className="text-[9px]"
              style={{ color: isActive ? kreweColors.ink : kreweColors.muted2 }}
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
      className="min-h-[53px] flex-row items-center justify-between px-3.5 py-2"
      style={
        borderBottom
          ? { borderBottomWidth: 1, borderBottomColor: kreweColors.lineLight }
          : undefined
      }
    >
      <View className="flex-1 pr-3">
        <KreweText weight="bold" className="text-[11px]">
          {label}
        </KreweText>
        {subtitle ? (
          <KreweText className="mt-0.5 text-[9px] text-krewe-muted2">{subtitle}</KreweText>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#DDD9E5', true: kreweColors.violetSoft }}
        thumbColor={value ? kreweColors.violet : '#FFFFFF'}
      />
    </View>
  );
}
