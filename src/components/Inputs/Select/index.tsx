import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, FlatList, Pressable } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import { FieldError } from 'react-hook-form';

interface Option {
  label: string;
  value: string;
}

interface SelectInputProps {
  label?: string;
  disabled?: boolean;
  error?: { message: string } | FieldError;
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  style?: object;
  onClick?: () => void;
}

const SelectInput: React.FC<SelectInputProps> = ({
  label,
  error,
  disabled,
  options,
  value,
  onChange,
  placeholder,
  style,
  onClick,
}) => {
  const { theme } = useTheme();
  const [isModalVisible, setModalVisible] = useState(false);
  const selectedOption = options?.find((opt) => opt.value === value);

  const handleSelect = (val: string) => {
    onChange(val);
    setModalVisible(false);
  };

  return (
    <View>
      {label && <Text style={[styles.label, { color: theme.colors.mainText }]}>{label}</Text>}
      <TouchableOpacity
        onPress={() => {
          if (onClick) {
            onClick();
            return;
          }
          return !disabled && setModalVisible(true);
        }}
        style={[
          styles.inputContainer,
          {
            backgroundColor: disabled ? theme.colors.grey2 : theme.colors.grey1,
            borderColor: error ? theme.colors.error : 'transparent',
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
        activeOpacity={0.7}
      >
        <Text
          style={{ color: selectedOption || value ? theme.colors.mainText : theme.colors.grey3 }}
        >
          {selectedOption?.label || value || placeholder || 'Select an option'}
        </Text>
        <ChevronDown size={18} color={theme.colors.secondaryText} />
      </TouchableOpacity>

      {error && (
        <Text style={[styles.errorText, { color: theme.colors.error }]}>{error.message}</Text>
      )}

      <Modal transparent visible={isModalVisible} animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleSelect(item.value)} style={styles.option}>
                  <Text
                    style={{
                      color: item.value === value ? theme.colors.primary : theme.colors.mainText,
                    }}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 32,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    marginHorizontal: 20,
    borderRadius: 10,
    maxHeight: '60%',
    padding: 10,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
});

export default SelectInput;
