import Text from '@/components/Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { X } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import Button from '@/components/Button';
import React, { useState } from 'react';
import { Modal, SafeAreaView, TouchableOpacity, View, Image } from 'react-native';
import SecurityCode from '@/components/SecurityCode';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};
export default function Confirm({ isOpen, onClose }: Props) {
  const { theme } = useTheme();
  const [isSecurity, setIsSecurity] = useState(false);
  const details = {
    'Wallet address': 'eieiieiiei3ie3iei3ie',
    'Amount withdrawn': '0.0005 BTC',
    Network: 'BEP-20',
    'Transaction fee': 'Free',
  };

  return (
    <>
      {!isSecurity && (
        <Modal visible={isOpen} animationType="slide">
          <SafeAreaView style={{ flex: 1 }}>
            <View style={{ position: 'relative', paddingTop: 30 }}>
              <ScreenWrapper>
                <Text textAlign="center" fontSize={20} style={{ marginTop: 2 }} weight={600}>
                  Confirm to Withdrawss
                </Text>
                <TouchableOpacity
                  style={{ position: 'absolute', right: 20, top: 6 }}
                  onPress={onClose}
                >
                  <X size={20} />
                </TouchableOpacity>
              </ScreenWrapper>
            </View>

            <ScreenWrapper
              style={{
                marginTop: 32,
                flex: 1,
                justifyContent: 'space-between',
              }}
            >
              <View>
                <View style={{ marginBottom: 24, alignItems: 'center' }}>
                  <Image
                    source={{
                      uri: `${COIN_IMAGE_PATH}${'USDT'}.png`,
                    }}
                    style={{ width: 80, height: 80, marginBottom: 3 }}
                    resizeMode="contain"
                  />
                  <Text weight={500} fontSize={16} style={{ marginTop: 8 }}>
                    - USDT 0.9902888
                  </Text>
                </View>
                <View style={{ gap: 20, marginTop: 24 }}>
                  {Object.keys(details).map((item, index) => (
                    <View
                      key={item}
                      style={{
                        borderBottomColor: theme.colors.grey5,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottomWidth: index < Object.keys(details)?.length - 1 ? 0.5 : 0,
                        paddingBottom: 16,
                      }}
                    >
                      <Text color="darkGrey" fontSize={13}>
                        {item}
                      </Text>
                      <Text color="darkGrey" fontSize={13}>
                        {details[item as keyof typeof details]}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={{ marginTop: 20 }}>
                <Button
                  text="Withdraw"
                  onPress={() => {
                    setIsSecurity(true);
                  }}
                />
              </View>
            </ScreenWrapper>
          </SafeAreaView>
        </Modal>
      )}

      <SecurityCode
        show={isSecurity}
        onPinComplete={(value) => {
          console.log(value);
        }}
        onBack={() => {
          setIsSecurity(false);
        }}
        onContinue={() => {}}
      />
    </>
  );
}
