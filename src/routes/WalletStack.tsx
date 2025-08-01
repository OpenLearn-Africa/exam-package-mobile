import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Assets from '@/screens/wallets';
import ViewCrypto from '@/screens/wallets/view-crypto';
import DepositCrypto from '@/screens/wallets/deposit-crypto';
import WithdrawCrypto from '@/screens/wallets/withdraw-crypto';
import WithdrawCryptoConfirm from '@/screens/wallets/withdraw-crypto-confirm';
import WithdrawCryptoCompleted from '@/screens/wallets/withdraw-crypto-completed';
import ConvertCrypto from '@/screens/wallets/convert-crypto';
import FiatCrypto from '@/screens/wallets/fiat-to-crypto';

import { DigitalWallet, NairaVirtualAccount } from '@/models/wallet';
import TradeContextProvider from '@/contexts/TradeContext';
import DepositFiat from '@/screens/wallets/deposit-fiat';

export type ConfirmPagePayload = {
  base: string;
  quote: string;
  quoteAmount: string;
  baseAmount: string;
  usdAmount: number | string;
  address?: string;
  type?: string;
  protocol?: string;
};

export type Side = 'swap' | 'buy' | 'sell' | 'withdraw';

export type WalletStackParamList = {
  Crypto: undefined;
  ViewCrypto: { wallet: DigitalWallet | NairaVirtualAccount };
  DepositCrypto: { wallet: DigitalWallet | NairaVirtualAccount };
  WithdrawCrypto: { wallet: DigitalWallet | NairaVirtualAccount };
  WithdrawCryptoConfirm: {
    summary: any;
    wallet: DigitalWallet | NairaVirtualAccount;
    mutationSource: Side;
    payload: ConfirmPagePayload;
    title?: string;
  };
  WithdrawCryptoCompleted: undefined;
  ConvertCrypto: { wallet: DigitalWallet | NairaVirtualAccount };
  ConvertCryptoConfirm: undefined;
  ConvertCryptoConfirmCompleted: undefined;
  TradeCrypto: undefined;
  TradeCryptoConfirm: undefined;
  TradeCryptoCompleted: undefined;
  FiatCrypto: { wallet: DigitalWallet | NairaVirtualAccount; side?: 'buy' | 'sell' };
  DepositFiat: undefined;
};

const Stack = createNativeStackNavigator<WalletStackParamList>();

export default function WalletStack() {
  return (
    <TradeContextProvider>
      <Stack.Navigator initialRouteName="Crypto" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Crypto" component={Assets} />
        <Stack.Screen name="ViewCrypto" component={ViewCrypto} />
        <Stack.Screen name="DepositCrypto" component={DepositCrypto} />
        <Stack.Screen name="WithdrawCrypto" component={WithdrawCrypto} />
        <Stack.Screen name="WithdrawCryptoConfirm" component={WithdrawCryptoConfirm} />
        <Stack.Screen name="WithdrawCryptoCompleted" component={WithdrawCryptoCompleted} />
        <Stack.Screen name="ConvertCrypto" component={ConvertCrypto} />
        <Stack.Screen name="FiatCrypto" component={FiatCrypto} />
        <Stack.Screen name="DepositFiat" component={DepositFiat} />
      </Stack.Navigator>
    </TradeContextProvider>
  );
}

//
