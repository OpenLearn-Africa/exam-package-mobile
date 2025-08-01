import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Star } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

export default function ProfileAvatar() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const { currentUser } = useAuth();
  const { theme } = useTheme();
  return (
    <View>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'flex-start' }}>
        <View>
          <View
            style={{
              width: 64,
              height: 64,
              backgroundColor: theme.colors.grey2,
              borderRadius: 50,
            }}
          ></View>
        </View>
        <View>
          <View style={{ paddingTop: 8 }}>
            <Text fontSize={16} weight={700} style={{ marginBottom: 4 }}>
              {currentUser.firstname ?? 'Boss'}
            </Text>
            <Text color="secondaryText" fontSize={13}>
              {currentUser.email ?? ''}
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              gap: 8,
              alignItems: 'center',
              marginTop: 16,
              borderWidth: 1,
              borderColor: theme.colors.grey5,
              height: 34,
              borderRadius: 20,
              paddingHorizontal: 12,
              justifyContent: 'center',
              alignSelf: 'flex-start',
            }}
          >
            <View
              style={{
                width: 22,
                height: 22,
                backgroundColor: theme.colors.grey1,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 30,
              }}
            >
              <Star size={14} color={theme.colors.primary} fill={theme.colors.primary} />
            </View>
            {/* Navigation text to points reward screen */}
            <TouchableOpacity onPress={() => Navigation.navigate('PointRewardScreens')}>
              <Text fontSize={12} weight={500} style={{ color: theme.colors.primary }}>
                MyEC Points
              </Text>
            </TouchableOpacity>

            {/* <Text fontSize={12} weight={500}>
              MyEC Points
            </Text> */}
          </View>
        </View>
      </View>
    </View>
  );
}
