import ScreenWrapper from '@/styles/ScreenWrapper';
import Text from '@/components/Text';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import OTPForm from './components/OTPForm';
import EmailForm from './components/EmailForm';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';

export default function ForgotPassword() {
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const [step, setStep] = useState(0);
  const [payload, setPayload] = useState<{ email: string }>({
    email: '',
  });

  return (
    <ScreenWrapper style={{ paddingTop: 32, flex: 1 }}>
      <View style={{ marginBottom: 24, marginLeft: -10 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={30} />
        </TouchableOpacity>
      </View>
      <Text fontSize={24} weight={700}>
        Forgot Password
      </Text>

      {step === 0 && (
        <EmailForm
          onSubmit={(data: { email: string }) => {
            setStep(1);
            setPayload((prev) => ({
              ...prev,
              ...data,
            }));
            console.log(data);
          }}
        />
      )}
      {step === 1 && <OTPForm email={payload.email} />}
    </ScreenWrapper>
  );
}
