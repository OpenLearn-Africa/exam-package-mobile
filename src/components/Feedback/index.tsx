import React from 'react';
import CustomModal from '../CustomModal';
import { View } from 'react-native';
import Text from '../Text';
import Button from '../Button';
import { Success, Error } from '../Icons';

type Props = {
  onContinue: () => void;
  continueBtnText?: string;
  variant?: 'success' | 'error';
  isOpen: boolean;
  title: string;
  description: string;
};
export function ActionFeedback({
  onContinue,
  continueBtnText,
  variant = 'success',
  isOpen,
  title,
  description,
}: Props) {
  return (
    <CustomModal visible={!!isOpen} onClose={() => {}}>
      <View style={{ gap: 24 }}>
        {variant === 'success' ? <Success /> : <Error />}

        <View>
          <Text textAlign="center" weight={600} fontSize={20}>
            {title}
          </Text>
          <Text color="darkGrey" textAlign="center" style={{ lineHeight: 20, marginTop: 8 }}>
            {description}
          </Text>
        </View>
        <Button text={continueBtnText || 'Continue'} onPress={onContinue} />
      </View>
    </CustomModal>
  );
}
