import { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Image, FlatList, SafeAreaView } from 'react-native';
import Text from '../Text';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/contexts/ThemeContext';
import CardSend from '@/assets/icons/card-send.svg';
import Trade from '@/assets/icons/trade-primary.svg';
import useGetUserKycInfo from '@/hooks/useGetUserKycInfo';
import MoneyWithdraw from '@/assets/icons/money-withdraw.svg';
import { WalletStackParamList } from '@/routes/WalletStack';
import { countOccurrences } from '@/utils/array';
import Button from '@/components/Button';

import CustomModal from '@/components/CustomModal';

import useListAvailableWallets from '@/hooks/useListAvailableWallets';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import TradeModal from './Trademodal';
import ModalComponent from '../Modal/ModalComponent';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import TextInput from '../Inputs/TextInput';
import HeaderNav from '../HeaderNav';

export default function AssetActions() {
  const { theme } = useTheme();
  const { requirements: req } = useGetUserKycInfo();
  const Navigation = useNavigation<NativeStackNavigationProp<WalletStackParamList>>();

  const { wallets = [] } = useListAvailableWallets();
  const [isModalVisible, setModalVisible] = useState(false);
  const [isTradeVisible, setTradeVisible] = useState(false);
  const [isUpgrade, setIsUpgrade] = useState(false);
  const [isTrade, setIsTrade] = useState<null | {
    screen: string;
    side?: string;
  }>(null);

  const [selected, setSelected] = useState<null | string>(null);

  const options = wallets?.map((item) => ({
    label: item.token,
    value: item.token,
  }));

  const requirements = Object.values(req);

  const count = countOccurrences(requirements, 1);

  console.log(selected);

  const primaryActions = [
    {
      label: 'Deposit',
      icon: <CardSend width={24} height={24} />,
      onPress: () => {
        if (count == 4) {
          setModalVisible(true);
          return setSelected('DepositCrypto');
        }
        setIsUpgrade(true);
      },
    },
    {
      label: 'Trade',
      icon: <Trade stroke="red" width={24} height={24} />,
      onPress: () => {
        if (count == 4) {
          setTradeVisible(true);
          return;
        }
        setIsUpgrade(true);
      },
    },
    {
      label: 'Withdraw',
      icon: <MoneyWithdraw width={24} height={24} />,
      onPress: () => {
        if (count == 4) {
          setModalVisible(true);
          return setSelected('WithdrawCrypto');
        }
        setIsUpgrade(true);
      },
    },
  ];

  return (
    <View
      style={[
        styles.primaryActionsContainer,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      {primaryActions.map((item) => (
        <TouchableOpacity style={{ gap: 8 }} key={item.label} onPress={item.onPress}>
          <View
            style={[
              styles.primaryActions,
              {
                backgroundColor: theme.colors.primaryLight,
              },
            ]}
          >
            {item.icon}
          </View>
          <Text textAlign="center" fontSize={12}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}

      <ModalComponent visible={isModalVisible} animationType="fade" transparent>
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 40,
            maxHeight: '90%',
            position: 'relative',
            backgroundColor: theme.colors.background,
            borderRadius: 32,
            top: 0,
            flex: 1,
          }}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <View>
              <HeaderNav
                title="Select Asset"
                marginBottom={24}
                onBack={() => {
                  if (isTrade) {
                    setTradeVisible(true);
                  }

                  setModalVisible(false);
                  setIsTrade(null);
                }}
              />
            </View>
            <View style={{ marginBottom: 16 }}>
              <TextInput placeholder="Search asset" />
            </View>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(false);
                    if (selected) {
                      Navigation.navigate('WalletTab', {
                        screen: selected || isTrade?.screen,
                        initial: false,
                        params: {
                          wallet: wallets?.find((wallet) => wallet.token === item.value),
                          ...(isTrade?.side &&
                            selected === 'FiatCrypto' && { side: isTrade?.side }),
                        },
                      });
                    }
                  }}
                  style={styles.option}
                >
                  <Image
                    source={{
                      uri: `${COIN_IMAGE_PATH}${item?.value}.png`,
                    }}
                    style={{ width: 32, height: 32, borderRadius: 50, zIndex: 2 }}
                    resizeMode="contain"
                  />
                  <Text
                    fontSize={16}
                    style={{
                      color: item.value === 'value' ? theme.colors.primary : theme.colors.mainText,
                    }}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </View>
      </ModalComponent>

      <CustomModal
        visible={isUpgrade}
        onClose={() => {
          setIsUpgrade(false);
        }}
      >
        <View style={{ gap: 24 }}>
          <Text>
            Account KYC has not been completed, kindly complete KYC to trade on your account
          </Text>

          <Button
            text="Complete KYC"
            onPress={() => {
              setIsUpgrade(false);
              Navigation.navigate('ProfileTab', {
                screen: 'Kyc',
                initial: false,
              });
            }}
          />
        </View>
      </CustomModal>

      <TradeModal
        visible={isTradeVisible}
        onClose={() => {
          setTradeVisible(false);
        }}
        onContinue={(params) => {
          setTradeVisible(false);
          setModalVisible(true);
          setIsTrade(params);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  primaryActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 16,
    paddingHorizontal: 36,
    paddingVertical: 24,
    width: '100%',
    marginHorizontal: 'auto',

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Android shadow
    elevation: 5,
    // borderWidth: 1,
  },
  primaryActions: {
    width: 55,
    height: 55,
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    marginHorizontal: 20,
    borderRadius: 10,
    maxHeight: '60%',
    padding: 10,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
