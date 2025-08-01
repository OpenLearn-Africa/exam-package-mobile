import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { WalletStackParamList } from '@/routes/WalletStack';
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
import useListCryptoRates from '@/hooks/useListCryptoRates';

// import useListCryptoRates from '@/hooks/useListCryptoRates';

export default function ConvertCrypto() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const route = useRoute();
  const wallet = (route?.params as { wallet: DigitalWallet }).wallet;
  const { wallets = [] } = useListAvailableWallets();
  const [quote, setQuote] = useState(wallet?.token !== 'USDT' ? 'USDT' : 'BTC');
  const [base, setBase] = useState(wallet?.token || 'BTC');
  const [baseAmount, setBaseAmount] = useState('');
  const [quoteAmount, setQuoteAmount] = useState('');
  const { rates } = useListCryptoRates();

  const baseRate = rates ? rates[base] : null;
  const quoteRate = rates ? rates[quote] : null;

  const getQuoteEquivalent = (baseAmount: number) => {
    return baseAmount * (baseRate?.USD / quoteRate?.USD);
  };

  const getBaseEquivalent = (quoteAmount: number) => {
    return quoteAmount * (quoteRate?.USD / baseRate?.USD);
  };

  const availableRates = Object.keys(rates);

  const options = wallets
    ?.filter((item) => availableRates.includes(item.token))
    ?.map((item) => ({
      label: item.token,
      value: item.token,
    }));

  const summary = {
    'You pay': `${formatMoney(+baseAmount, 8)} ${base}`,
    'You receive': `${quoteAmount} ${quote}`,
    [`1 ${base}`]: `${formatMoney(getQuoteEquivalent(1), 6)} ${quote}`,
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
      formatted = equivalent.toFixed(8).replace(/\.?0+$/, '');
    }

    return formatted;
  };

  const handleChangeBaseAmount = (value: string) => {
    setBaseAmount(value);
    const equivalent = getQuoteEquivalent(+value);
    setQuoteAmount(formatEquivalent(equivalent));
  };

  const handleChangeQuoteAmount = (value: string) => {
    setQuoteAmount(value);
    const equivalent = getBaseEquivalent(+value);
    setBaseAmount(formatEquivalent(equivalent));
  };

  const handleSwitchQuote = (value: string) => {
    setQuote(value);
    if (baseAmount) {
      const baseRate_ = rates ? rates[base] : null;
      const quoteRate_ = rates ? rates[value] : null;
      const equivalent = +baseAmount * (baseRate_?.USD / quoteRate_?.USD);
      setQuoteAmount(formatEquivalent(equivalent));
    }
  };

  const handleSwitchBase = (value: string) => {
    setBase(value);
    if (quoteAmount) {
      const baseRate_ = rates ? rates[base] : null;
      const quoteRate_ = rates ? rates[value] : null;
      const equivalent = +quoteAmount * (quoteRate_?.USD / baseRate_?.USD);
      setBaseAmount(formatEquivalent(equivalent));
    }
  };

  const usdAmount = baseAmount ? +baseAmount * baseRate?.USD : 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={[styles.container]}>
        <View>
          <HeaderNav onBack={navigation.goBack} title={`Convert Crypto`} />

          <View style={{ gap: 6, position: 'relative' }}>
            <View style={[styles.exchangeArrow, { backgroundColor: theme.colors.background }]}>
              <ArrowUpDown color={theme.colors.secondaryText} />
            </View>

            <SwapCard
              currency={base}
              onChangeOption={handleSwitchBase}
              onChangeText={handleChangeBaseAmount}
              amount={baseAmount}
              side="base"
              balance={formatMoney(+cryptoBalance!, 6)}
              options={options.filter((item) => item.value !== quote)}
              onMaxAmount={() => {
                handleChangeBaseAmount(String(cryptoBalance));
              }}
            />
            <SwapCard
              amount={quoteAmount}
              currency={quote}
              onChangeOption={handleSwitchQuote}
              onChangeText={handleChangeQuoteAmount}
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
                  <Text weight={500} fontSize={12} color="secondaryText">
                    {item}
                  </Text>
                  <Text fontSize={12} color="secondaryText">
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
            onPress={() => {
              navigation.navigate('WithdrawCryptoConfirm', {
                summary,
                title: 'Confirm to Convert',
                wallet,
                mutationSource: 'swap',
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
