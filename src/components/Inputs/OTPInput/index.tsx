import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { OtpInput as OtpInputComponent } from 'react-native-otp-entry';

type Props = {
  error?: {
    message: string;
  };
  numberOfDigits?: number;
  onFilled?: (text: string) => void;
  onTextChange: (text: string) => void;
};
export default function OTPInput({ error, numberOfDigits = 6, onFilled, onTextChange }: Props) {
  const { theme } = useTheme();
  return (
    <View>
      <OtpInputComponent
        numberOfDigits={numberOfDigits}
        focusColor={theme.colors.primary}
        autoFocus={false}
        hideStick={true}
        placeholder="******"
        blurOnFilled={true}
        disabled={false}
        type="numeric"
        secureTextEntry={false}
        focusStickBlinkingDuration={500}
        onFocus={() => console.log('Focused')}
        onBlur={() => console.log('Blurred')}
        onTextChange={onTextChange}
        onFilled={onFilled}
        textInputProps={{
          accessibilityLabel: 'One-Time Password',
        }}
        textProps={{
          accessibilityRole: 'text',
          accessibilityLabel: 'OTP digit',
          allowFontScaling: false,
        }}
        theme={{
          containerStyle: styles.container,
          pinCodeContainerStyle: !error
            ? { ...styles.pinCodeContainer, borderColor: theme.colors.grey5 }
            : { ...styles.pinCodeContainer, borderColor: theme.colors.error },
          pinCodeTextStyle: styles.pinCodeText,
          placeholderTextStyle: styles.placeholderText,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  pinCodeContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },

  pinCodeText: {
    fontSize: 16,
    fontWeight: 600,
  },
  placeholderText: {
    fontSize: 25,
    alignSelf: 'center',
    paddingTop: 7,
  },
});
