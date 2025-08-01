import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import HeaderNav from '@/components/HeaderNav';
import TextInput from '@/components/Inputs/TextInput';
import Text from '@/components/Text';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import { useTheme } from '@/contexts/ThemeContext';
import { WalletStackParamList } from '@/routes/WalletStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation, useRoute } from '@react-navigation/native';
// import QRCodeScanner from 'react-native-qrcode-scanner';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  SafeAreaView,
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import Button from '@/components/Button';
import { ScanQrCode } from 'lucide-react-native';
import SelectInput from '@/components/Inputs/Select';
import { DigitalWallet } from '@/models/wallet';
import { formatMoney } from '@/utils/number';
import useAssignDigitalWallet from '../hooks/useAssignDigitalWallet';

export default function WithdrawCrypto() {
  const minimum = 0.0005;
  const { theme } = useTheme();
  const route = useRoute();
  const wallet = (route?.params as { wallet: DigitalWallet }).wallet;
  const { assignWallet, data } = useAssignDigitalWallet();
  const navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();

  const [showScanner, setShowScanner] = useState(false);

  const schema = yup.object().shape({
    address: yup.string().required('Required'),
    network: yup.string().required('Required'),
    amount: yup
      .number()
      .typeError('Required')
      .required('Required')
      .min(minimum, `Minimum amount allowed is ${minimum} ${wallet?.token}`)
      .max(+wallet?.cryptoBalance, 'Amount is greater than available balance'),
  });

  const {
    control,
    handleSubmit,
    // setValue,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  // const handleQRCodeRead = (e: { data: string }) => {
  //   setValue('address', e.data); // assuming the scanned QR value is the address
  //   setShowScanner(false);
  // };

  useEffect(() => {
    if (wallet.token) {
      assignWallet({
        tokenName: wallet?.token,
      });
    }
  }, [wallet.token]);

  const amount = watch('amount');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={styles.container}>
        <ScrollView>
          <View>
            <HeaderNav onBack={navigation.goBack} title={`Withdraw ${'USDT'}`} />

            {/* 👇 Modal QR Scanner */}
            <Modal visible={showScanner} animationType="slide">
              {/* <QRCodeScanner
                onRead={handleQRCodeRead}
                flashMode={RNCamera.Constants.FlashMode.auto}
                showMarker={true}
                topContent={<Text>Scan QR code</Text>}
                bottomContent={<Button text="Cancel" onPress={() => setShowScanner(false)} />}
              /> */}
            </Modal>

            <View style={styles.activeCryptoWrapper}>
              <View style={styles.activeCryptoContent}>
                <Image
                  source={{
                    uri: `${COIN_IMAGE_PATH}${wallet.token}.png`,
                  }}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
                <Text weight={500}>{wallet.token}</Text>
              </View>
              <View>
                <Text color="darkGrey" fontSize={10} style={{ marginBottom: 4 }}>
                  Wallet Balance
                </Text>
                <Text fontSize={12}>
                  {formatMoney(+wallet.cryptoBalance || 0, 8)} {wallet.token}
                </Text>
              </View>
            </View>

            <View style={{ gap: 24, marginBottom: 32 }}>
              <Controller
                control={control}
                name="address"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value}
                    placeholder="Paste wallet address"
                    label="Withdrawal address"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    {...(errors?.address && { error: errors?.address })}
                    endAdornment={
                      <TouchableOpacity onPress={() => setShowScanner(true)}>
                        <ScanQrCode color={theme.colors.secondaryText} size={20} />
                      </TouchableOpacity>
                    }
                  />
                )}
              />

              <Controller
                control={control}
                name="network"
                render={({ field: { onChange, onBlur, value } }) => (
                  <SelectInput
                    options={
                      data?.address?.map((item) => ({
                        label: item.protocol,
                        value: item.protocol,
                      })) || []
                    }
                    value={value}
                    placeholder="Select network"
                    label="Withdrawal network"
                    onChange={onChange}
                    onBlur={onBlur}
                    {...(errors?.network && { error: errors?.network })}
                  />
                )}
              />

              <Controller
                control={control}
                name="amount"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value ? String(value) : ''}
                    placeholder={`Minimum ${minimum}`}
                    label="Withdrawal amount"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    {...(errors?.amount && { error: errors?.amount })}
                  />
                )}
              />
            </View>

            <View>
              <Text style={{ lineHeight: 17 }} fontSize={12} color="secondaryText">
                ⚠️ Please be cautious when sending funds. Myecurrency cannot recover funds sent to
                incorrect or fraudulent wallet addresses.
              </Text>
            </View>
          </View>
        </ScrollView>
        <View>
          <View style={{ gap: 6, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text fontSize={12}>Network fee</Text>
              <Text fontSize={12}>Zero transaction fees</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text fontSize={12}>Credited amount</Text>
              <Text fontSize={12}>
                {amount ? formatMoney(+amount, 8) : '--'} {wallet?.token}
              </Text>
            </View>
          </View>
          <Button
            text="Withdraw"
            disabled={!isValid}
            onPress={handleSubmit((data) => {
              console.log(data);
              navigation.navigate('WithdrawCryptoConfirm', {
                summary: {
                  'Wallet address': data?.address,
                  'Amount withdrawn': `${formatMoney(+data?.amount, 8)} ${wallet?.token}`,
                  Network: data?.network,
                  'Transaction fee': 'Free',
                },
                title: 'Confirm to Withdraw',
                wallet,
                mutationSource: 'withdraw',
                payload: {
                  usdAmount: data.amount,
                  baseAmount: String(data.amount),
                  base: wallet.token,
                  quoteAmount: String(data.amount),
                  quote: wallet.token,
                  address: data.address,
                  type: 'external',
                  protocol: data.network,
                },
              });
            })}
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
  activeCryptoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  activeCryptoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
