import React from 'react';
import {
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '../Text';
import { useTheme } from '@/contexts/ThemeContext';
import Gift from '@/assets/vector/gift.svg';
import Pattern from '@/assets/vector/refer-pattern.png';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ProfileStackParamList } from '@/routes/ProfileStack';

export default function ReferBanner() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Pattern as ImageSourcePropType}
        style={{ flex: 1, padding: 20 }}
        resizeMode="cover"
      >
        <Text color="background" fontSize={13} weight={700} style={{ maxWidth: '90%' }}>
          Get rewarded for referring your friends & performing other activities on the platform
        </Text>

        <View style={{ position: 'absolute', right: 0, bottom: 0 }}>
          <Gift width={100} height={100} />
        </View>

        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={[
              styles.referBtn,
              {
                borderColor: theme.colors.background,
                backgroundColor: theme.colors.primary,
              },
            ]}
            onPress={() => {
              Navigation.navigate('ProfileTab', {
                screen: 'ReferAndEarnIntro',
                initial: false,
              });
            }}
          >
            <Text color="background" weight={600}>
              Refer Now
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.worksBtn}
            onPress={() => {
              Navigation.navigate('ProfileTab', {
                screen: 'ReferAndEarnIntro',
                initial: false,
                params: {
                  openHowItWorks: true,
                },
              });
            }}
          >
            <Text color="background" weight={500}>
              How it works
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 140,
    borderRadius: 12,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  btnContainer: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  referBtn: {
    height: 32,
    width: 118,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  worksBtn: {
    height: 32,
    width: 118,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
