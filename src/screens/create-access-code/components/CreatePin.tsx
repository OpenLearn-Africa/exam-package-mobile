import ModalComponent from '@/components/Modal/ModalComponent';
import PinScreen, { Pin } from '@/components/PinScreen';
import Text from '@/components/Text';
import React, { useState } from 'react';
import { View, Platform } from 'react-native';
import { Error } from '@/components/Icons';
import Button from '@/components/Button';
import ModalWrapper from '@/styles/ModalWrapper';

export default function CreatePin({
  onComplete,
  type = 'accessCode',
}: {
  onComplete: (pin: Pin) => void;
  type?: string;
}) {
  const isTnxPin = type === 'transactionPin';
  const [isError, setIsError] = useState(false);
  const isAndroid = Platform.OS === 'android';

  const [step, setStep] = useState(1);
  const [pin, setPin] = useState('');

  const handleComplete = (val: Pin) => {
    if (step === 1) {
      setPin(val.value);
      val.clear();
      setStep(2);
    } else {
      if (pin !== val.value) {
        setIsError(true);
        val.clear();
        setStep(1);
        setPin('');
        return;
      }

      setStep(1);
      onComplete(val);
    }
  };

  const title = !isTnxPin ? 'Create 6-digit Access Code' : 'Create Transaction Pin';
  const description = !isTnxPin
    ? 'Create a 6-digit access code you can use to login to your account.'
    : 'Create a 4-digit pin to complete your transactions.';
  const confirmTitle = !isTnxPin ? 'Confirm 6-digit Access Code' : 'Confirm Transaction Pin';
  const confirmDescription = !isTnxPin
    ? 'Re-enter your access code again to confirm.'
    : 'Re-enter your transaction PIN again to confirm.';

  return (
    <>
      <View style={{ flex: 1, marginTop: 42 }}>
        <View>
          <Text fontSize={20} weight={600} style={{ marginBottom: 10 }}>
            {step === 1 ? title : confirmTitle}
          </Text>
          <Text style={{ lineHeight: 20 }}>{step === 1 ? description : confirmDescription}</Text>
        </View>

        <View style={{ marginTop: isAndroid ? 24 : 64 }}>
          <PinScreen
            length={isTnxPin ? 4 : 6}
            onComplete={(pin) => {
              handleComplete(pin);
            }}
          />
        </View>
      </View>
      {isError && (
        <ModalComponent transparent visible>
          <ModalWrapper>
            <Error />
            <Text textAlign="center" fontSize={16} style={{ marginVertical: 24 }}>
              Access code provided do not match!
            </Text>
            <Button text="Try again" onPress={() => setIsError(false)} />
          </ModalWrapper>
        </ModalComponent>
      )}
    </>
  );
}
