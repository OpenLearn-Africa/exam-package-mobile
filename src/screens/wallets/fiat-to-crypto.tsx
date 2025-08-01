import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { Side, WalletStackParamList } from '@/routes/WalletStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { ArrowUpDown } from 'lucide-react-native';
import Button from '@/components/Button';
import { DigitalWallet } from '@/models/wallet';
import useListAvailableWallets from '@/hooks/useListAvailableWallets';
import SwapCard from './swap-card';
import { formatMoney } from '@/utils/number';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';

import useListCryptoRates from '@/hooks/useListCryptoRates';

export default function ConvertCrypto() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const route = useRoute();
  const wallet = (route?.params as { wallet: DigitalWallet }).wallet;
  const side = (route?.params as { side: Side }).side;
  const isBuy = side === 'buy';
  const { wallets = [] } = useListAvailableWallets();
  const [base, setBase] = useState(isBuy ? 'NGN' : wallet?.token || 'USDT');
  const [quote, setQuote] = useState(!isBuy ? 'NGN' : wallet?.token || 'USDT');

  const [baseAmount, setBaseAmount] = useState('');
  const [quoteAmount, setQuoteAmount] = useState('');
  const { rates } = useListCryptoRates();
  const availableRates = Object.keys(rates);

  const rate = rates ? rates[isBuy ? quote : base] : null;
  const ngnRate = rate?.NGN ?? null;

  const options = wallets
    ?.filter((item) => availableRates.includes(item.token))
    ?.map((item) => ({
      label: item.token,
      value: item.token,
    }));

  const summary = {
    'You pay': `${formatMoney(+baseAmount, 6)} ${base}`,
    'You receive': `${formatMoney(+quoteAmount, 6)} ${quote}`,
    [`1 ${base}`]: `${formatMoney(1 / ngnRate, 8)} ${quote}`,
    Fee: 'Free',
  };

  const cryptoBalance = wallets.find((item) => item.token === base)?.cryptoBalance;

  const formatEquivalent = (equivalent: number) => {
    let formatted = '';
    if (Number.isNaN(equivalent)) {
      formatted = '';
    } else if (Number.isInteger(equivalent)) {
      formatted = equivalent.toString();
    } else {
      formatted = equivalent.toFixed(6).replace(/\.?0+$/, '');
    }

    return formatted;
  };

  const onHandleBaseAmount = (value: string) => {
    if (value) {
      setBaseAmount(value);
      const equivalent = isBuy ? +value / ngnRate : +value * ngnRate;
      setQuoteAmount(formatEquivalent(equivalent));
    }
  };

  const onHandleQuoteAmount = (value: string) => {
    setQuoteAmount(value);
    const equivalent = isBuy ? +value * ngnRate : +value / ngnRate;
    setBaseAmount(formatEquivalent(equivalent));
  };

  const minimum = 1;

  const amountToUse = isBuy ? +quoteAmount : +baseAmount;
  const usdAmount = amountToUse ? +amountToUse * rate?.USD : 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={[styles.container]}>
        <View>
          <HeaderNav
            onBack={navigation.goBack}
            title={`${capitalizeFirstLetter(side)} ${(isBuy ? quote : base) ?? wallet?.token}`}
          />

          <View style={{ gap: 6, position: 'relative' }}>
            <View style={[styles.exchangeArrow, { backgroundColor: theme.colors.background }]}>
              <ArrowUpDown color={theme.colors.secondaryText} />
            </View>

            <SwapCard
              currency={base}
              {...(!isBuy && {
                onChangeOption: (value: string) => {
                  setBase(value);
                },
              })}
              onChangeText={onHandleBaseAmount}
              onMaxAmount={() => onHandleBaseAmount(cryptoBalance ? String(cryptoBalance) : '')}
              amount={baseAmount}
              side="base"
              balance={formatMoney(+cryptoBalance!, 6)}
              options={options.filter((item) => item.value !== quote)}
            />
            <SwapCard
              amount={quoteAmount}
              currency={quote}
              {...(isBuy && {
                onChangeOption: (value: string) => {
                  setQuote(value);
                },
              })}
              onChangeText={onHandleQuoteAmount}
              side="quote"
              options={options.filter((item) => item.value !== base)}
            />
          </View>

          <View style={{ marginTop: 32 }}>
            <Text weight={500} textAlign="center">
              Transaction Summary
            </Text>

            <View style={{ gap: 16, marginTop: 32, paddingHorizontal: 20 }}>
              {Object.keys(summary).map((item) => (
                <View
                  key={item}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text fontSize={12} color="secondaryText">
                    {item}
                  </Text>
                  <Text weight={500} fontSize={12} color="secondaryText">
                    {summary[item]}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={{ marginTop: 32 }}>
          <Button
            text="Continue"
            disabled={isBuy ? +baseAmount < minimum : +quoteAmount < minimum}
            onPress={() => {
              navigation.navigate('WithdrawCryptoConfirm', {
                summary,
                wallet,
                mutationSource: side,
                title: `Confirm ${(isBuy ? quote : base) ?? wallet?.token} purchase`,
                payload: {
                  base,
                  quote,
                  quoteAmount,
                  baseAmount,
                  usdAmount,
                },
              });
            }}
          />
        </View>
      </ScreenWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
    paddingBottom: 16,
    flex: 1,
    justifyContent: 'space-between',
  },
  exchangeArrow: {
    width: 44,
    height: 44,
    position: 'absolute',
    borderRadius: 30,
    top: '50%',
    right: '50%',
    transform: 'translate(22.5px, -50%)',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
