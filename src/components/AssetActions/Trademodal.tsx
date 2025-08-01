import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '../Text';
import FeedbackModal from '../Modal/FeedbackModal';
import { ChevronRight, X } from 'lucide-react-native';
import Pattern from '@/assets/vector/arrow-pattern.svg';

export default function TradeModal({
  visible,
  onClose,
  onContinue,
}: {
  visible: boolean;
  onClose: () => void;
  onContinue: (props: { screen: string; side?: string }) => void;
}) {
  const { theme } = useTheme();

  const options = [
    {
      title: 'Buy crypto',
      description: 'Purchase cryptocurrency with your Nigerian Naira',
      action: () => onContinue({ screen: 'FiatCrypto', side: 'buy' }),
      backgroundColor: theme.colors.secondary,
    },
    {
      title: 'Sell crypto',
      description: 'Sell cryptocurrency for Nigerian Naira',
      action: () => onContinue({ screen: 'FiatCrypto', side: 'sell' }),
      backgroundColor: theme.colors.primary,
    },
    {
      title: 'Swap crypto',
      description: 'Convert your cryptocurrency from one to another',
      action: () => onContinue({ screen: 'ConvertCrypto' }),
      backgroundColor: theme.colors.mainText,
    },
  ];

  return (
    <FeedbackModal visible={visible} transparent>
      <View style={{ position: 'relative', paddingTop: 16 }}>
        <View>
          <TouchableOpacity
            style={{ top: 0, right: 0, position: 'absolute', zIndex: 10 }}
            onPress={onClose}
          >
            <X />
          </TouchableOpacity>
          <View>
            <Text fontSize={20} textAlign="center" weight={600}>
              Trade
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 36, gap: 12 }}>
          {options.map((item, index) => (
            <TouchableOpacity
              onPress={item.action}
              key={item.title}
              style={{
                borderRadius: 16,
                paddingVertical: 20,
                paddingHorizontal: 20,
                backgroundColor: item.backgroundColor,
                overflow: 'hidden',
              }}
            >
              <Text color="background" fontSize={16} weight={600} style={{ marginBottom: 16 }}>
                {item.title}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <Text color="background" style={{ maxWidth: '70%', lineHeight: 20 }} fontSize={13}>
                  {item.description}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 0 }}>
                  <Text color="background" fontSize={13}>
                    View
                  </Text>
                  <ChevronRight size={20} color={theme.colors.background} />
                </View>
              </View>
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  top: 5,
                  opacity: index === 2 ? 0.4 : 0.07,
                  zIndex: -1,
                  height: '100%',
                  transform: [{ scale: 1.1 }],
                }}
              >
                <Pattern />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </FeedbackModal>
  );
}
