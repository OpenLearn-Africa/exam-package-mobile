import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from '@/screens/profile';
import Kyc from '@/screens/profile/kyc';
import BvnVerification from '@/screens/profile/bvn-verification';
import NinVerification from '@/screens/profile/nin-verification';
import SelfieVerification from '@/screens/profile/selfie-verification';
import DocumentVerification from '@/screens/profile/document-verification';
import UpdateProfile from '@/screens/profile/update-profile';
import Security from '@/screens/profile/security';
import Preferences from '@/screens/profile/preferences';
import ReferAndEarnIntro from '@/screens/profile/refer-and-earn-intro';
import ReferAndEarn from '@/screens/profile/refer-and-earn';
import Contact from '@/screens/profile/contact';
import ManageSecurityCode from '@/screens/profile/security/manage-security-code';
import UpdatePassword from '@/screens/profile/security/update-password';
import Biometrics from '@/screens/profile/security/biometrics';
import PointsReward from '@/screens/points-reward';

export type ConfirmPageActions = {
  action: (value: string) => void;
  isLoading: boolean;
  error?: string;
};

export type ProfileStackParamList = {
  Profile: undefined;
  Kyc: undefined;
  BvnVerification: undefined;
  NinVerification: undefined;
  SelfieVerification: undefined;
  DocumentVerification: undefined;
  UpdateProfile: undefined;
  AddBankAccount: undefined;
  Security: undefined;
  UpdatePassword: undefined;
  Biometrics: undefined;
  ManageSecurityCode: undefined;
  SecurityQuestion: undefined;
  CreateSecurityCode: undefined;
  EnterOtp: undefined;
  Preferences: undefined;
  ReferAndEarnIntro: undefined;
  ReferAndEarn: undefined;
  Contact: undefined;
  PointRewardScreens: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <Stack.Navigator initialRouteName="Profile" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Kyc" component={Kyc} />
      <Stack.Screen name="BvnVerification" component={BvnVerification} />
      <Stack.Screen name="NinVerification" component={NinVerification} />
      <Stack.Screen name="SelfieVerification" component={SelfieVerification} />
      <Stack.Screen name="DocumentVerification" component={DocumentVerification} />
      <Stack.Screen name="UpdateProfile" component={UpdateProfile} />
      <Stack.Screen name="Security" component={Security} />
      <Stack.Screen name="UpdatePassword" component={UpdatePassword} />
      <Stack.Screen name="ManageSecurityCode" component={ManageSecurityCode} />
      <Stack.Screen name="Biometrics" component={Biometrics} />
      <Stack.Screen name="Preferences" component={Preferences} />
      <Stack.Screen name="ReferAndEarnIntro" component={ReferAndEarnIntro} />
      <Stack.Screen name="ReferAndEarn" component={ReferAndEarn} />
      <Stack.Screen name="Contact" component={Contact} />
      <Stack.Screen name="PointRewardScreens" component={PointsReward} />
    </Stack.Navigator>
  );
}
