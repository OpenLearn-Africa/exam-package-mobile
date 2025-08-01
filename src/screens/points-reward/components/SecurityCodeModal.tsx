import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import PinScreen from '@/components/PinScreen';
import PointPinError from './PinError';
import Success from './Success';
import useConvertPoint from '@/screens/points-reward/hooks/usePointConversion';
import CustomModal from '@/components/CustomModal';
import SecurityCode from '@/components/SecurityCode';

export type SecurityCodeModalProps = {
  amount: number;
  onClose: () => void;
  onBack?: () => void;
};
export default function SecurityCodeModal({ amount, onClose }: SecurityCodeModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  // const [isConfirm, setIsConfirm] = useState(false);

  const [isCode, setIsCode] = useState(false);
  const { convert, isLoading } = useConvertPoint();

  const handlePointConversion = (txnPin: string) => {
    //LATER
    convert(
      { amount, txnPin },
      {
        onSuccess: () => {
          setShowSuccessModal(true);
        },
        onError: (error) => {
          // Axios error response
          const apiError =
            (error as any)?.response?.data ||
            (error &&
              typeof error === 'object' &&
              'response' in error &&
              (error as any).response?.data);

          // I'm trying to get a specific message from the API
          const message =
            apiError?.message ||
            apiError?.error ||
            apiError?.msg ||
            JSON.stringify(apiError) ||
            (error as Error).message ||
            'Point conversion failed. Try later';
          setError(message);
        },
      },
    );
  };

  return (
    <View style={styles.container}>
      <SecurityCode
        show={isCode}
        loading={isLoading}
        onPinComplete={(pin) => {
          handlePointConversion(pin.value);
        }}
        onContinue={() => {
          //  handlePointConversion(pin.value);
        }}
        onBack={() => {
          setIsCode(false);
        }}
      />
      {error && <PointPinError message={error as string} />}
      <PinScreen
        length={4}
        onComplete={({ value }) => {
          handlePointConversion(value);
        }}
      />
      <CustomModal
        visible={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        animationType="slide"
        style={styles.successModal}
      >
        <Success redeemAmount={amount} onClose={onClose} />
      </CustomModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  successModal: {
    position: 'absolute',
    width: '100%',
    height: '47%',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
