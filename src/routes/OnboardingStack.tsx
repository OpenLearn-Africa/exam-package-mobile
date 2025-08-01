import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Onboarding from '@/screens/onboarding';
import Login from '@/screens/login';
import SignUp from '@/screens/signup';
import ForgotPassword from '@/screens/forgot-password';
import VerifyEmail from '@/screens/signup/components/VerifyEmail';
import CreatePassword from '@/screens/signup/components/CreatePassword';
import PersonalInfo from '@/screens/personal-info';
import PhoneNumber from '@/screens/phone-number';
import VerifyPhone from '@/screens/phone-number/VerifyPhone';
import Dashboard from '@/screens/dashboard';
import CreateAccessCode from '@/screens/create-access-code';

export type OnboardingStackParamList = {
  Onboarding: undefined;
  SignUp: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  VerifyEmail: { email: string };
  CreatePassword: { email: string; token: string };
  PersonalInfo: undefined;
  PhoneNumber: undefined;
  VerifyPhone: { phone: string };
  Dashboard: undefined;
  CreateAccessCode: undefined;
};

type Props = { isFirstLaunch: boolean };

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigation({ isFirstLaunch }: Props) {
  return (
    <Stack.Navigator
      // initialRouteName={isFirstLaunch ? 'Onboarding' : 'Login'}
      initialRouteName={isFirstLaunch ? 'Onboarding' : 'Login'}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="CreatePassword" component={CreatePassword} />
      <Stack.Screen name="PersonalInfo" component={PersonalInfo} />
      <Stack.Screen name="PhoneNumber" component={PhoneNumber} />
      <Stack.Screen name="VerifyPhone" component={VerifyPhone} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="CreateAccessCode" component={CreateAccessCode} />

      {/* Add more onboarding screens here if needed */}
    </Stack.Navigator>
  );
}
