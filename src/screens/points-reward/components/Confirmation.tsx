import { View, StyleSheet } from 'react-native';

import Text from '@/components/Text';
import Button from '@/components/Button';
import React from 'react';

interface ConfirmConvertModalProps {
  redeemAmount: number;
  onConvert: () => void;
  onCancel: () => void;
}

const PointConversionConfirmation: React.FC<ConfirmConvertModalProps> = ({
  redeemAmount,
  onConvert,
  onCancel,
}) => {
  return (
    <View style={styles.wrapper}>
      <Text fontSize={16} weight={600} textAlign="center" style={styles.mainText}>
        You are about to convert{' '}
        <Text color="primary" fontSize={16} weight={600}>
          {redeemAmount}
        </Text>{' '}
        points
      </Text>
      <View style={styles.btnContainer}>
        <Button text="Convert" variant="primary" onPress={onConvert} />
        <Button text="Cancel" variant="secondary" onPress={onCancel} />
      </View>
    </View>
  );
};

export default PointConversionConfirmation;

const styles = StyleSheet.create({
  wrapper: {
    height: '100%',
    justifyContent: 'space-between',
    gap: 25,
  },
  mainText: {
    alignSelf: 'center',
    width: '80%',
  },

  btnContainer: {
    gap: 20,
  },
});
