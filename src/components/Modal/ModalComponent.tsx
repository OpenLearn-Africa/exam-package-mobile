import React, { ReactNode } from 'react';
import { Modal, View } from 'react-native';

export default function ModalComponent({
  visible,
  children,
  ...props
}: {
  visible: boolean;
  children: ReactNode;
  transparent?: boolean;
  animationType?: 'slide' | 'fade' | 'none';
}) {
  return (
    <Modal visible={visible} animationType="slide" {...props}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'flex-end' }}>
        {children}
      </View>
    </Modal>
  );
}
