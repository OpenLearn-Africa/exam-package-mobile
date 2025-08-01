import AssetActions from '@/components/AssetActions';
import { Tab } from '@/components/Tab';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { EqualApproximately } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import CryptoItem from './features/crypto-item';
// import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/hooks/useAuth';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import FiatItem from './features/fiat-item';
import { formatMoney } from '@/utils/number';
import useListAvailableWallets from '@/hooks/useListAvailableWallets';
import { WalletStackParamList } from '@/routes/WalletStack';
import useGetNairaVirtualAccount from '@/hooks/useGetNairaVirtualAccount';
const tabs = [{ title: 'Crypto' }, { title: 'Fiat' }];

export default function Assets() {
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const { wallets = [], refetchWallets } = useListAvailableWallets();
  const { virtualAccount, refetchAccounts } = useGetNairaVirtualAccount();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState(tabs[0]?.title);
  const [refreshing, setRefreshing] = useState(false);
  const { currentUser } = useAuth();

  const fiats = [
    {
      coin: 'NGN',
      token: 'NGN',
      address: '',
      qrcode: '',
      balance: +currentUser?.balance?.ngn_balance || 0,
      usdBalance: 0,
      cryptoBalance: 0,
      ngnBalance: 0,
    },
  ];

  const totalCryptoUsdBal = wallets.reduce((acc, current) => {
    return (acc = acc + (+current?.usdBalance || 0));
  }, 0);

  const totalCryptNgnBal = wallets.reduce((acc, current) => {
    return (acc = acc + (+current?.ngnBalance || 0));
  }, 0);

  const cryptoBal = formatMoney(totalCryptNgnBal);
  const cryptoBalUsd = formatMoney(totalCryptoUsdBal);
  const fiatBalUsd = formatMoney(virtualAccount?.balance ? +virtualAccount?.balance : 0);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetchWallets();
    await refetchAccounts();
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
            <View style={{ marginBottom: 20 }}>
              <Text textAlign="center" fontSize={14}>
                {activeTab} balance
              </Text>
            </View>

            <Text style={{ marginBottom: 16 }} textAlign="center" fontSize={28} weight={700}>
              {activeTab === 'Crypto' ? `₦${cryptoBal}` : `₦${formatMoney(fiats[0]?.balance)}`}
            </Text>

            <View style={styles.nairaValue}>
              <EqualApproximately size={16} color={theme.colors.darkGrey} />
              <Text fontSize={14} color="darkGrey">
                ${activeTab === 'Crypto' ? cryptoBalUsd : fiatBalUsd}
              </Text>
            </View>

            <View style={{ marginBottom: 42 }}>
              <AssetActions />
            </View>

            <View style={{ width: '100%', marginBottom: 30 }}>
              <Tab active={activeTab} tabs={tabs} setActive={setActiveTab} />
            </View>

            {/* <Flatlist */}
            {activeTab === 'Crypto' && (
              <View style={{ gap: 24 }}>
                {wallets?.map((crypto) => (
                  <CryptoItem
                    key={crypto.token}
                    crypto={crypto}
                    onPress={() => navigation.navigate('ViewCrypto', { wallet: crypto })}
                  />
                ))}
              </View>
            )}

            {/* <View style={{ gap: 24 }}>

            </View> */}

            {/* <SkeletonPlaceholder>
              <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
                <SkeletonPlaceholder.Item width={60} height={60} borderRadius={30} />
                <SkeletonPlaceholder.Item marginLeft={20}>
                  <SkeletonPlaceholder.Item width={120} height={20} borderRadius={4} />
                  <SkeletonPlaceholder.Item marginTop={6} width={80} height={20} borderRadius={4} />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder> */}

            {/* <Flatlist */}
            {activeTab === 'Fiat' && (
              <View style={{ gap: 24 }}>
                {fiats.map((fiat) => (
                  <FiatItem
                    key={fiat.token}
                    fiat={fiat}
                    onPress={() => navigation.navigate('ViewCrypto', { wallet: fiat })}
                  />
                ))}
              </View>
            )}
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
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginBottom: 42,
  },
});
