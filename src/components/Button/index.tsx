import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import Text from '../Text';

type Props = {
  text: string;
  variant?: 'primary' | 'secondary' | 'default' | 'black';
  disabled?: boolean;
  onPress?: () => void;
  loading?: boolean;
};

const VARIANTS = {
  primary: {
    container: { backgroundColor: '#EA8820' },
    text: { color: '#FFFFFF' },
    disabledContainer: { backgroundColor: '#F5C185' },
    disabledText: { color: '#FFFFFF' },
  },
  secondary: {
    container: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EA8820' },
    text: { color: '#EA8820' },
    disabledContainer: { backgroundColor: '#FFFFFF', borderColor: '#F5C185' },
    disabledText: { color: '#F5C185' },
  },
  default: {
    container: { backgroundColor: '#F2F2F2' },
    text: { color: '#000000' },
    disabledContainer: { backgroundColor: '#E0E0E0' },
    disabledText: { color: '#9E9E9E' },
  },
  black: {
    container: { backgroundColor: '#242424' },
    text: { color: '#FFFFFF' },
    disabledContainer: { backgroundColor: '#4D4D4D' },
    disabledText: { color: '#BDBDBD' },
  },
};

export default function Button({
  text,
  variant = 'primary',
  disabled = false,
  loading,
  ...rest
}: Props) {
  const stylesForVariant = VARIANTS[variant as keyof typeof VARIANTS] || VARIANTS.primary;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        stylesForVariant.container,
        disabled && stylesForVariant.disabledContainer,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text
          weight={600}
          style={[styles.text, stylesForVariant.text, disabled && stylesForVariant.disabledText]}
        >
          {text}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 54,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  text: {
    fontSize: 15,
    textAlign: 'center',
  },
});
