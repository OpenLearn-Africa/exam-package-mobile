import Text from '@/components/Text';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import QRCode from 'react-native-qrcode-svg';

import { useTheme } from '@/contexts/ThemeContext';
import { WalletStackParamList } from '@/routes/WalletStack';
import HeaderNav from '@/components/HeaderNav';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronLeft, Copy } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Button from '@/components/Button';
import useAssignDigitalWallet from './hooks/useAssignDigitalWallet';
import { DigitalWallet } from '@/models/wallet';
import { formatMoney } from '@/utils/number';

export default function DepositCrypto() {
  const route = useRoute();

  const { assignWallet, data, isLoading } = useAssignDigitalWallet();
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();
  const [active, setActive] = useState('BEP-20');
  const wallet = (route?.params as { wallet: DigitalWallet }).wallet;

  const { theme } = useTheme();

  const minimum = '-';

  useEffect(() => {
    if (wallet.token) {
      assignWallet({
        tokenName: wallet?.token,
      });
    }
  }, [wallet.token]);

  useEffect(() => {
    if (data?.address && data?.address?.length) {
      setActive(data?.address[0]?.protocol);
    }
  }, [data?.address]);

  const activeNetwork = data?.address?.find((item) => item.protocol === active);

  const copyToClipboard = () => {
    Clipboard.setString(activeNetwork?.address ?? '');
    Toast.show({
      type: 'success',
      text1: 'Wallet address copied!',
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <>
          {!data?.address ? (
            <ScreenWrapper style={[styles.container, { justifyContent: 'space-between' }]}>
              <HeaderNav onBack={navigation.goBack} title={`Deposit Crypto`} />
              <View></View>
              <Button
                onPress={() => {
                  assignWallet({
                    tokenName: wallet?.token,
                  });
                }}
                text={`Create ${wallet?.token} wallet`}
              />
            </ScreenWrapper>
          ) : (
            <ScrollView style={{ flex: 1 }}>
              <ScreenWrapper style={styles.container}>
                <View style={{ marginBottom: 42 }}>
                  <TouchableOpacity
                    style={{ position: 'absolute', top: -4, zIndex: 1 }}
                    onPress={() => navigation.goBack()}
                  >
                    <ChevronLeft size={30} />
                  </TouchableOpacity>
                  <Text weight={600} textAlign="center" fontSize={16}>
                    Deposit Crypto
                  </Text>
                </View>

                <View style={styles.activeCryptoWrapper}>
                  <View style={styles.activeCryptoContent}>
                    <Image
                      source={{
                        uri: `${COIN_IMAGE_PATH}${wallet?.token}.png`,
                      }}
                      style={{ width: 24, height: 24 }}
                      resizeMode="contain"
                    />
                    <Text weight={500}>{wallet?.token}</Text>
                  </View>
                  <View>
                    <Text color="darkGrey" fontSize={10} style={{ marginBottom: 4 }}>
                      Current Balance
                      {/* Price */}
                    </Text>
                    <Text fontSize={12}>
                      {formatMoney(+wallet?.cryptoBalance || 0, 8)} {wallet?.token}{' '}
                    </Text>
                  </View>
                </View>

                <View>
                  <Text fontSize={14} weight={500} style={{ marginBottom: 16 }}>
                    Available Networks
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      flexWrap: 'wrap',
                      gap: 16,
                      marginBottom: 32,
                    }}
                  >
                    {data?.address?.map((item) => (
                      <TouchableOpacity
                        key={item.protocol}
                        onPress={() => {
                          setActive(item.protocol);
                        }}
                        style={[
                          styles.networkItem,
                          {
                            borderColor: theme.colors.primaryLight,
                            backgroundColor:
                              active === item.protocol ? theme.colors.primary : theme.colors.grey1,
                          },
                        ]}
                      >
                        <Text
                          color={active === item.protocol ? 'background' : 'primary'}
                          weight={500}
                        >
                          {item.protocol}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <View
                    style={{
                      marginBottom: 40,
                      alignItems: 'center',
                    }}
                  >
                    <View style={[styles.qrWrapper, { backgroundColor: theme.colors.background }]}>
                      <QRCode
                        color={theme.colors.neutral}
                        size={180}
                        value={activeNetwork?.address}
                      />
                    </View>
                    <Text
                      textAlign="center"
                      fontSize={13}
                      color="secondaryText"
                      style={{ lineHeight: 20 }}
                    >
                      Scan QRcode to deposit into your {wallet?.token} wallet.
                    </Text>
                  </View>
                </View>

                <View>
                  <View style={{ marginBottom: 24 }}>
                    <Text weight={500} style={{ marginBottom: 6 }}>
                      Wallet Address
                    </Text>
                    <View
                      style={[
                        styles.pillWrapper,
                        {
                          backgroundColor: theme.colors.grey1,
                        },
                      ]}
                    >
                      <Text style={{ opacity: 0.8, maxWidth: '85%' }} fontSize={12}>
                        {activeNetwork?.address}
                      </Text>
                      <TouchableOpacity
                        style={[styles.copyIcon, { backgroundColor: theme.colors.background }]}
                        onPress={copyToClipboard}
                      >
                        <Copy color={theme.colors.primary} size={18} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.pillWrapper,
                      {
                        backgroundColor: theme.colors.primaryLight,
                        marginBottom: 32,
                      },
                    ]}
                  >
                    <Text color="primary" weight={500}>
                      Minimum deposit
                    </Text>
                    <Text>
                      {minimum} {wallet?.token}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.noteSection,
                      {
                        borderColor: theme.colors.grey5,
                      },
                    ]}
                  >
                    <Text style={{ marginBottom: 16 }}>PLEASE NOTE:</Text>
                    <View style={{ gap: 12 }}>
                      <Text color="darkGrey" fontSize={12}>
                        Please select the preferred {wallet?.token} network and only send from the
                        selected network.
                      </Text>
                      <Text color="darkGrey" fontSize={12}>
                        Sending Token other than {wallet?.token} will result in loss of asset.
                      </Text>
                      <Text color="darkGrey" fontSize={12}>
                        If you deposit any amount below {minimum} {wallet?.token}, you risk losing
                        your asset.
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={{ gap: 16, marginTop: 24 }}>
                  <Button text="Share Address" />
                  <Button variant="secondary" text="Save as Image" />
                </View>
              </ScreenWrapper>
            </ScrollView>
          )}
        </>
      )}
    </SafeAreaView>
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
  activeCryptoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 32,
    justifyContent: 'space-between',
  },
  activeCryptoContent: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  networkItem: {
    height: 40,
    width: '30%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Android shadow
    elevation: 5,
  },
  qrWrapper: {
    // iOS shadow
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Android shadow
    elevation: 5,
    padding: 24,
    borderRadius: 16,
  },
  pillWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    paddingHorizontal: 16,
    borderRadius: 24,
  },
  copyIcon: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  noteSection: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 16,
  },
});
