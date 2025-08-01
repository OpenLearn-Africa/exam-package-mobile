import { SafeAreaView, View } from 'react-native';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import ScreenWrapper from '@/styles/ScreenWrapper';
import Text from '@/components/Text';
import CreatePin from './components/CreatePin';
import EnterOtp from './components/EnterOtp';
import { Pin } from '@/components/PinScreen';
import ModalComponent from '@/components/Modal/ModalComponent';
import ModalWrapper from '@/styles/ModalWrapper';
import { Error, Success } from '@/components/Icons';
import Button from '@/components/Button';
import useSetAccessCode from './hooks/useSetAccessCode';
import useRequestOtp from '@/hooks/useRequestOtp';

const CREATE_PIN = 'CREATE_PIN';
const OTP = 'OTP';

export default function CreateAccessCodeSteps() {
  const { setAccessCode, isLoading, data, error, reset } = useSetAccessCode();
  const { requestOtp, error: reqOtpError, reset: reqOtpReset } = useRequestOtp();

  const { handleLogin, token, currentUser, setUserSession } = useAuth();
  const { theme } = useTheme();

  const [step, setStep] = useState(CREATE_PIN);
  const [pin, setPin] = useState<Pin | undefined>();
  const isError = error || reqOtpError;

  function sendOtp() {
    requestOtp({
      purpose: 'CREATE_ACCESS_CODE',
      user: currentUser?.email,
      channel: 'email',
    });
  }

  function onPinComplete(pin: Pin) {
    setStep(OTP);
    setPin(pin);
    sendOtp();
  }

  function onComplete(otp: string) {
    if (pin) {
      setAccessCode({
        otpCode: otp,
        accessCode: pin.value!,
      });
    }
  }

  async function onFeedback() {
    reqOtpReset();
    reset();

    if (isError) {
      return;
    }

    const newUser = {
      ...currentUser,
      access_code: true,
    };

    setUserSession(true);

    handleLogin({ user: newUser, token });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {step === CREATE_PIN && (
        <SafeAreaView
          style={{ flex: 1, marginVertical: 24, backgroundColor: theme.colors.background }}
        >
          <ScreenWrapper style={{ flex: 1 }}>
            <CreatePin onComplete={onPinComplete} />
          </ScreenWrapper>
        </SafeAreaView>
      )}

      {step === OTP && (
        <SafeAreaView
          style={{ flex: 1, marginVertical: 20, backgroundColor: theme.colors.background }}
        >
          <ScreenWrapper style={{ flex: 1 }}>
            <EnterOtp onSubmit={onComplete} loading={isLoading} onResend={sendOtp} />
          </ScreenWrapper>
        </SafeAreaView>
      )}

      <ModalComponent visible={!!data || !!isError} transparent>
        <ModalWrapper>
          {isError ? <Error /> : <Success />}

          <View style={{ marginTop: 24, gap: 24 }}>
            <Text weight={600} fontSize={20} textAlign="center">
              {isError ? 'Error creating access code' : 'Access code Created'}
            </Text>
            <Text textAlign="center">{isError ? isError : data?.message}</Text>
            <Button text="Continue" onPress={onFeedback} />
          </View>
        </ModalWrapper>
      </ModalComponent>
    </SafeAreaView>
  );
}
