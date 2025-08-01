import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight, Fingerprint, LucideScanFace } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

export default function Biometrics() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { theme } = useTheme();

  const options = [
    {
      icon: <LucideScanFace size={18} />,
      text: 'Face ID',
      onPress: () => {},
    },
    {
      icon: <Fingerprint size={18} />,
      text: 'Fingerprint',
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ paddingVertical: 24 }}>
        <HeaderNav title="Biometrics Authentication" onBack={Navigation.goBack} />

        <View>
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
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <View
                    style={{
                      backgroundColor: theme.colors.grey1,
                      borderRadius: 20,
                      width: 30,
                      height: 30,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </View>
                  <Text>{item.text}</Text>
                </View>
                <ChevronRight size={20} color={theme.colors.mainText} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScreenWrapper>
    </SafeAreaView>
  );
}
