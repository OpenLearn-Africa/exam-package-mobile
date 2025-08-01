import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View, Platform, Keyboard } from 'react-native';
import OTPInput from '@/components/Inputs/OTPInput';
import Text from '@/components/Text';
import Button from '@/components/Button';
import { OtpCountdown } from '@/components/OtpCountdown';
import { useAuth } from '@/hooks/useAuth';

export default function EnterOtp({
  onSubmit,
  loading,
  onResend,
}: {
  loading: boolean;
  onSubmit(otp: string): void;
  onResend(): void;
}) {
  const [otp, setOtp] = useState('');
  const { currentUser } = useAuth();

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [resendActive, setResendActive] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true); // or some other action
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false); // or some other action
    });

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (otp.length === 6) {
      Keyboard.dismiss();
    }
  }, [otp]);

  const getPadding = () => {
    if (isKeyboardVisible) {
      if (Platform.OS === 'ios') return 250;
    }

    return 0;
  };

  const isValid = otp.length === 6;

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <View>
        <View style={{ marginTop: 42 }}>
          <Text fontSize={20} weight={600} color="primaryBlack" style={{ marginBottom: 10 }}>
            Enter OTP code to verify
          </Text>
          <Text color="secondaryText" style={{ lineHeight: 20 }}>
            Enter the 6 - digit code sent to your email {currentUser?.email}{' '}
            {currentUser?.phone && `and your phone number +${currentUser?.phone}`}
          </Text>
        </View>

        <View style={{ marginTop: 50 }}>
          <OTPInput
            numberOfDigits={6}
            onTextChange={(text) => {
              setOtp(text);
            }}
          />
        </View>

        <View style={{ marginTop: 25 }}>
          {resendActive ? (
            <TouchableOpacity onPress={onResend}>
              <Text textAlign="center">Didn’t receive code? Resend</Text>
            </TouchableOpacity>
          ) : (
            <OtpCountdown
              timeout={60}
              handleCompleted={() => setResendActive(true)}
              textPosition="center"
            />
          )}
        </View>
      </View>

      <View style={{ paddingBottom: getPadding() }}>
        <Button
          text="Continue"
          onPress={() => {
            onSubmit(otp);
          }}
          disabled={!isValid}
          loading={loading}
        />
      </View>
    </View>
  );
}
