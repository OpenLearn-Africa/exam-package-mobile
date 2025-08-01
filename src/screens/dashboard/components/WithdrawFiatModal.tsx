import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ArrowLeftRight, ChevronRight, X } from 'lucide-react-native';
// UserPlus2
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import ModalComponent from '@/components/Modal/ModalComponent';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '@/routes/DashboardStack';
// import BankIcon from '@/assets/icons/bank.svg';

export default function WithdrawFiatModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { theme } = useTheme();

  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();

  const options = [
    {
      title: 'Bank Transfer',
      description: 'Send to your bank account',
      action: () => {
        onClose();
        Navigation.navigate('WithdrawFiat');
      },
      icon: <ArrowLeftRight color={theme.colors.darkGrey} size={24} />,
    },
    // {
    //   title: 'MyEC user handle',
    //   description: 'Send to a MyEC user wallet',
    //   action: () => {
    //     onClose();
    //     Navigation.navigate('WithdrawFiatEmail');
    //   },
    //   icon: <UserPlus2 size={24} color={theme.colors.mainText} />,
    // },
  ];

  return (
    <ModalComponent visible={visible} transparent>
      <View
        style={{
          paddingTop: 36,
          paddingHorizontal: 20,
          paddingBottom: 50,
          backgroundColor: theme.colors.background,
          borderRadius: 32,
        }}
      >
        <View>
          <View>
            <TouchableOpacity
              style={{ top: 0, right: 0, position: 'absolute', zIndex: 10 }}
              onPress={onClose}
            >
              <X />
            </TouchableOpacity>
            <View>
              <Text fontSize={20} textAlign="center" weight={600}>
                Select destination
              </Text>
            </View>
          </View>
        </View>

        <View style={{ marginTop: 36, gap: 12 }}>
          {options.map((item) => (
            <TouchableOpacity
              onPress={item.action}
              key={item.title}
              style={{
                borderRadius: 16,
                paddingVertical: 20,
                paddingHorizontal: 20,
                borderColor: theme.colors.grey5,
                borderWidth: 0.6,
                overflow: 'hidden',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View style={{ flexDirection: 'row', gap: 16 }}>
                {item.icon}

                <View>
                  <Text fontSize={16} weight={600} style={{ marginBottom: 4 }}>
                    {item.title}
                  </Text>

                  <Text style={{ lineHeight: 20 }} fontSize={13} color="darkGrey">
                    {item.description}
                  </Text>
                </View>
              </View>

              <View style={{ justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                <ChevronRight size={28} color={theme.colors.secondaryText} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ModalComponent>
  );
}
