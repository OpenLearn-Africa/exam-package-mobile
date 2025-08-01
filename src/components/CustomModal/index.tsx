import React, { ReactNode } from 'react';
import { Modal, View, StyleSheet, ViewStyle, StyleProp } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  animationType?: 'fade' | 'slide' | 'none';
};

export default function CustomModal({ visible, onClose, children, style, animationType }: Props) {
  return (
    <Modal
      transparent
      animationType={animationType || 'fade'}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalContent, style]}>{children}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 32,
    borderRadius: 12,
    elevation: 5,
  },
});
