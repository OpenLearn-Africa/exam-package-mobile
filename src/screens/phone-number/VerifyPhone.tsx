import OTPInput from '@/components/Inputs/OTPInput';
import Text from '@/components/Text';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Button from '@/components/Button';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { ChevronLeft } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import useAddPhoneNumber from './hooks/useAddPhoneNumber';
import useVerifyPhoneNumber from './hooks/useVerifyPhoneNumber';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';

export default function VerifyPhone() {
  const [otp, setOtp] = useState('');
  const route = useRoute();
  const phone = (route.params as { phone: string }).phone;
  const Navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { addPhoneNumber, isLoading, error } = useAddPhoneNumber();
  const {
    verifyPhoneNumber,
    isLoading: loading,
    error: error2,
    reset,
    data,
  } = useVerifyPhoneNumber();

  useEffect(() => {
    if (error2) {
      setOtp('');
    }
  }, [error2]);

  console.log(data);

  return (
    <ScreenWrapper style={{ paddingTop: 32 }}>
      <View style={{ marginBottom: 24, marginLeft: -10 }}>
        <TouchableOpacity onPress={() => Navigation.goBack()}>
          <ChevronLeft size={30} />
        </TouchableOpacity>
      </View>

      <Text weight={700} style={{ fontSize: 24, marginTop: 10 }}>
        Verify your phone number
      </Text>

      <Text color="secondaryText" style={{ marginTop: 16 }}>
        We’ve sent a one time OTP to{' '}
        <Text color="mainText" weight={600}>
          {phone?.toLowerCase()}.
        </Text>
      </Text>

      <View style={{ marginBottom: 40, marginTop: 30 }}>
        <OTPInput
          numberOfDigits={6}
          onTextChange={(text) => {
            setOtp(text);
          }}
          {...((error || error2) && {
            message: error || error2 || '',
          })}
        />
        {(error || error2) && (
          <Text style={{ marginTop: 8 }} color="error">
            {capitalizeFirstLetter(error || error2 || '')}
          </Text>
        )}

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
              addPhoneNumber(
                { phone },
                {
                  onSuccess() {
                    // Show alert for success
                  },
                },
              );
              reset();
            }}
          >
            <Text color="primary" fontSize={13} style={{ marginBottom: -4 }}>
              {isLoading ? 'Resending...' : 'Resend'}
            </Text>
          </TouchableOpacity>
        </Text>
      </View>

      <Button
        text="Continue"
        loading={loading}
        disabled={otp.length < 6}
        onPress={() => {
          verifyPhoneNumber(
            {
              otp,
              phone,
            },
            {
              onSuccess() {
                Navigation.navigate('CreateAccessCode');
              },
            },
          );
        }}
      />
    </ScreenWrapper>
  );
}
