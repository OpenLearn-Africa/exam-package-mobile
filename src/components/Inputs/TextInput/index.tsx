import React, { ReactNode, useState } from 'react';
import {
  TextInput as TextInputNative,
  StyleSheet,
  TextInputProps,
  View,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import { Eye, EyeOff } from 'lucide-react-native';
import { FieldError } from 'react-hook-form';

interface InputProps extends TextInputProps {
  label?: string;
  disabled?: boolean;
  isPassword?: boolean;
  isNumeric?: boolean;
  prefix?: string;
  error?: { message: string } | FieldError;
  endAdornment?: ReactNode;
}

const formatNumber = (value: string) => {
  const cleaned = value.replace(/[^\d]/g, '');
  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const unformatNumber = (value: string) => value.replace(/,/g, '');

const TextInput: React.FC<InputProps> = ({
  style,
  label,
  error,
  disabled,
  isPassword,
  isNumeric,
  prefix,
  endAdornment,
  value,
  onChangeText,
  ...rest
}) => {
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isSecure = isPassword && !showPassword;

  const handleToggleShow = () => setShowPassword((prev) => !prev);

  const handleFocus = () => {
    setIsFocused(true);
    if (isNumeric && typeof value === 'string') {
      onChangeText?.(unformatNumber(value));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (isNumeric && typeof value === 'string') {
      onChangeText?.(formatNumber(value));
    }
  };

  const handleChangeText = (text: string) => {
    if (isNumeric) {
      const numeric = text.replace(/[^\d]/g, '');
      onChangeText?.(numeric);
    } else {
      onChangeText?.(text);
    }
  };

  return (
    <View>
      {label && <Text style={[styles.label, { color: theme.colors.mainText }]}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: disabled ? theme.colors.grey2 : theme.colors.grey1,
            borderColor: error
              ? theme.colors.error
              : isFocused
                ? theme.colors.primary
                : 'transparent',
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
      >
        {prefix && (
          <Text style={[styles.affix, { color: theme.colors.secondaryText }]}>{prefix}</Text>
        )}
        <TextInputNative
          style={[styles.input, { color: theme.colors.mainText }]}
          placeholderTextColor={theme.colors.grey3}
          editable={!disabled}
          secureTextEntry={isSecure}
          autoCapitalize="none"
          keyboardType={isNumeric ? 'numeric' : rest.keyboardType}
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={value}
          onChangeText={handleChangeText}
          {...rest}
        />
        {endAdornment ? (
          endAdornment
        ) : isPassword ? (
          <TouchableOpacity onPress={handleToggleShow} style={styles.icon} disabled={disabled}>
            {showPassword ? (
              <EyeOff size={20} color={theme.colors.secondaryText} />
            ) : (
              <Eye size={20} color={theme.colors.secondaryText} />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
      {error && (
        <Text style={[styles.errorText, { color: theme.colors.error }]}>{error?.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontSize: 14,
    textTransform: 'none',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 32,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 14,
    textTransform: 'none',
  },
  icon: {
    marginLeft: 10,
  },
  affix: {
    fontSize: 14,
    marginHorizontal: 4,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
});

export default TextInput;
