// components/PointTxnItem.tsx
import React from 'react';
import { View, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import Text from '@/components/Text';
import Star from '@/assets/icons/star.svg';
import Group1254 from '@/assets/images/Group-1254-1.png';
import { useTheme } from '@/contexts/ThemeContext';
import dayjs from 'dayjs';
import { PointTransaction } from '@/models/pointsTransaction';

type Props = {
  item: PointTransaction;
};

export default function PointHistoryItem({ item }: Props) {
  const { theme } = useTheme();
  const { amount, type, createdAt, action } = item;

  const actionType = type === 'credit' ? 'earned' : 'converted';
  const cleanAction = action.replace('_', ' '); // replace underscores with spaces
  const formattedDate = dayjs(createdAt).format('D MMMM, YYYY'); //format date to 9 July, 2025

  return (
    <View style={[styles.container, { borderBottomColor: theme.colors.grey5 }]}>
      <Text fontSize={12}>{formattedDate}</Text>

      <View style={styles.txnContainer}>
        <Image
          source={Group1254 as ImageSourcePropType}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.middleContainer}>
          <Text fontSize={14} weight={600} textAlign="left">
            {amount} Points {actionType}
          </Text>
          <Text fontSize={12} textAlign="left">
            {cleanAction}
          </Text>
        </View>

        <View style={[styles.rightContainer, { borderColor: theme.colors.primary2 }]}>
          <Star width={17} height={17} />
          <Text weight={500}>{amount}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    marginBottom: 10,
    gap: 20,
  },

  txnContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  image: {
    width: 50,
    height: 50,
  },
  middleContainer: {
    flex: 1, // take available space
    gap: 5,
  },
  rightContainer: {
    flexDirection: 'row',
    flexShrink: 0, // don't shrink
    width: 'auto',
    alignSelf: 'center',
    gap: 3,
    borderWidth: 1,
    paddingHorizontal: 8,
    height: 25,
    alignItems: 'center',
    borderRadius: 10,
  },
});
