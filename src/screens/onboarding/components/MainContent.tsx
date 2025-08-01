import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { OnboardingSlides } from '../slides';

type Props = { width: number; item: OnboardingSlides[0]; smallHeight?: boolean };

export default function MainContent({ width, item, smallHeight }: Props) {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.mainContent,
        {
          width: width,
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          style={{ width: 305 }}
          source={item.image as ImageSourcePropType}
          resizeMode="contain"
        />
      </View>

      <View
        style={[
          styles.textContentContainer,
          {
            backgroundColor: theme.colors.background,
            shadowColor: theme.colors.background,
          },
        ]}
      >
        <View
          style={[
            styles.textContent,
            {
              paddingTop: smallHeight ? 20 : 40,
            },
          ]}
        >
          <View>
            <Text weight={700} textAlign="center" fontSize={27} style={{ marginBottom: 20 }}>
              {item.title}
            </Text>

            <Text fontSize={14} textAlign="center" color="secondaryText">
              {item.description}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContent: { position: 'relative', justifyContent: 'flex-end', alignItems: 'center', flex: 1 },
  imageContainer: {
    width: '100%',
    flex: 1,
    position: 'absolute',
    top: '8%',
    height: 490,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContentContainer: {
    height: '37%',
    zIndex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    shadowOffset: { width: 0, height: -30 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 20,
  },
  textContent: {
    justifyContent: 'space-between',
    flex: 1,

    width: '100%',
  },
});
