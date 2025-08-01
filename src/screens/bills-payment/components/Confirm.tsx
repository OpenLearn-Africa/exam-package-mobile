import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Button from '@/components/Button';
import { formatMoney } from '@/utils/number';
import ModalComponent from '@/components/Modal/ModalComponent';
import { X } from 'lucide-react-native';

export default function Confirm({
  visible,
  details = {},
  amount,
  onContinue,
  onClose,
}: {
  visible: boolean;
  details: any;
  amount: number;
  onContinue: () => void;
  onClose: () => void;
}) {
  const { theme } = useTheme();

  return (
    <ModalComponent visible={visible} animationType="slide" transparent>
      <View
        style={[
          styles.summaryContainer,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <View>
          <Text textAlign="center" weight={600} style={{}}>
            Confirm Payment
          </Text>
          <TouchableOpacity style={{ position: 'absolute', right: 10, top: -4 }} onPress={onClose}>
            <X color={theme.colors.mainText} />
          </TouchableOpacity>
        </View>

        <View style={{ gap: 30, marginTop: 32 }}>
          <Text weight={600} fontSize={24} textAlign="center">
            NGN {formatMoney(+amount)}
          </Text>

          <View
            style={[
              styles.summaryContent,
              {
                backgroundColor: theme.colors.grey1,
              },
            ]}
          >
            {Object.keys(details).map((item) => (
              <View key={item} style={styles.summaryItem}>
                <Text fontSize={13}>{item}</Text>
                <Text
                  numberOfLines={1}
                  style={{ textTransform: 'capitalize', maxWidth: '60%' }}
                  fontSize={13}
                >
                  {details[item]}{' '}
                </Text>
              </View>
            ))}
          </View>

          <Button text="Confirm" onPress={onContinue} />
        </View>
      </View>
    </ModalComponent>
  );
}

const styles = StyleSheet.create({
  summaryContainer: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    borderRadius: 32,
    position: 'relative',
  },
  summaryContent: {
    gap: 16,
    padding: 20,
    borderRadius: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
