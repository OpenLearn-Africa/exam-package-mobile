import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity, View } from 'react-native';

import Text from '@/components/Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import Completed from '@/assets/icons/completed.png';
import { useTheme } from '@/contexts/ThemeContext';
import { navigationRef } from '@/routes/RootNavigation';
import { CommonActions } from '@react-navigation/native';

type SuccessProps = {
  onClose: () => void;
  redeemAmount?: number;
};

export default function Success({ redeemAmount = 0, onClose }: SuccessProps) {
  const { theme } = useTheme();

  return (
    <ScreenWrapper style={styles.wrapper}>
      <View style={styles.upperContainer}>
        <Image source={Completed as ImageSourcePropType} width={120} height={120} />

        <Text fontSize={20} weight={700} textAlign="center">
          {redeemAmount} Points Successfully Converted{' '}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => {
          navigationRef.dispatch(
            CommonActions.reset({
              //ensure the navigation is reset to the HomeTab
              index: 0,
              routes: [{ name: 'HomeTab' }],
            }),
          );
          onClose();
        }}
      >
        <Text
          fontSize={14}
          weight={500}
          style={[styles.lowerContainer, { color: theme.colors.primary }]}
        >
          Check Balance{' '}
        </Text>
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 20, //just fallback
    alignItems: 'center',
  },
  upperContainer: {
    alignItems: 'center',
  },
  gif: { width: 120, height: 120, borderWidth: 2 },
  lowerContainer: {
    textDecorationLine: 'underline',
  },
});
