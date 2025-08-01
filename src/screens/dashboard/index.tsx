import CompleteKycBanner from '@/components/CompleteKycBanner';
import ReferBanner from '@/components/ReferBanner';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import ScreenWrapper from '@/styles/ScreenWrapper';
import {
  // ArrowLeftRight,
  Eye,
  EyeOff,
  Layers,
  Lightbulb,
  SatelliteDishIcon,
  Smartphone,
  Volleyball,
} from 'lucide-react-native';
import Pattern from '@/assets/vector/dash-pattern.png';
// import Gift from '@/assets/icons/gift.svg';
// import MoneyReceive from '@/assets/icons/money-receive.svg';
// import Bill from '@/assets/icons/bill.svg';

import React, { useState } from 'react';
import {
  ImageBackground,
  StatusBar,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  ImageSourcePropType,
  RefreshControl,
} from 'react-native';
import AssetActions from '@/components/AssetActions';
import { useAuth } from '@/hooks/useAuth';
import { formatMoney } from '@/utils/number';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import WithdrawFiatModal from './components/WithdrawFiatModal';

export default function Dashboard() {
  const { theme } = useTheme();
  const { currentUser } = useAuth();
  const [showBal, setShowBal] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isWithdraw, setIsWithdraw] = useState(false);
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();

  const quickLinks = [
    {
      label: 'Airtime',
      icon: <Smartphone width={22} height={22} color={theme.colors.mainText} />,
      action: () => Navigation.navigate('Airtime'),
    },
    {
      label: 'Data plan',
      icon: <Layers size={22} color={theme.colors.mainText} />,
      action: () => Navigation.navigate('DataPlan'),
    },
    {
      label: 'Electricity',
      icon: <Lightbulb width={22} height={22} color={theme.colors.mainText} />,
      action: () => Navigation.navigate('Electricity'),
    },
    {
      label: 'Cable',
      icon: <SatelliteDishIcon width={22} height={22} />,
      action: () => Navigation.navigate('Cable'),
    },
    {
      label: 'Betting',
      icon: <Volleyball width={22} height={22} />,
      action: () => Navigation.navigate('Betting'),
    },
    // {
    //   label: 'Convert Airtime',
    //   icon: <MoneyReceive width={24} height={24} />,
    // },
  ];

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    console.log('Refreshing...');
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [refreshing]);

  const formattedBalance = formatMoney(+currentUser?.balance?.ngn_balance);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.95)' }}>
          <ImageBackground
            source={Pattern as ImageSourcePropType}
            style={{ flex: 1 }}
            resizeMode="cover"
          >
            <ScreenWrapper
              style={{
                backgroundColor: 'transparent',
                paddingTop: 65,
                paddingBottom: 100,
                flex: 1,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  gap: 8,
                  alignItems: 'center',
                  marginBottom: 38,
                  paddingTop: 8,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: theme.colors.primary,
                    borderRadius: '50%',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text color="background" fontSize={20} weight={600}>
                    D
                  </Text>
                </View>
                <View>
                  <Text color="background" fontSize={14} weight={600}>
                    Hello, {capitalizeFirstLetter(currentUser?.firstname)}
                  </Text>
                  <Text color="background" fontSize={12}>
                    Good afternoon
                  </Text>
                </View>
              </View>

              <View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    gap: 12,
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                >
                  <Text fontSize={15} color="background">
                    Total balance
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setShowBal((prev) => !prev);
                    }}
                  >
                    {showBal ? (
                      <EyeOff color={theme.colors.background} size={20} />
                    ) : (
                      <Eye color={theme.colors.background} size={20} />
                    )}
                  </TouchableOpacity>
                </View>

                <Text
                  color="background"
                  style={{ letterSpacing: 1.2 }}
                  fontSize={34}
                  weight={700}
                  textAlign="center"
                >
                  {showBal ? (
                    <>
                      ₦{formattedBalance.slice(0, formattedBalance.length - 2)}
                      <Text fontSize={28} weight={700}>
                        {formattedBalance.slice(-2)}
                      </Text>
                    </>
                  ) : (
                    '*******'
                  )}
                </Text>

                <TouchableOpacity
                  style={{ marginTop: 16 }}
                  onPress={() => {
                    Navigation.navigate('DepositFiat');
                  }}
                >
                  <Text color="background" textAlign="center">
                    View account details
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{ marginTop: 16 }}
                  onPress={() => {
                    setIsWithdraw(true);
                  }}
                >
                  <Text color="background" textAlign="center">
                    Withdraw funds
                  </Text>
                </TouchableOpacity>
              </View>
            </ScreenWrapper>
          </ImageBackground>
        </View>

        <View
          style={{
            backgroundColor: theme.colors.background,
            flex: 1,
            marginBottom: 30,
            borderRadius: 16,
            marginTop: -16,
          }}
        >
          <View
            style={{ marginTop: -36, width: '88%', marginHorizontal: 'auto', marginBottom: 40 }}
          >
            <AssetActions />
          </View>

          <ScreenWrapper style={{ flex: 1, gap: 32 }}>
            <View>
              <Text fontSize={14} weight={700} style={{ marginBottom: 16 }}>
                Quick Payments
              </Text>

              <View
                style={[
                  styles.quickLinkContainer,
                  {
                    backgroundColor: theme.colors.grey4,
                    borderColor: theme.colors.grey5,
                  },
                ]}
              >
                {quickLinks.map((item) => (
                  <TouchableOpacity
                    key={item.label}
                    style={styles.quickLinkItem}
                    onPress={item.action}
                  >
                    <View
                      style={[
                        styles.quickLinkIcon,
                        {
                          backgroundColor: theme.colors.background,
                          borderColor: theme.colors.grey5,
                        },
                      ]}
                    >
                      {item.icon}
                    </View>
                    <Text fontSize={10} textAlign="center">
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <CompleteKycBanner />

            <View>
              <Text fontSize={14} weight={700} style={{ marginBottom: 16 }}>
                Refer and Earn
              </Text>

              <ReferBanner />
            </View>
          </ScreenWrapper>
        </View>

        <WithdrawFiatModal
          visible={isWithdraw}
          onClose={() => {
            setIsWithdraw(false);
          }}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  quickLinkContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 12,
    borderWidth: 1,
    rowGap: 24,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },

  quickLinkItem: {
    width: '25%',
    alignItems: 'center',
  },
  quickLinkIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 45,
    height: 45,
    borderRadius: '50%',
    marginHorizontal: 'auto',
    marginBottom: 8,
    borderWidth: 0.5,
  },
});
