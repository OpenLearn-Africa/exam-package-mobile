import dayjs from 'dayjs';
import Text from '@/components/Text';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import { useTheme } from '@/contexts/ThemeContext';
import useListCryptoTransactions from '@/hooks/useListCryptoTransactions';
import { DigitalWallet } from '@/models/wallet';
import { WalletStackParamList } from '@/routes/WalletStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { formatMoney } from '@/utils/number';
import useListAvailableWallets from '@/hooks/useListAvailableWallets';

import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ArrowDownLeft,
  ArrowDownLeftIcon,
  ArrowLeftRight,
  ArrowUpRight,
  ChevronLeft,
  EqualApproximately,
  Minus,
  Plus,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import Button from '@/components/Button';
import { TransactionType } from '@/models/transaction';
import useListCryptoRates from '@/hooks/useListCryptoRates';

const tabs: Array<{
  label: string;
  value: TransactionType | 'all';
}> = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Sent',
    value: 'debit',
  },
  {
    label: 'Received',
    value: 'credit',
  },
];

export default function ViewCrypto() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<TransactionType | 'all'>('all');
  const route = useRoute();
  const [refreshing, setRefreshing] = useState(false);
  const { wallets = [], refetchWallets } = useListAvailableWallets();
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const { transactions, isLoading, isFetching } = useListCryptoTransactions({
    ...(activeTab !== 'all' && { type: activeTab }),
  });
  const { rates } = useListCryptoRates();

  const prevWallet = (route?.params as { wallet: DigitalWallet }).wallet;
  const token = prevWallet?.token;

  const wallet = wallets?.find((item) => item.token === token) || prevWallet;
  const usdBalance = wallet?.usdBalance;
  const cryptoBalance = wallet?.cryptoBalance;
  const hasRate = rates ? rates[token] : null;

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetchWallets();
    setRefreshing(false);
  }, [refreshing]);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#000" />
      <SafeAreaView style={{ backgroundColor: theme.colors.background, flex: 1 }}>
        <ScrollView
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <ScreenWrapper style={styles.container}>
            <View style={{ position: 'relative', marginBottom: 36 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Image
                  source={{
                    uri: `${COIN_IMAGE_PATH}${token}.png`,
                  }}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
                <Text weight={500} textAlign="center" fontSize={15}>
                  {token} <Text fontSize={9}>{token}</Text>
                </Text>
              </View>

              <TouchableOpacity
                style={{ position: 'absolute', top: -4 }}
                onPress={() => navigation.goBack()}
              >
                <ChevronLeft size={30} />
              </TouchableOpacity>
            </View>

            <View>
              <Text style={{ marginBottom: 10 }}>Available Balance</Text>
              <Text style={{ marginBottom: 4 }} fontSize={26} weight={600}>
                {formatMoney(+cryptoBalance || 0, 6)} {token}
              </Text>

              <View style={styles.nairaValue}>
                <EqualApproximately size={16} color={theme.colors.darkGrey} />
                <Text fontSize={12} color="darkGrey">
                  ${formatMoney(+usdBalance || 0)}
                </Text>
              </View>
            </View>

            <View style={{ marginBottom: 42, flexDirection: 'row', gap: 16 }}>
              {[
                {
                  name: 'Deposit',
                  icon: <ArrowDownLeft size={20} color={theme.colors.primary} />,
                  action: () => navigation.navigate('DepositCrypto', { wallet }),
                },
                {
                  name: 'Withdraw',
                  icon: <ArrowUpRight size={20} color={theme.colors.primary} />,
                  action: () => navigation.navigate('WithdrawCrypto', { wallet }),
                },
                ...(hasRate
                  ? [
                      {
                        name: 'Convert',
                        icon: <ArrowLeftRight size={20} color={theme.colors.primary} />,
                        action: () => navigation.navigate('ConvertCrypto', { wallet }),
                      },
                      {
                        name: 'Buy',
                        icon: <Plus size={20} color={theme.colors.primary} />,
                        action: () => navigation.navigate('FiatCrypto', { wallet, side: 'buy' }),
                      },
                      {
                        name: 'Sell',
                        icon: <Minus size={20} color={theme.colors.primary} />,
                        action: () => navigation.navigate('FiatCrypto', { wallet, side: 'sell' }),
                      },
                    ]
                  : []),
              ].map((item) => (
                <TouchableOpacity onPress={item.action} key={item.name}>
                  <View
                    style={{
                      backgroundColor: theme.colors.primaryLight,
                      borderWidth: 0.2,
                      borderColor: theme.colors.primary,
                      marginHorizontal: 'auto',
                      borderRadius: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 44,
                      width: 54,
                      marginBottom: 6,
                    }}
                  >
                    <Text textAlign="center">{item.icon}</Text>
                  </View>
                  <Text color="primary" fontSize={11} weight={500} textAlign="center">
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}

              {/* <AssetActions /> */}
            </View>

            <View>
              <Text weight={500} fontSize={16} style={{ marginBottom: 12 }}>
                Transactions
              </Text>

              <View
                style={{
                  flexDirection: 'row',
                  gap: 2,
                  backgroundColor: theme.colors.grey1,
                  height: 44,
                  borderRadius: 16,
                  alignItems: 'center',
                  paddingHorizontal: 8,
                  alignSelf: 'flex-start',
                }}
              >
                {tabs.map((item) => (
                  <TouchableOpacity
                    key={item.value}
                    onPress={() => {
                      setActiveTab(item.value);
                    }}
                    style={{
                      backgroundColor: activeTab === item.value ? theme.colors.background : '',
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 12,
                    }}
                  >
                    <Text
                      fontSize={12}
                      style={{
                        color:
                          activeTab === item.value
                            ? theme.colors.primary
                            : theme.colors.secondaryText,
                      }}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* <Flatlist */}
              {(isLoading || isFetching) && (
                <View
                  style={{
                    height: 300,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
              )}

              {!isLoading && !isFetching && (
                <View style={{ marginTop: 16 }}>
                  {transactions?.length ? (
                    transactions?.map((item, index) => (
                      <View
                        key={index}
                        style={{
                          flexDirection: 'row',
                          gap: 8,
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderBottomColor: theme.colors.grey5,
                          borderBottomWidth: index < transactions?.length - 1 ? 0.6 : 0,
                          paddingVertical: 20,
                        }}
                      >
                        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                          <View
                            style={{
                              backgroundColor: theme.colors.primaryLight,
                              alignItems: 'center',
                              justifyContent: 'center',
                              height: 34,
                              width: 34,
                              borderRadius: 8,
                            }}
                          >
                            {item.type === 'credit' ? (
                              <ArrowDownLeftIcon color={theme.colors.primary} />
                            ) : (
                              <ArrowUpRight color={theme.colors.primary} />
                            )}
                          </View>
                          <View>
                            <Text style={{ marginBottom: 4 }} weight={500}>
                              {item.desc}
                            </Text>
                            <Text fontSize={11} color="secondaryText">
                              {dayjs(item.createdAt).format('D MMM, YYYY [at] HH:mm a')}
                            </Text>
                          </View>
                        </View>

                        <View>
                          <Text fontSize={12} textAlign="right" style={{ marginBottom: 8 }}>
                            {item.type === 'credit' ? '+' : '-'}
                            {formatMoney(+item.coin_amount, 6)} {item.coin_name?.toUpperCase()}
                          </Text>
                          <Text fontSize={10} textAlign="right" color="secondaryText">
                            {/* {item.type === 'credit' ? 'From ' : 'To '}{' '} */}
                            {`${item.coin_name} ${item.txn_scope === 'external' ? 'address' : 'wallet'}`}
                            {/* "wallet2crypto" */}
                          </Text>
                        </View>
                      </View>
                    ))
                  ) : (
                    <View
                      style={{
                        height: 300,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <View>
                        <Text
                          textAlign="center"
                          fontSize={16}
                          color="secondaryText"
                          style={{ marginBottom: 24 }}
                        >
                          No transactions yet
                        </Text>

                        <Button
                          text="Start trading"
                          onPress={() => {
                            navigation.navigate('DepositCrypto', { wallet });
                          }}
                        />
                      </View>
                    </View>
                  )}
                </View>
              )}
            </View>
          </ScreenWrapper>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    flex: 1,
  },
  nairaValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 42,
  },
});
