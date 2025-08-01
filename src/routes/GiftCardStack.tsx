import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GiftCards from '@/screens/gift-cards';
import SellGiftCard from '@/screens/gift-cards/sell-gift-card';

export type GiftCardStackParamList = {
  GiftCards: undefined;
  SellGiftCard: undefined;
};

const Stack = createNativeStackNavigator<GiftCardStackParamList>();

export default function GiftCardStack() {
  return (
    <Stack.Navigator initialRouteName="GiftCards" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GiftCards" component={GiftCards} />
      <Stack.Screen name="SellGiftCard" component={SellGiftCard} />
    </Stack.Navigator>
  );
}
