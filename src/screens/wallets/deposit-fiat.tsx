import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Copy, Timer } from 'lucide-react-native';
import { Error } from '@/components/Icons';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity, View } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import Button from '@/components/Button';
import useGetNairaVirtualAccount from '@/hooks/useGetNairaVirtualAccount';
import BankVector from '@/assets/vector/bank.png';
import useCreateNairaVirtualAccount from './hooks/useCreateNairaVirtualAccount';

export default function DepositFiat() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { virtualAccount, isLoading, isFetching, error, refetchAccounts } =
    useGetNairaVirtualAccount();
  const {
    createAccount,
    isLoading: isCreating,
    error: createError,
  } = useCreateNairaVirtualAccount();

  const copyToClipboard = () => {
    Clipboard.setString('20900308419');
    Toast.show({
      type: 'success',
      text1: 'Account number copied!',
    });
  };

  console.log(virtualAccount);

  const noAccount = !virtualAccount && !isLoading && !isFetching;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={styles.screenWrapper}>
        <View style={{ flex: 1 }}>
          <HeaderNav
            title="Account Details"
            onBack={() => {
              Navigation.goBack();
            }}
          />

          {!error &&
            (noAccount ? (
              <View style={{ alignItems: 'center', flex: 1, justifyContent: 'center' }}>
                <View style={{ alignItems: 'center' }}>
                  <Image
                    style={{ width: 200, height: 200 }}
                    source={BankVector as ImageSourcePropType}
                    resizeMode="contain"
                  />
                  <View style={{ marginTop: 32, paddingHorizontal: 12 }}>
                    <Text
                      textAlign="center"
                      fontSize={20}
                      weight={600}
                      style={{ marginBottom: 12 }}
                    >
                      Create a Naira Virtual Account
                    </Text>
                    <Text textAlign="center" color="secondaryText" style={{ lineHeight: 20 }}>
                      You don’t have an active virtual account yet. Create one to start receiving
                      transfers directly into your Myecurrency Naira wallet.
                    </Text>
                  </View>
                </View>
              </View>
            ) : (
              <View>
                <View
                  style={{
                    alignItems: 'center',
                    gap: 16,
                    backgroundColor: theme.colors.primary,
                    borderRadius: 16,
                    paddingHorizontal: 24,
                    paddingVertical: 28,
                  }}
                >
                  <Text
                    weight={500}
                    color="background"
                    textAlign="center"
                    style={{ textTransform: 'capitalize', width: '100%' }}
                  >
                    {virtualAccount?.bank_name?.toLowerCase()}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Text fontSize={24} color="background" weight={600}>
                      {virtualAccount?.account_no}
                    </Text>
                    <TouchableOpacity onPress={copyToClipboard}>
                      <Copy color={theme.colors.background} />
                    </TouchableOpacity>
                  </View>
                  <Text
                    weight={500}
                    color="background"
                    textAlign="center"
                    style={{ textTransform: 'capitalize', width: '100%' }}
                  >
                    {virtualAccount?.account_name?.toLowerCase()}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 }}>
                  <Timer size={16} />
                  <Text fontSize={12}>Funds will be available immediately after transfer</Text>
                </View>
              </View>
            ))}

          {error && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
                gap: 32,
                paddingHorizontal: 24,
              }}
            >
              <Error />
              <Text color="error" fontSize={16} textAlign="center" style={{ lineHeight: 24 }}>
                {error || 'Failed to fetch Naira Virtual Account details, Please retry.'}
              </Text>
            </View>
          )}
        </View>

        {error ? (
          <View>
            <Button text="Try again" onPress={refetchAccounts} loading={isLoading || isFetching} />
          </View>
        ) : noAccount ? (
          <View>
            {createError && (
              <Text color="error" fontSize={12} textAlign="center" style={{ marginBottom: 10 }}>
                {createError}
              </Text>
            )}

            <Button text="Create account" onPress={createAccount} loading={isCreating} />
          </View>
        ) : (
          <View>
            <Button variant="secondary" text="Share" />
          </View>
        )}
      </ScreenWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenWrapper: { flex: 1, justifyContent: 'space-between', paddingVertical: 24 },
});
