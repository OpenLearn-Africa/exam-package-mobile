import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import ArrowLong from '@/assets/icons/arrow-right-long.png';
import { useTheme } from '@/contexts/ThemeContext';

interface ProgressProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressComponent: React.FC<ProgressProps> = ({ currentStep, totalSteps }) => {
  const { theme } = useTheme();
  const renderSteps = (
    <View style={styles.stepTracker}>
      {Array(totalSteps)
        .fill('')
        .map((item, index) => {
          const active = currentStep === index + 1;
          return (
            <View key={index}>
              <View
                style={[
                  styles.stepTrackerItem,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.transparent,
                    borderColor: active ? theme.colors.primary : theme.colors.grey3,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? theme.colors.background : theme.colors.secondaryText,
                    fontSize: 20,
                  }}
                >
                  {index + 1}
                </Text>
              </View>
              {index + 1 !== totalSteps && (
                <Image source={ArrowLong as ImageSourcePropType} style={styles.stepArrow} />
              )}
            </View>
          );
        })}
    </View>
  );

  return <View style={styles.container}>{renderSteps}</View>;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  stepTracker: { flexDirection: 'row' },
  stepTrackerItem: {
    width: 40,
    height: 40,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 53,
    borderWidth: 1,
    borderStyle: 'dashed',
    position: 'relative',
  },
  stepArrow: {
    position: 'absolute',
    width: 55,
    height: 15,
    right: 0,
    top: '35%',
    resizeMode: 'contain',
    zIndex: -1,
  },
});

export default ProgressComponent;
