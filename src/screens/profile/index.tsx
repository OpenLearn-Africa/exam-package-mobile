import React from 'react';
import { SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';
import ProfileAvatar from './features/profile-avatar';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useTheme } from '@/contexts/ThemeContext';
import CompleteKycBanner from '@/components/CompleteKycBanner';
import Text from '@/components/Text';
import MenuItem from './features/menu-item';
import { useAuth } from '@/hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '@/routes/ProfileStack';

export default function Profile() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const { logout } = useAuth();
  const { theme } = useTheme();
  const links = [
    {
      title: 'ACCOUNT',
      description: 'Update personal details, delete account',
      action: () => Navigation.navigate('UpdateProfile'),
    },
    {
      title: 'ACCOUNT VERIFICATION',
      description: 'Manage account verification',
      action: () => Navigation.navigate('Kyc'),
    },
    // {
    //   title: 'BANK ACCOUNT',
    //   description: 'Manage your bank accounts',
    //   action: () => {},
    // },
    {
      title: 'SECURITY',
      description: 'Biometric, change password, manage security',
      action: () => Navigation.navigate('Security'),
    },
    // {
    //   title: 'PREFERENCES',
    //   description: 'App theme, Show balance, Notifications',
    //   action: () => Navigation.navigate('Preferences'),
    // },
    {
      title: 'REFER & EARN',
      description: 'Tell your friends about us and earn',
      action: () => Navigation.navigate('ReferAndEarnIntro'),
    },
    {
      title: 'CONTACT US',
      description: 'FAQs, Customer support, privacy policy',
      action: () => Navigation.navigate('Contact'),
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScreenWrapper style={{ gap: 32, paddingVertical: 24 }}>
          <ProfileAvatar />

          <CompleteKycBanner />

          <View style={{}}>
            {links.map((item) => (
              <MenuItem key={item.title} {...item} />
            ))}
          </View>

          <TouchableOpacity onPress={logout}>
            <Text weight={500} fontSize={16} textAlign="center" color="error">
              Logout
            </Text>
          </TouchableOpacity>

          <Text fontSize={12} textAlign="center" color="grey3" style={{ marginTop: 8 }}>
            V3.0.0 - 0.2
          </Text>
        </ScreenWrapper>
      </ScrollView>
    </SafeAreaView>
  );
}
