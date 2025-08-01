import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import Text from '@/components/Text';
import Cancel from '@/assets/icons/cancel.svg';
import ScreenWrapper from '@/styles/ScreenWrapper';

type Props = {
  message: string;
};

export default function PointPinError({ message }: Props) {
  const [isShow, setIsShow] = useState(true);
  if (!isShow) return null;
  return (
    <ScreenWrapper style={styles.container}>
      <View>
        <Cancel width={20} height={20} onPress={() => setIsShow(false)} />
      </View>
      <Text textAlign="left">{message}</Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingVertical: 10,
    gap: 10,
    borderLeftWidth: 5,
    borderLeftColor: 'red',
    width: 'auto',
    position: 'absolute',
    zIndex: 1,
    top: 5,
    right: 0,
    maxWidth: '90%',
  },
});
