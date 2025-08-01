import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

export default function ManageSecurityCode() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { theme } = useTheme();

  const options = [
    {
      text: 'Create Transaction PIN',
      onPress: () => {
        Navigation.navigate('UpdatePassword');
      },
    },
    {
      text: 'Change Access Code',
      onPress: () => {
        Navigation.navigate('Biometrics');
      },
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ paddingVertical: 24 }}>
        <HeaderNav title="Manage Security Code" onBack={Navigation.goBack} />

        <View style={{ gap: 32 }}>
          {options.map((item) => (
            <TouchableOpacity
              key={item.text}
              onPress={item.onPress}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottomWidth: 0.5,
                borderBottomColor: theme.colors.grey5,
                paddingBottom: 10,
              }}
            >
              <Text>{item.text}</Text>
              <ChevronRight size={20} color={theme.colors.mainText} />
            </TouchableOpacity>
          ))}
        </View>
      </ScreenWrapper>
    </SafeAreaView>
  );
}
