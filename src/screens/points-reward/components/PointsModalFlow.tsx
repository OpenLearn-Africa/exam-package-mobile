import React, { useState } from 'react';
import { StyleSheet } from 'react-native';

import RedeemPoint from './RedeemPoints';
import PointBreakdown from './PointBreakdown';
import PointConversionConfirmation from './Confirmation';
import CustomModal from '@/components/CustomModal';
import SecurityCodeModal from './SecurityCodeModal';

type ModalStep = 'redeem' | 'confirm' | 'learn' | 'pin' | null;

type Props = {
  modalStep: ModalStep;
  setModalStep: (step: ModalStep) => void;
  pointBalance: number;
};

export default function PointsModalFlow({ modalStep, setModalStep, pointBalance }: Props) {
  const [redeemAmount, setRedeemAmount] = useState(0);

  return (
    <CustomModal
      animationType="slide"
      visible={modalStep !== null}
      onClose={() => setModalStep(null)}
      style={[
        styles.modalContainer,
        modalStep === 'learn' && styles.learnModal,
        modalStep === 'pin' && styles.pinModal,
      ]}
    >
      {modalStep === 'redeem' && (
        <RedeemPoint
          onClose={() => setModalStep(null)}
          onConfirm={(amount) => {
            setRedeemAmount(amount);
            setModalStep('confirm');
          }}
          pointBalance={pointBalance}
        />
      )}

      {modalStep === 'learn' && <PointBreakdown onClose={() => setModalStep(null)} />}

      {modalStep === 'confirm' && (
        <PointConversionConfirmation
          onCancel={() => setModalStep(null)}
          onConvert={() => {
            setModalStep('pin'); //This should be the step to enter the pin instead of the nav below
          }}
          redeemAmount={redeemAmount}
        />
      )}
      {modalStep === 'pin' && (
        <SecurityCodeModal
          amount={redeemAmount}
          onClose={() => setModalStep(null)}
          onBack={() => setModalStep('confirm')}
        />
      )}
    </CustomModal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
  },
  learnModal: {
    height: 'auto',
    paddingVertical: 20,
  },
  pinModal: {
    height: '100%',
    paddingTop: 60,
  },
});
