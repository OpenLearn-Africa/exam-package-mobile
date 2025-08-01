import OTPInput from '@/components/Inputs/OTPInput';
import Text from '@/components/Text';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Button from '@/components/Button';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { ChevronLeft } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import useRequestOtp from '@/hooks/useRequestOtp';
import useVerifyEmailOtp from '../hooks/useVerifyEmailOtp';
//  hiloryolamide+002@gmail.com
export default function VerifyEmail() {
  const route = useRoute();
  const email = (route.params as { email: string }).email;
  const [otp, setOtp] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { verifyEmailOtp, isLoading, error } = useVerifyEmailOtp();
  const { requestOtp, isLoading: loading } = useRequestOtp();

  return (
    <ScreenWrapper style={{ paddingTop: 32 }}>
      <View style={{ marginBottom: 24, marginLeft: -10 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={30} />
        </TouchableOpacity>
      </View>

      <Text weight={700} style={{ fontSize: 24, marginTop: 10 }}>
        Verify your email address
      </Text>

      <Text color="secondaryText" style={{ marginTop: 16 }}>
        We’ve sent a one time OTP to{' '}
        <Text color="mainText" weight={600}>
          {email?.toLowerCase()}.
        </Text>
      </Text>

      <View style={{ marginBottom: 40, marginTop: 30 }}>
        <OTPInput numberOfDigits={6} onFilled={(text) => setOtp(text)} />

        <Text
          style={{
            marginTop: 16,
          }}
        >
          <Text color="mainText" fontSize={12}>
            Didn’t get the code?{' '}
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (!loading) {
                requestOtp({ purpose: 'CREATE_ACCOUNT', user: email, channel: 'email' });
              }
            }}
          >
            <Text color="primary" fontSize={13} style={{ marginBottom: -4 }}>
              {loading ? 'Resending...' : 'Resend'}
            </Text>
          </TouchableOpacity>
        </Text>
      </View>

      {error && (
        <Text textAlign="center" color="error" style={{ marginBottom: 12 }}>
          {error}
        </Text>
      )}
      <Button
        text="Continue"
        disabled={otp.length < 6}
        loading={isLoading}
        onPress={() => {
          verifyEmailOtp(
            {
              otp,
              email,
            },
            {
              onSuccess(response) {
                console.log(response.data?.data);
                navigation.navigate('CreatePassword', { email, token: response.data?.data?.token });
              },
            },
          );
        }}
      />
    </ScreenWrapper>
  );
}
