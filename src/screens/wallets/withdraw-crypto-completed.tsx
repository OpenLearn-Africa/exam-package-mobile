import Button from '@/components/Button';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { WalletStackParamList } from '@/routes/WalletStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
// CommonActions
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircleIcon } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WithdrawCryptoCompleted() {
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, justifyContent: 'center' }}>
        <View>
          <View style={{ alignItems: 'center', marginBottom: 40 }}>
            <CheckCircleIcon size={100} color={theme.colors.primary} />
          </View>
          <View style={{ marginBottom: 40 }}>
            <Text textAlign="center" fontSize={18} weight={600} style={{ marginBottom: 12 }}>
              Withdrawal Completed
            </Text>
            <Text style={{ lineHeight: 17 }} textAlign="center" fontSize={13} color="darkGrey">
              Your crypto withdrawal of 0.00009USDT to an external wallet has been completed.
            </Text>
          </View>
          <Button
            text="Continue"
            onPress={() => {
              navigation.navigate('Crypto');
              //   navigation.dispatch(
              //     CommonActions.reset({
              //       index: 1,
              //       routes: [{ name: 'PreviousScreen' }, { name: 'ViewCrypto' }],
              //     }),
              //   );
            }}
          />
        </View>
      </ScreenWrapper>
    </SafeAreaView>
  );
}
