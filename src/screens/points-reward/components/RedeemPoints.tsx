import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import Text from '@/components/Text';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import Cancel from '@/assets/icons/cancel.svg';

type RedeemPointProps = {
  pointBalance: number;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  // withdrawAmount: number; //TO BE HANDLED LATER
};

const MIN_REDEEMABLE_POINTS = 1000;
export default function RedeemPoint({ pointBalance, onClose, onConfirm }: RedeemPointProps) {
  const [redeemAmount, setRedeemAmount] = useState('');
  const [error, setError] = useState('');

  const handleRedeem = () => {
    const numericPoints = parseInt(redeemAmount.replace(/,/g, ''), 10);

    if (isNaN(numericPoints) || numericPoints < MIN_REDEEMABLE_POINTS) {
      setError(`Minimum redeemable points is ${MIN_REDEEMABLE_POINTS}`);
      return;
    }
    if (numericPoints > pointBalance) {
      setError('Insufficient balance');
      return;
    }
    setError('');

    onConfirm(numericPoints); //call the confirmation modal
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.upperContainer}>
        <Text weight={600} fontSize={16}>
          {' '}
          Redeem points
        </Text>
        <Cancel width={20} height={20} onPress={onClose} style={{ padding: 5 }} />
      </View>
      <TextInput
        label="Type in amount"
        placeholder="Amount"
        value={redeemAmount}
        onChangeText={(amount) => {
          setRedeemAmount(amount);
          if (error) setError('');
        }}
        isNumeric
        error={error ? { message: error } : undefined}
        // style
      />

      <Button
        onPress={() => {
          handleRedeem();
        }}
        text="Covert"
        disabled={error ? true : false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'space-between',
    gap: 25,
    paddingBottom: 10,
  },
  upperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
