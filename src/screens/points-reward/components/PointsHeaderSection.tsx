import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
  ImageBackground,
} from 'react-native';
import Text from '@/components/Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import Pattern from '@/assets/vector/dash-pattern.png';
import Arrow from '@/assets/icons/arrow-right.svg';
import { useTheme } from '@/contexts/ThemeContext';

type Props = {
  pointBalance: number;
  onRedeem: () => void;
  onLearnMore: () => void;
};

export default function PointsHeaderSection({ pointBalance, onRedeem, onLearnMore }: Props) {
  const { theme } = useTheme();

  return (
    <ImageBackground
      source={Pattern as ImageSourcePropType}
      style={styles.mainContainer}
      resizeMode="cover"
    >
      <ScreenWrapper style={styles.screenWrapper}>
        <View style={styles.balanceContainer}>
          <Text color="background" fontSize={12}>
            Point Balance
          </Text>
          <Text fontSize={32} weight={700} color="background">
            {pointBalance}
          </Text>
        </View>

        <View style={styles.pointActions}>
          <TouchableOpacity
            onPress={onRedeem}
            style={[styles.redeem, { backgroundColor: theme.colors.background }]}
          >
            <Text textAlign="center" fontSize={14} weight={700}>
              Redeem Points
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onLearnMore} style={styles.learnText}>
            <Text color="background" fontSize={14}>
              Learn more
            </Text>
            <Arrow width={25} height={25} />
          </TouchableOpacity>
        </View>
      </ScreenWrapper>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    paddingVertical: 20,
  },
  screenWrapper: {
    backgroundColor: 'transparent',
    flex: 1,
    justifyContent: 'space-evenly',
  },
  balanceContainer: {
    width: 'auto',
    marginHorizontal: 'auto',
    borderColor: 'red',
  },
  pointActions: {
    gap: 5, //fallback
    flexDirection: 'row',
    paddingHorizontal: 5,
    justifyContent: 'space-between',
    top: -5, // to align with the balance text
  },
  redeem: {
    width: '50%',
    paddingVertical: 15,
    borderRadius: 40,
    justifyContent: 'center',
  },
  learnText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '45%',
    gap: 10,
  },
});
