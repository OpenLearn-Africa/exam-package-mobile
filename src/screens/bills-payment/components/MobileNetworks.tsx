import { useTheme } from '@/contexts/ThemeContext';
import { Smartphone } from 'lucide-react-native';
import Text from '@/components/Text';
import { View, Image, TouchableOpacity } from 'react-native';
import ModalComponent from '@/components/Modal/ModalComponent';
import { Check } from 'lucide-react-native';

type Props = {
  visible: boolean;
  options: Array<{
    label: string;
    value: string;
    logo?: string;
  }>;
  onChange: (value: string) => void;
  value: string;
};
export default function MobileNetworks({ visible, options, onChange, value }: Props) {
  const { theme } = useTheme();

  return (
    <ModalComponent visible={visible} transparent>
      <View
        style={{
          backgroundColor: theme.colors.background,
          borderRadius: 32,
          paddingHorizontal: 20,
          paddingVertical: 40,
        }}
      >
        <Text textAlign="center" weight={600} fontSize={20}>
          Select network
        </Text>

        <View style={{ marginTop: 32, gap: 20 }}>
          {options?.map((item) => (
            <TouchableOpacity
              key={item.value}
              onPress={() => {
                onChange(item.value);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottomColor: theme.colors.grey5,
                borderBottomWidth: 0.5,
                paddingBottom: 20,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 15,
                }}
              >
                {item.logo ? (
                  <Image
                    source={{ uri: item.logo }}
                    style={{ width: 40, height: 40, borderRadius: 40 }}
                  />
                ) : (
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 40,
                      backgroundColor: theme.colors.grey1,
                    }}
                  >
                    <Smartphone width={22} height={22} color={theme.colors.mainText} />,
                  </View>
                )}

                <Text>{item.label}</Text>
              </View>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor:
                    value === item.value ? theme.colors.primary : theme.colors.transparent,
                  borderWidth: 0.5,
                  borderColor: value === item.value ? theme.colors.primary : theme.colors.grey5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {value === item.value && <Check size={16} color={theme.colors.background} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ModalComponent>
  );
}
