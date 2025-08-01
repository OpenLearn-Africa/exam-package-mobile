import {
  Platform,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  Image,
  ImageSourcePropType,
} from 'react-native';

import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import ScreenWrapper from '@/styles/ScreenWrapper';
import ArrowLong from '@/assets/images/arrow-right-long.png';
import Text from '@/components/Text';
import SecurityQuestions from './SecurityQuestions';
import HeaderNav from '@/components/HeaderNav';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import { Pin } from '@/components/PinScreen';
import ModalComponent from '@/components/Modal/ModalComponent';
import ModalWrapper from '@/styles/ModalWrapper';
import { Error, Success } from '@/components/Icons';
import Button from '@/components/Button';
import useRequestOtp from '@/hooks/useRequestOtp';
import useSetTransactionPin from '@/hooks/useSetTransactionPin';
import CreatePin from './CreatePin';
import EnterOtp from './EnterOtp';

const CREATE_PIN = 'CREATE_PIN';
const OTP = 'OTP';
const SECURITY_QUESTIONS = 'SECURITY_QUESTIONS';

export default function CreateSecurityCode({
  onContinue,
  onBack,
  message,
}: {
  onContinue?: () => void;
  onBack?: () => void;
  message?: string;
}) {
  const Navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();

  const isAndroid = Platform.OS === 'android';

  const {
    data,
    isLoading,
    setTransactionPin,
    error: errorPin,
    reset: resetPin,
  } = useSetTransactionPin();
  const { requestOtp, error: reqOtpError, reset: reqOtpReset } = useRequestOtp();

  const { handleLogin, token, currentUser } = useAuth();
  const { theme } = useTheme();

  const [step, setStep] = useState(SECURITY_QUESTIONS);
  const steps = [SECURITY_QUESTIONS, CREATE_PIN, OTP];
  const [pin, setPin] = useState<Pin | undefined>();
  const [answers, setAnswers] = useState<Array<{ question: string; answer: string }> | []>([]);
  const isError = reqOtpError || errorPin;

  const goBack = () => {
    const stepIndex = steps.indexOf(step);
    if (stepIndex > 0) return setStep(steps[stepIndex - 1]);

    if (onBack) {
      onBack();
      return;
    }

    Navigation.goBack();
  };

  function sendOtp() {
    requestOtp({
      purpose: 'CREATE_PIN',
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
      const payload = {
        secureQue: answers.map((item) => ({
          question_id: item.question,
          answer: item.answer,
        })),
        otpCode: otp,
        txnPin: pin.value!,
      };
      setTransactionPin(payload);
    }
  }

  async function onFeedback() {
    reqOtpReset();
    resetPin();

    if (isError) {
      return;
    }

    const newUser = {
      ...currentUser,
      txn_pin: true,
    };
    handleLogin({ user: newUser, token });

    if (onContinue) {
      onContinue();
    }
  }

  const renderSteps = (
    <View style={styles.stepTracker}>
      {steps.map((item, index) => {
        const active = steps.indexOf(step) >= index;
        return (
          <View key={item}>
            <View
              style={[
                styles.stepTrackerItem,
                {
                  backgroundColor: active ? theme.colors.primary : theme.colors.transparent,
                  borderColor: active ? theme.colors.primary : theme.colors.grey3,
                },
              ]}
            >
              <Text fontSize={20} color={active ? 'background' : 'neutral'}>
                {index + 1}
              </Text>
            </View>
            {index + 1 !== steps.length && (
              <Image source={ArrowLong as ImageSourcePropType} style={styles.stepArrow} />
            )}
          </View>
        );
      })}
    </View>
  );

  const forwardStepRender = (
    <>
      <HeaderNav title={steps.indexOf(step) > 0 ? '' : 'Create Transaction PIN'} onBack={goBack} />
      {step === SECURITY_QUESTIONS && (
        <View style={{ marginBottom: 24 }}>
          <Text fontSize={20} weight={600} style={{ marginBottom: 12 }}>
            Create a Transaction PIN
          </Text>
          <Text color="secondaryText" style={{ lineHeight: 20 }}>
            Create a 4-digit transaction PIN to complete your transactions.
          </Text>
        </View>
      )}

      <View>{renderSteps}</View>
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {step === SECURITY_QUESTIONS && (
        <ScreenWrapper style={{ marginBottom: isAndroid ? 30 : 40, marginTop: 24, flex: 1 }}>
          {forwardStepRender}

          <View style={{ marginTop: 50, flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
              <SecurityQuestions
                onSubmit={(ans) => {
                  setStep(CREATE_PIN);
                  setAnswers(ans);
                }}
              />
            </ScrollView>
          </View>
        </ScreenWrapper>
      )}

      {step === CREATE_PIN && (
        <SafeAreaView
          style={{ flex: 1, marginVertical: 24, backgroundColor: theme.colors.background }}
        >
          <ScreenWrapper style={{ flex: 1 }}>
            {forwardStepRender}
            <ScrollView>
              <CreatePin type="transactionPin" onComplete={onPinComplete} />
            </ScrollView>
          </ScreenWrapper>
        </SafeAreaView>
      )}

      {step === OTP && (
        <SafeAreaView
          style={{ flex: 1, marginVertical: 20, backgroundColor: theme.colors.background }}
        >
          <ScreenWrapper style={{ flex: 1 }}>
            {forwardStepRender}
            <EnterOtp onSubmit={onComplete} loading={isLoading} onResend={sendOtp} />
          </ScreenWrapper>
        </SafeAreaView>
      )}

      <ModalComponent visible={!!data || !!isError} transparent>
        <ModalWrapper>
          {isError ? <Error /> : <Success />}

          <View style={{ marginTop: 24, gap: 24 }}>
            <Text weight={600} fontSize={20} textAlign="center">
              {isError ? 'Error creating transaction PIN' : 'Transaction PIN Created'}
            </Text>
            <Text textAlign="center">{isError ? isError : message || data?.message}</Text>
            <Button text="Continue" onPress={onFeedback} />
          </View>
        </ModalWrapper>
      </ModalComponent>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {},
  header: {
    marginBottom: 30,
  },
  refreshIcon: {
    width: 16,
    height: 16,
  },
  stepTracker: { flexDirection: 'row' },
  stepTrackerItem: {
    width: 40,
    height: 40,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 53,
    borderWidth: 1,
    borderStyle: 'dashed',
    position: 'relative',
  },
  stepArrow: {
    position: 'absolute',
    width: 52,
    height: 15,
    right: 1,
    top: '35%',
    resizeMode: 'contain',
    zIndex: 1,
  },
  questionItem: { marginBottom: 35 },
  answerWrapper: {
    marginTop: 5,
    height: 66,
  },
});
