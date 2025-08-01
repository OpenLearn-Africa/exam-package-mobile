import React, { useCallback, useState } from 'react';
import { StyleSheet, StatusBar } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFocusEffect } from '@react-navigation/native';

import Text from '@/components/Text';
import PointTxnHistory from './components/PointHistory';
import PointsHeaderSection from './components/PointsHeaderSection';
import PointsModalFlow from './components/PointsModalFlow';
import ScreenWrapper from '@/styles/ScreenWrapper';
import useGetUserPointBalance from './hooks/usePointBalance';
import useListPointTransactions from '@/hooks/useListPointTransactions';

export default function PointsReward() {
  const { theme } = useTheme();
  const { pointBalance, refetch: refetchPointBalance } = useGetUserPointBalance();
  const { pointTransactions, refetch: refetchPointTransactions } = useListPointTransactions();
  const [modalStep, setModalStep] = useState<'redeem' | 'confirm' | 'learn' | 'pin' | null>(null);

  // refresh screen when focus
  useFocusEffect(
    useCallback(() => {
      refetchPointBalance();
      refetchPointTransactions();
    }, []),
  );
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.95)" />
      <PointsHeaderSection
        pointBalance={pointBalance}
        onRedeem={() => setModalStep('redeem')}
        onLearnMore={() => setModalStep('learn')}
      />

      <ScreenWrapper
        style={[styles.historyContainer, { backgroundColor: theme.colors.background }]}
      >
        <Text fontSize={14} weight={700}>
          Activities
        </Text>
        <PointTxnHistory pointTransactions={pointTransactions ?? []} />
      </ScreenWrapper>

      <PointsModalFlow
        modalStep={modalStep}
        setModalStep={setModalStep}
        pointBalance={pointBalance}
      />
    </>
  );
}

const styles = StyleSheet.create({
  historyContainer: {
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    gap: 15,
    paddingVertical: 20,
    marginTop: -20,
    height: '65%',
  },
});
