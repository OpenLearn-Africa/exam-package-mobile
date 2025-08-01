import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';

import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';

import BreakdownHeader from './BreakdownHeader';
import PointListItem from './PointListItem';
import usePointsBreakdown from '../hooks/usePointBreakdown';

type PointBreakdownProps = {
  onClose: () => void;
};

export default function PointBreakdown({ onClose }: PointBreakdownProps) {
  const { theme } = useTheme();
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const { pointBreakdown: data } = usePointsBreakdown();

  const breakdownArray = Object.entries(data?.breakdown ?? {}).map(([key, value]) => ({
    reward_for: key,
    reward_amount: value,
  }));

  return (
    <View style={styles.wrapper}>
      <BreakdownHeader onClose={onClose} conversationRate={data?.conversation_rate || 0} />

      <View style={styles.lowerContainer}>
        <View style={styles.listWrapper}>
          <FlatList
            style={[styles.listContainer, { borderColor: theme.colors.primary }]}
            data={breakdownArray}
            keyExtractor={(item) => item.reward_for}
            renderItem={({ item }) => (
              <PointListItem
                rewardFor={item.reward_for}
                rewardAmount={item.reward_amount}
                expanded={expandedKey === item.reward_for}
                onToggle={() =>
                  setExpandedKey((prev) => (prev === item.reward_for ? null : item.reward_for))
                }
                pointValue={data?.point_value || 0}
              />
            )}
          />
        </View>
        <View style={styles.bottomText}>
          <Text textAlign="center" fontSize={12} weight={500}>
            Minimum of{' '}
            <Text style={{ color: theme.colors.primary }}>
              {data?.minimum_conversion || 0} Points
            </Text>{' '}
            to make a withdrawal
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingBottom: 10,
  },
  lowerContainer: {
    justifyContent: 'space-between',
    gap: 10,
  },
  listWrapper: {
    maxHeight: 270, // fixed height for list scroll area
    padding: 10,
  },
  listContainer: {
    borderWidth: 0.2,
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 17,
  },
  bottomText: {
    // borderWidth: 2,
    width: '86%',
    margin: 'auto',
  },
});
