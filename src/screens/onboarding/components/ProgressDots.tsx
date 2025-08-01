import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

type ProgressDotsProps = { total: number; currentIndex: number };

export default function ProgressDots({ total, currentIndex }: ProgressDotsProps) {
  const { theme } = useTheme();

  return (
    <View style={stylesDots.dotWrapper}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === currentIndex;
        return (
          <View
            key={index}
            style={[
              stylesDots.dot,
              isActive && stylesDots.activeDot,
              {
                backgroundColor: isActive ? theme.colors.primary : theme.colors.grey2,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const stylesDots = StyleSheet.create({
  dotWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  dot: {
    width: 12,
    height: 5,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 30,
  },
});
