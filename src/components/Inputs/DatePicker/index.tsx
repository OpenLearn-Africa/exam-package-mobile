import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import DatePickerComponent from 'react-native-date-picker';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import { FieldError } from 'react-hook-form';

interface DateInputProps {
  label?: string;
  value?: Date;
  onChange?: (date: Date) => void;
  error?: FieldError | { message: string } | null;
  disabled?: boolean;
  minimumDate?: Date;
  maximumDate?: Date;
  placeholder?: string;
}

const DatePicker: React.FC<DateInputProps> = ({
  label,
  value,
  onChange,
  error,
  disabled,
  minimumDate,
  maximumDate,
  placeholder,
}) => {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <View>
      {label && <Text style={[styles.label, { color: theme.colors.mainText }]}>{label}</Text>}

      <TouchableOpacity
        style={[
          styles.inputContainer,
          {
            backgroundColor: disabled ? theme.colors.grey2 : theme.colors.grey1,
            borderColor: error ? theme.colors.error : open ? theme.colors.primary : 'transparent',
            opacity: disabled ? 0.5 : 1,
          },
        ]}
        onPress={() => !disabled && setOpen(true)}
        activeOpacity={0.8}
      >
        <Text
          style={{
            color: value ? theme.colors.mainText : theme.colors.grey3,
            fontSize: 14,
          }}
        >
          {value ? value.toDateString() : placeholder || 'Select date'}
        </Text>
      </TouchableOpacity>

      {error && (
        <Text style={[styles.errorText, { color: theme.colors.error }]}>{error?.message}</Text>
      )}

      <DatePickerComponent
        modal
        mode="date"
        open={open}
        date={value || new Date()}
        onConfirm={(date) => {
          setOpen(false);
          onChange?.(date);
        }}
        onCancel={() => setOpen(false)}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
        theme="light"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontSize: 14,
  },
  inputContainer: {
    borderRadius: 32,
    paddingHorizontal: 15,
    height: 50,
    justifyContent: 'center',
    borderWidth: 1,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
});

export default DatePicker;
