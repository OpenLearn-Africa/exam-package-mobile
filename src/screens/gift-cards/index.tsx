import HeaderNav from '@/components/HeaderNav';
// import TextInput from '@/components/Inputs/TextInput';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { ArrowDownLeft, BanknoteArrowUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, TouchableOpacity, View, ScrollView } from 'react-native';
// import GiftcardItem from './components/GiftcardItem';
import { Tab2 } from '@/components/Tab';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GiftCardStackParamList } from '@/routes/GiftCardStack';
import Button from '@/components/Button';
import useListOrders from './hooks/useListOrders';
import dayjs from 'dayjs';
import { formatMoney } from '@/utils/number';

const tabs: Array<{
  title: string;
  value: string;
}> = [
  {
    title: 'All',
    value: 'all',
  },
  {
    title: 'Buy',
    value: 'credit',
  },
  {
    title: 'Sell',
    value: 'debit',
  },
];

export default function GiftCards() {
  const Navigation = useNavigation<NativeStackNavigationProp<GiftCardStackParamList>>();
  const { orders } = useListOrders();

  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<string>('all');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, paddingVertical: 24 }}>
        <HeaderNav title="Gift Cards" />

        <TouchableOpacity
          onPress={() => {
            Navigation.navigate('SellGiftCard');
          }}
          style={{
            borderColor: theme.colors.grey3,
            borderWidth: 1,
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderRadius: 20,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            width: '100%',
          }}
        >
          <View style={{ width: '100%' }}>
            <BanknoteArrowUp size={40} />
            <View style={{ marginTop: 8 }}>
              <Text fontSize={16} weight={500} style={{ marginBottom: 5 }}>
                Sell Gift cards
              </Text>
              <Text color="secondaryText">Exchange gift cards for NGN instantly.</Text>
            </View>
          </View>
          {/* <ChevronRight /> */}
        </TouchableOpacity>

        <View style={{ marginTop: 38 }}>
          <Text weight={500} fontSize={16} style={{ marginBottom: 12 }}>
            Gift Card Orders
          </Text>

          <Tab2 tabs={tabs} active={activeTab} setActive={setActiveTab} />

          {orders?.length ? (
            <ScrollView style={{ paddingBottom: 32 }}>
              <View style={{ marginTop: 32, gap: 24 }}>
                {orders?.map((item) => (
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      gap: 12,
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                      <View
                        style={{
                          backgroundColor: theme.colors.errorLight,
                          width: 50,
                          height: 50,
                          borderRadius: 40,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <ArrowDownLeft size={24} color={theme.colors.error} />
                      </View>

                      <View style={{ maxWidth: 160 }}>
                        <Text weight={500} style={{ textTransform: 'uppercase' }} numberOfLines={1}>
                          {item.product_name?.toUpperCase()}
                        </Text>
                        <Text fontSize={10} color="secondaryText" style={{ marginTop: 6 }}>
                          {dayjs(item.createdAt).format('HH:MMA')}
                        </Text>
                      </View>
                    </View>

                    <View>
                      <Text fontSize={12} weight={500}>
                        ₦{formatMoney(item.return_in_ngn)}
                      </Text>
                      <Text
                        fontSize={10}
                        color="secondaryText"
                        style={{ marginTop: 6, textTransform: 'uppercase' }}
                      >
                        {item.status?.toLowerCase()}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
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
                  No orders yet
                </Text>

                <Button
                  text="Start trading"
                  onPress={() => {
                    Navigation.navigate('SellGiftCard');
                  }}
                />
              </View>
            </View>
          )}
        </View>

        {/* <View>
          <TextInput placeholder="Search gift cards" endAdornment={<SearchIcon />} />

          <View>
            <GiftcardItem name="AMAZON" denomination="₦100" price="₦100" />
          </View>
        </View> */}
      </ScreenWrapper>
    </SafeAreaView>
  );
}
