import React from 'react';
import { FlatList } from 'react-native';

import { PointTransaction } from '@/models/pointsTransaction';
import PointHistoryItem from './PointHistoryItem';

type PointTxnHistoryProps = {
  pointTransactions: PointTransaction[];
};

export default function PointHistory({ pointTransactions }: PointTxnHistoryProps) {
  if (!pointTransactions) return null;

  return (
    <FlatList
      data={pointTransactions}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <PointHistoryItem item={item} />}
    />
  );
}
