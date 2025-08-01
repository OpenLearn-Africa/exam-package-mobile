import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { View, ViewProps, StyleProp, ViewStyle } from 'react-native';

interface ScreenWrapperProps extends ViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function ScreenWrapper({ children, style = {}, ...rest }: ScreenWrapperProps) {
  const { theme } = useTheme();
  return (
    <View
      style={[{ paddingHorizontal: 20, backgroundColor: theme.colors.background }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}
