import React, { useState } from 'react';
import {
  View,
  TextInput as RNTextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import { FieldError } from 'react-hook-form';

interface PhoneInputProps extends TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: { message: string } | FieldError;
  disabled?: boolean;
  placeholder?: string;
}

const countries = [
  { code: '+234', name: 'Nigeria' },
  { code: '+1', name: 'USA' },
  { code: '+44', name: 'UK' },
  { code: '+91', name: 'India' },
];

const PhoneInput: React.FC<PhoneInputProps> = ({
  label,
  value,
  onChangeText,
  error,
  disabled,
  placeholder = 'Enter phone number',
  style,
  ...rest
}) => {
  const { theme } = useTheme();
  const [selectedCode, setSelectedCode] = useState('+234');
  const [modalVisible, setModalVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleNumberChange = (text: string) => {
    // Remove anything that's not a number and limit to 10 digits
    const numericText = text.replace(/[^0-9]/g, '').slice(0, 10);
    onChangeText(numericText);
  };

  const selectCountry = (code: string) => {
    setSelectedCode(code);
    setModalVisible(false);
  };

  const borderColor = error
    ? theme.colors.error
    : isFocused
      ? theme.colors.primary
      : theme.colors.grey2;

  return (
    <View style={{ marginBottom: error ? 4 : 0 }}>
      {label && (
        <Text style={{ marginBottom: 6, fontSize: 14, color: theme.colors.mainText }}>{label}</Text>
      )}
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.grey1,
            borderColor: borderColor,
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
      >
        <TouchableOpacity
          onPress={() => !disabled && setModalVisible(true)}
          style={styles.codeContainer}
        >
          <Text style={{ fontSize: 14 }}>{selectedCode}</Text>
        </TouchableOpacity>
        <RNTextInput
          style={[styles.input, { color: theme.colors.mainText }]}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.grey3}
          keyboardType="numeric"
          value={value}
          onChangeText={handleNumberChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          editable={!disabled}
          maxLength={10} // Ensures the input does not accept more than 10 characters
          {...rest}
        />
      </View>

      {!!error && (
        <Text style={{ marginTop: 4, color: theme.colors.error || 'red', fontSize: 12 }}>
          {error?.message}
        </Text>
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <Pressable onPress={() => selectCountry(item.code)} style={styles.countryItem}>
                  <Text style={{ fontSize: 16 }}>{`${item.name} (${item.code})`}</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 32,
    paddingHorizontal: 12,
    height: 50,
    borderWidth: 1,
  },
  codeContainer: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    textTransform: 'none',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    maxHeight: '50%',
  },
  countryItem: {
    paddingVertical: 12,
  },
});

export default PhoneInput;
