import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { useTheme } from '@/contexts/ThemeContext';
import useGetUserKycInfo from '@/hooks/useGetUserKycInfo';
import { countOccurrences } from '@/utils/array';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '@/routes/ProfileStack';

export default function CompleteKycBanner() {
  const { theme } = useTheme();
  const { requirements: req } = useGetUserKycInfo();
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const requirements = Object.values(req);

  const count = countOccurrences(requirements, 1);

  return count !== requirements?.length ? (
    <View
      style={{
        backgroundColor: theme.colors.primary2,
        height: 84,
        borderRadius: 12,
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <Text weight={500} fontSize={12}>
            Complete your KYC
          </Text>
          <TouchableOpacity
            onPress={() =>
              Navigation.navigate('ProfileTab', {
                screen: 'Kyc',
                initial: false,
              })
            }
            style={{
              width: 84,
              height: 24,
              backgroundColor: theme.colors.primary,
              justifyContent: 'center',
              borderRadius: 12,
            }}
          >
            <Text textAlign="center" fontSize={10} color="background" weight={600}>
              Complete
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View
            style={{
              backgroundColor: theme.colors.background,
              height: 10,
              borderRadius: 20,
              overflow: 'hidden',
              flex: 1,
            }}
          >
            <View
              style={{
                backgroundColor: theme.colors.primary,
                width: `${(count / requirements.length) * 100}%`,
                height: '100%',
              }}
            />
          </View>
          <Text fontSize={12} weight={500}>
            {count}/{requirements.length}
          </Text>
        </View>
      </View>
    </View>
  ) : null;
}
