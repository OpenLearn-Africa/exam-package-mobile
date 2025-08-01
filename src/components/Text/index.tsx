import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleSheet, Text as NativeText, TextProps, StyleProp, TextStyle } from 'react-native';

type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800;

interface Props extends TextProps {
  weight?: FontWeight;
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
  color?: string;
  textAlign?: 'left' | 'right' | 'center';
  fontSize?: number;
}

export default function Text({
  weight = 400,
  style,
  textAlign,
  children,
  fontSize,
  color,
  ...rest
}: Props) {
  const { theme } = useTheme();
  const mapWeightToStyleName: Record<FontWeight, keyof typeof styles> = {
    100: 'soraExtraLight',
    200: 'soraLight',
    300: 'soraThin',
    400: 'soraRegular',
    500: 'soraMedium',
    600: 'soraSemiBold',
    700: 'soraBold',
    800: 'soraExtraBold',
  };

  const weightStyle = styles[mapWeightToStyleName[weight]];

  return (
    <NativeText
      style={[
        weightStyle,
        color
          ? { color: theme.colors[color as keyof typeof theme.colors] || theme.colors.mainText }
          : {},
        textAlign ? { textAlign } : {},
        fontSize ? { fontSize } : {},

        style,
      ]}
      {...rest}>
      {children}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  soraExtraLight: {
    fontFamily: 'Sora-ExtraLight',
  },
  soraLight: {
    fontFamily: 'Sora-Light',
  },
  soraThin: {
    fontFamily: 'Sora-Thin',
  },
  soraRegular: {
    fontFamily: 'Sora-Regular',
  },
  soraMedium: {
    fontFamily: 'Sora-Medium',
  },
  soraSemiBold: {
    fontFamily: 'Sora-SemiBold',
  },
  soraBold: {
    fontFamily: 'Sora-Bold',
  },
  soraExtraBold: {
    fontFamily: 'Sora-ExtraBold',
  },
});
