import Text from '@/components/Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useTheme } from '@/contexts/ThemeContext';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import Button from '@/components/Button';
import React, { useState } from 'react';
import { SafeAreaView, View, Image } from 'react-native';
import SecurityCode from '@/components/SecurityCode';
import HeaderNav from '@/components/HeaderNav';
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ConfirmPagePayload, WalletStackParamList } from '@/routes/WalletStack';
import { DigitalWallet } from '@/models/wallet';
import useSwapCrypto from './hooks/useSwapCrypto';
import { formatMoney } from '@/utils/number';
import useBuyCrypto from './hooks/useBuyCrypto';
import useSellCrypto from './hooks/useSellCrypto';
import useWithdrawCrypto from './hooks/useWithdrawCrypto';

export default function WithdrawCryptoConfirm() {
  const route = useRoute();
  const summary = (route?.params as { summary: object }).summary;
  const wallet = (route?.params as { wallet: DigitalWallet }).wallet;
  const title = (route?.params as { title: string }).title;
  const payload = (
    route?.params as {
      payload: ConfirmPagePayload;
    }
  ).payload;
  const mutationSource = (route?.params as { mutationSource: string }).mutationSource;
  const { swapCrypto, error, isLoading, data, reset } = useSwapCrypto();
  const {
    buyCrypto,
    error: buyError,
    isLoading: buyIsLoading,
    data: buyData,
    reset: buyReset,
  } = useBuyCrypto();
  const {
    sellCrypto,
    error: sellError,
    isLoading: sellIsLoading,
    reset: sellReset,
    data: sellData,
  } = useSellCrypto();

  const {
    withdrawCrypto,
    error: withdrawError,
    isLoading: withdrawIsLoading,
    reset: withdrawReset,
    data: withdrawData,
  } = useWithdrawCrypto();

  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const { theme } = useTheme();
  const [isSecurity, setIsSecurity] = useState(false);

  const mutation = (pin: string) => {
    if (payload?.usdAmount) {
      const usdFloat = parseFloat(payload?.usdAmount ? String(payload?.usdAmount) : '').toFixed(6);

      switch (mutationSource) {
        case 'swap':
          return swapCrypto({
            sourceToken: payload.base,
            targetToken: payload.quote,
            amount: usdFloat,
            txnPin: pin,
          });

        case 'buy':
          return buyCrypto({
            tokenName: payload.quote,
            amount: usdFloat,
            txnPin: pin,
          });

        case 'sell':
          return sellCrypto({
            tokenName: payload.base,
            amount: usdFloat,
            txnPin: pin,
          });

        case 'withdraw':
          return withdrawCrypto({
            txnPin: pin,
            amount: +usdFloat,
            tokenName: payload.base,
            type: payload.type!,
            ...(payload.type == 'external' && { address: payload.address }),
            protocol: payload.protocol!,
          });

        default:
          return null;
      }
    }
  };

  const onReset = () => {
    switch (mutationSource) {
      case 'swap':
        return reset();
      case 'buy':
        return buyReset();
      case 'sell':
        return sellReset();
      case 'withdraw':
        return withdrawReset();
      default:
        return null;
    }
  };

  const trade = ['swap', 'buy', 'sell'];

  const titles = {
    swap: 'Crypto swap success',
    buy: 'Crypto purchase success',
    sell: 'Crypto sale success',
  };

  const errorTitles = {
    swap: 'Crypto conversion failed',
    buy: 'Crypto purchase failed',
    sell: 'Crypto sale failed',
  };

  const loading = isLoading || buyIsLoading || sellIsLoading || withdrawIsLoading;
  const err = {
    message: error || buyError || sellError || withdrawError,
    title: errorTitles[mutationSource as keyof typeof errorTitles],
  };
  const successRes = {
    message: data?.message,
    title: titles[mutationSource as keyof typeof titles],
  };

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScreenWrapper
          style={{
            flex: 1,
            paddingTop: 24,
            paddingBottom: 16,
            justifyContent: 'space-between',
          }}
        >
          <View>
            <HeaderNav onBack={navigation.goBack} title={title || `Confirm to Withdraw`} />
            <View style={{ marginBottom: 24, alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', marginBottom: 3 }}>
                <Image
                  source={{
                    uri: `${COIN_IMAGE_PATH}${payload?.base}.png`,
                  }}
                  style={{ width: 70, height: 70, borderRadius: 50, zIndex: 2 }}
                  resizeMode="contain"
                />
                {trade?.includes(mutationSource) && (
                  <Image
                    source={{
                      uri: `${COIN_IMAGE_PATH}${payload?.quote}.png`,
                    }}
                    style={{
                      width: 70,
                      height: 70,
                      marginLeft: -30,
                      borderRadius: 50,
                    }}
                    resizeMode="contain"
                  />
                )}
              </View>
              {!trade?.includes(mutationSource) && (
                <Text weight={500} fontSize={16} style={{ marginTop: 8 }}>
                  - {formatMoney(+payload?.baseAmount, 8)} {wallet.token}
                </Text>
              )}
            </View>
            <View style={{ gap: 20, marginTop: 24 }}>
              {Object.keys(summary || {}).map((item, index) => (
                <View
                  key={item}
                  style={{
                    borderBottomColor: theme.colors.grey5,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottomWidth: index < Object.keys(summary)?.length - 1 ? 0.5 : 0,
                    paddingBottom: 16,
                  }}
                >
                  <Text color="darkGrey" fontSize={13}>
                    {item}
                  </Text>
                  <Text
                    numberOfLines={2}
                    color="darkGrey"
                    style={{ maxWidth: '60%' }}
                    fontSize={13}
                  >
                    {summary[item as keyof typeof summary]}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ marginTop: 16 }}>
            <Button
              loading={loading}
              text="Continue"
              onPress={() => {
                setIsSecurity(true);
              }}
            />
          </View>
        </ScreenWrapper>
      </SafeAreaView>

      <SecurityCode
        loading={loading}
        {...((error || buyError || sellError || withdrawError) && {
          error: err,
        })}
        {...((data || buyData || sellData || withdrawData) && {
          success: successRes,
        })}
        show={isSecurity}
        onContinue={() => {
          setIsSecurity(false);
          if (error || buyError || sellError || withdrawError) {
            onReset();
            return;
          }
          navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [{ name: 'Crypto' }, { name: 'ViewCrypto', params: { wallet } }],
            }),
          );
        }}
        onPinComplete={(value) => {
          if (mutation) {
            mutation(value?.value);
          }
        }}
        onBack={() => {
          setIsSecurity(false);
        }}
      />
    </>
  );
}
