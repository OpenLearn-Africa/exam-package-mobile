import React, { ReactNode } from 'react';
import { Modal, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export default function FeedbackModal({
  visible,
  children,
  ...props
}: {
  visible: boolean;
  children: ReactNode;
  transparent?: boolean;
  animationType?: 'slide' | 'fade' | 'none';
}) {
  const { theme } = useTheme();

  return (
    <Modal visible={visible} animationType="slide" {...props}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' }}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            position: 'absolute',
            bottom: 30,
            left: 10,
            right: 10,
            borderRadius: 32,
            paddingHorizontal: 20,
            paddingVertical: 20,
          }}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
}
