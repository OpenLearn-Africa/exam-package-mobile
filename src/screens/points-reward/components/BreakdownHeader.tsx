import React from 'react';
import { View, StyleSheet } from 'react-native';
import Cancel from '@/assets/icons/cancel.svg';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';

type Props = {
  onClose: () => void;
  conversationRate: number | string;
};

export default function BreakdownHeader({ onClose }: Props) {
  const { theme } = useTheme();

  return (
    <>
      <Cancel width={20} height={20} onPress={onClose} style={styles.cancelIcon} />
      <View style={styles.summaryContainer}>
        <Text weight={700} fontSize={18} textAlign="center">
          Point Incentive Breakdown
        </Text>
        <View style={styles.subTextContainer}>
          <Text fontSize={14} textAlign="center">
            Get rewarded for performing tasks on MyEC app
          </Text>
        </View>
      </View>

      <View style={styles.valueContainer}>
        <Text textAlign="center" fontSize={16} weight={500}>
          1 point ={' '}
        </Text>
        <Text
          fontSize={16}
          weight={500}
          color="background"
          style={[styles.pointValue, { backgroundColor: theme.colors.primary }]}
        >
          ₦ {10}
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  cancelIcon: {
    alignSelf: 'flex-end',
  },
  summaryContainer: {
    width: '85%',
    gap: 12,
    alignSelf: 'center',
  },

  subTextContainer: {
    paddingHorizontal: 12,
  },

  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginVertical: 15,
  },
  pointValue: {
    paddingVertical: 2,
    paddingHorizontal: 10,
  },
});
