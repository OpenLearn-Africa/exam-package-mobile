import OTPInput from '@/components/Inputs/OTPInput';
import Text from '@/components/Text';
import React, { useState } from 'react';
import { View } from 'react-native';
import Button from '@/components/Button';

export default function OTPForm({ email }: { email: string }) {
  const [, setOtp] = useState('');

  return (
    <View>
      <Text color="secondaryText" style={{ marginTop: 16 }}>
        An OTP has been sent to your email address{' '}
        <Text color="mainText" weight={600}>
          {email?.toLowerCase()}.
        </Text>
      </Text>

      <View style={{ marginBottom: 40, marginTop: 30 }}>
        <OTPInput numberOfDigits={6} onFilled={(text) => setOtp(text)} />
      </View>

      <Button text="Continue" />
    </View>
  );
}
