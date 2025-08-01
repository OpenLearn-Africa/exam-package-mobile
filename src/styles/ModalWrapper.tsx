import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleProp, View, ViewProps, ViewStyle } from 'react-native';

interface ModalWrapperProps extends ViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function ModalWrapper({ style, children, ...rest }: ModalWrapperProps) {
  const { theme } = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.background,
          paddingHorizontal: 20,
          paddingVertical: 40,
          borderRadius: 30,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
