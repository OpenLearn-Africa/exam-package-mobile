import Button from '@/components/Button';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/hooks/useAuth';
import SecuritySafe from '@/assets/icons/security-safe.svg';
import PasswordCheck from '@/assets/icons/password-check.svg';
import DeviceMessage from '@/assets/icons/device-message.svg';
import SecuritySafe2 from '@/assets/icons/security-safe-2.svg';
import ScreenWrapper from '@/styles/ScreenWrapper';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CreateAccessCode() {
  const { logout } = useAuth();

  const { theme } = useTheme();

  const steps = [
    {
      text: 'Security Questions',
      icon: <SecuritySafe2 />,
      description: 'Choose 3 security questions',
    },
    {
      text: 'Access PIN',
      icon: <PasswordCheck />,
      description: 'Create 6-digit PIN for access',
    },
    {
      text: 'OTP Verification',
      icon: <DeviceMessage />,
      description: 'A verification code is sent to you',
    },
    {
      text: 'PIN Creation',
      icon: <SecuritySafe />,
      description: 'Access PIN is Created',
    },
  ];

  const onContinue = () => {};

  const handleLogout = () => {
    logout();
  };

  const isAndroid = Platform.OS === 'android';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        {...(!isAndroid && { style: styles.container })}
        contentInsetAdjustmentBehavior="automatic"
      >
        <ScreenWrapper style={styles.content}>
          <TouchableOpacity onPress={handleLogout}>
            <Text weight={600} fontSize={16} color="primary" style={{ marginBottom: 30 }}>
              Logout
            </Text>
          </TouchableOpacity>
          <View style={styles.heading}>
            <Text weight={600} fontSize={24}>
              Create a 6-digit PIN
            </Text>
            <Text color="secondaryText" style={{ marginTop: 5, lineHeight: 20 }}>
              Create a 6-digit pin for your account to be used for login and to complete
              transactions.
            </Text>
          </View>

          <Text weight={600} fontSize={16} style={{ marginBottom: 10 }}>
            Steps to take
          </Text>

          <View style={styles.stepsWrapper}>
            {steps.map((item) => (
              <View style={styles.stepsWrapperItem} key={item.text}>
                <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryLight }]}>
                  {item.icon}
                </View>
                <Text weight={500} textAlign="center" style={styles.cardText}>
                  {item.text}
                </Text>
                <Text color="secondaryText" textAlign="center" style={styles.cardText2}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        </ScreenWrapper>

        <ScreenWrapper style={{ marginVertical: 30 }}>
          <Button text="Continue" onPress={onContinue} />
        </ScreenWrapper>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 20,
  },
  content: {
    paddingTop: 30,
  },
  heading: { marginBottom: 50 },

  stepsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepsWrapperItem: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 20,
    height: 170,
    width: '48%',
    marginBottom: 20,
    // Drop shadow for iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    // Drop shadow for Android
    elevation: 4,
    backgroundColor: '#fff',
  },
  iconWrapper: {
    width: 55,
    height: 55,
    borderRadius: 50,
    marginBottom: 10,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { marginBottom: 10 },
  cardText2: { lineHeight: 16 },
});
