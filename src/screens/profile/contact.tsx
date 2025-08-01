import HeaderNav from '@/components/HeaderNav';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView } from 'react-native';

export default function Contact() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ paddingVertical: 24 }}>
        <HeaderNav title="Contact" onBack={Navigation.goBack} />
      </ScreenWrapper>
    </SafeAreaView>
  );
}
