import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import BottomTabNavigator from '@/components/BottomTabNavigator.tsx';
import Home3 from '@/assets/icons/home-3.svg';
import Home3Bold from '@/assets/icons/home-3-bold.svg';
import Wallet3 from '@/assets/icons/wallet-3.svg';
import Wallet3Bold from '@/assets/icons/wallet-3-bold.svg';
import Cards from '@/assets/icons/cards.svg';
import CardsBold from '@/assets/icons/cards-bold.svg';
import Trade from '@/assets/icons/trade.svg';
import TradeBold from '@/assets/icons/trade-bold.svg';
import ProfileIcon from '@/assets/icons/profile.svg';
import ProfileBold from '@/assets/icons/profile-bold.svg';
// import { useAuth } from '@/hooks/useAuth';

import WalletStack from './WalletStack';
import Card from '@/screens/cards';
import ProfileStack from './ProfileStack';
import DashboardStack from './DashboardStack';
import GiftCardStack from './GiftCardStack';
// import { getFocusedRouteNameFromRoute, RouteProp } from '@react-navigation/native';
// import * as RootNavigation from './RootNavigation';

// export type RootTabParamList = {
//   HomeTab: undefined;
//   WalletTab: undefined;
//   CardTab: undefined;
//   TransactionsTab: undefined;
//   ProfileTab: undefined;
// };

// type DashboardTabsProps = {
//   navigation: BottomTabNavigationProp<RootTabParamList, 'HomeTab'>;
//   route: RouteProp<RootTabParamList, 'HomeTab'>;
// };

const Tab = createBottomTabNavigator();

const icons = {
  HomeTab: (color: string) => ({
    focused: <Home3Bold width="28" height="28" stroke={color} />,
    notFocused: <Home3 width="28" height="28" stroke={color} />,
  }),

  WalletTab: (color: string) => ({
    focused: <Wallet3Bold width="28" height="28" stroke={color} />,
    notFocused: <Wallet3 width="28" height="28" stroke={color} />,
  }),

  CardTab: (color: string) => ({
    focused: <CardsBold width="28" height="28" color={color} />,
    notFocused: <Cards width="28" height="28" color={color} />,
  }),

  GiftCardsTab: (color: string) => ({
    focused: <TradeBold width="28" height="28" color={color} />,
    notFocused: <Trade width="28" height="28" color={color} />,
  }),

  ProfileTab: (color: string) => ({
    focused: <ProfileBold width="28" height="28" color={color} />,
    notFocused: <ProfileIcon width="28" height="28" color={color} />,
  }),
};

const tabScreens: {
  name: string;
  label?: string;
  component: React.ComponentType<any>;
}[] = [
  {
    name: 'HomeTab',
    label: 'Home',
    component: DashboardStack,
  },
  {
    name: 'WalletTab',
    label: 'Wallet',
    component: WalletStack,
  },
  {
    name: 'CardTab',
    label: 'Cards',
    component: Card,
  },
  {
    name: 'GiftCardsTab',
    label: 'Gift cards',
    component: GiftCardStack,
  },
  {
    name: 'ProfileTab',
    label: 'Profile',
    component: ProfileStack,
  },
];

export default function DashboardTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <BottomTabNavigator {...props} />}>
      {tabScreens.map((item, index) => (
        <Tab.Screen
          key={index}
          name={item.name}
          component={item.component}
          options={{
            headerShown: false,
            tabBarLabel: item.label,
            tabBarIcon: ({ color, focused }) =>
              focused
                ? icons[item.name as keyof typeof icons](color).focused
                : icons[item.name as keyof typeof icons](color).notFocused,
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
