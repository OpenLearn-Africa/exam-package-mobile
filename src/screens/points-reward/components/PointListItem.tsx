import React from 'react';
import { View, StyleSheet } from 'react-native';
import Text from '@/components/Text';
import Star from '@/assets/icons/star.svg';
import { useTheme } from '@/contexts/ThemeContext';

type Props = {
  rewardFor: string;
  rewardAmount: number;
  expanded: boolean;
  onToggle: () => void;
  pointValue: number;
};

export default function PointListItem({
  rewardFor,
  rewardAmount,
  expanded,
  onToggle,
  pointValue,
}: Props) {
  const { theme } = useTheme();
  const action = rewardFor.replace('_', ' ');

  return (
    // <></>
    <View>
      <View style={styles.listChild}>
        <Text fontSize={12} weight={500}>
          {rewardAmount} Point for every{' '}
          <Text fontSize={12} weight={500} style={styles.underlineText} onPress={onToggle}>
            {action}
          </Text>
        </Text>
        <View style={[styles.starContainer, { borderColor: theme.colors.primary }]}>
          <Star width={20} height={20} />
          <Text fontSize={12} weight={500}>
            {rewardAmount}
          </Text>
        </View>
      </View>
      {expanded && (
        <Text
          fontSize={10}
          weight={400}
          style={[
            styles.expandedContainer,
            { borderColor: theme.colors.grey5, backgroundColor: theme.colors.grey4 },
          ]}
        >
          Earn {rewardAmount * pointValue} naira for every {action}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  listChild: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  expandedContainer: {
    borderWidth: 0.1,
    borderColor: 'red',
    borderRadius: 10,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 20,
  },
  underlineText: {
    textDecorationLine: 'underline',
  },
  starContainer: {
    flexDirection: 'row',
    width: 50,
    borderWidth: 0.5,
    borderRadius: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 5,
  },
});
