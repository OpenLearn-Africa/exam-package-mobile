import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Text from '../Text';
import { ChevronLeft, LogOut } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

const isIos = Platform.OS === 'ios';

export type Pin = {
  value: string;
  arrayValue: (string | number)[];
  clear: () => void;
};

type PinScreenProps = {
  onChange?: (data: { value: string; arrayValue: (string | number)[] }) => void;
  onComplete?: (data: Pin) => void;
  onForgotPin?: () => void;
  clearOnComplete?: boolean;
  onLogout?: () => void;
  componentSpacing?: number;
  length?: number;
};

export default function PinScreen({
  onChange,
  onComplete,
  onForgotPin,
  clearOnComplete,
  onLogout,
  length = 6,
  //   componentSpacing,
}: PinScreenProps) {
  const defaultValue = Array(length).fill('');
  const { theme } = useTheme();

  const [value, setValue] = useState<(string | number)[]>(defaultValue);

  const handleInputPin = (val: number) => {
    const pinList = [...value];
    const hasValue = pinList.filter((item) => item || item === 0);

    if (hasValue.length === length) {
      if (onComplete) {
        setTimeout(() => {
          onComplete({
            value: value.join(''),
            arrayValue: value,
            clear: () => setValue(defaultValue),
          });
        }, 200);
        if (clearOnComplete) setValue(defaultValue);
      }
      return;
    }

    pinList[hasValue.length] = val;
    setValue([...pinList]);

    if (hasValue.length + 1 === length && onComplete) {
      setTimeout(() => {
        onComplete({
          value: [...pinList].join(''),
          arrayValue: [...pinList],
          clear: () => setValue(defaultValue),
        });
      });
      if (clearOnComplete) setValue(defaultValue);
    }
  };

  useEffect(() => {
    if (onChange) {
      onChange({
        value: value.join(''),
        arrayValue: value,
      });
    }
  }, [value]);

  const handleBackSpace = () => {
    const pinList = [...value];
    const hasValue = pinList.filter((item) => item || item === 0);

    if (hasValue.length) {
      pinList[hasValue.length - 1] = '';
      setValue([...pinList]);
    }
  };

  const inputs = [
    { action: () => handleInputPin(1), value: '1' },
    { action: () => handleInputPin(2), value: '2' },
    { action: () => handleInputPin(3), value: '3' },
    { action: () => handleInputPin(4), value: '4' },
    { action: () => handleInputPin(5), value: '5' },
    { action: () => handleInputPin(6), value: '6' },
    { action: () => handleInputPin(7), value: '7' },
    { action: () => handleInputPin(8), value: '8' },
    { action: () => handleInputPin(9), value: '9' },
    {
      action: onLogout ? onLogout : () => null,
      value: onLogout ? <LogOut /> : '',
    },
    { action: () => handleInputPin(0), value: '0' },
    {
      action: handleBackSpace,
      value: <ChevronLeft />,
    },
  ];

  return (
    <View>
      <View style={styles.pinViewWrapper}>
        {value.map((item, index) => (
          <View
            key={`pin-${index}`}
            style={[
              styles.pinViewContent,
              {
                backgroundColor: item || item === 0 ? theme.colors.neutral : theme.colors.grey2,
                borderColor: theme.colors.grey2,
              },
            ]}
          ></View>
        ))}
      </View>

      {onForgotPin && (
        <Text color="secondaryText" textAlign="center" style={styles.forgotPinText}>
          Forgot PIN?
        </Text>
      )}

      <View style={styles.onScreenNumberWrapper}>
        {inputs.map((item, index) => (
          <View key={`input-${index}`} style={styles.onScreenNumberItem}>
            <TouchableOpacity onPress={item.action}>
              <View
                style={[
                  styles.onScreenNumberContent,
                  {
                    backgroundColor: theme.colors.grey1,
                  },
                ]}
              >
                <Text fontSize={16} style={styles.onScreenNumberText} weight={500}>
                  {item.value}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  forgotPinText: { marginTop: 20 },
  pinViewWrapper: { flexDirection: 'row', justifyContent: 'center', gap: 20 },
  pinViewContent: {
    width: 16,
    height: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinText: {
    fontSize: 25,
    lineHeight: 40,
    height: 30,
    width: 12,
  },
  onScreenNumberWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '90%',
    marginHorizontal: 'auto',
    justifyContent: 'space-between',
    marginTop: 50,
  },
  onScreenNumberItem: {
    width: '32.3%',
    textAlign: 'center',
    marginHorizontal: 'auto',
    marginBottom: isIos ? 20 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onScreenNumberContent: {
    width: isIos ? 64 : 50,
    height: isIos ? 64 : 50,
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onScreenNumberText: {},
});
