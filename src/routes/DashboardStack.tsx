import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from '@/screens/dashboard';
import DepositFiat from '@/screens/wallets/deposit-fiat';
import WithdrawFiat from '@/screens/withdraw-fiat';
import Amount from '@/screens/withdraw-fiat/amount';
import { Bank } from '@/models/payment';
import { ValidateAccountResponse } from '@/api/payment/types';
import WithdrawFiatEmail from '@/screens/withdraw-fiat/withdraw-fiat-email';
import Airtime from '@/screens/bills-payment/airtime';
import MobileData from '@/screens/bills-payment/mobile-data';
import Cable from '@/screens/bills-payment/cable';
import Electricity from '@/screens/bills-payment/electricity';
import Betting from '@/screens/bills-payment/betting';

export type DashboardStackParamList = {
  Dashboard: undefined;
  DepositFiat: undefined;
  WithdrawFiat: undefined;
  Amount: { bank: Bank; accountDetails: ValidateAccountResponse };
  WithdrawFiatEmail: undefined;
  Airtime: undefined;
  DataPlan: undefined;
  Cable: undefined;
  Electricity: undefined;
  Betting: undefined;
};

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export default function DashboardStack() {
  return (
    <Stack.Navigator initialRouteName="Dashboard" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="DepositFiat" component={DepositFiat} />
      <Stack.Screen name="WithdrawFiat" component={WithdrawFiat} />
      <Stack.Screen name="Amount" component={Amount} />
      <Stack.Screen name="WithdrawFiatEmail" component={WithdrawFiatEmail} />
      <Stack.Screen name="Airtime" component={Airtime} />
      <Stack.Screen name="DataPlan" component={MobileData} />
      <Stack.Screen name="Cable" component={Cable} />
      <Stack.Screen name="Electricity" component={Electricity} />
      <Stack.Screen name="Betting" component={Betting} />
    </Stack.Navigator>
  );
}
