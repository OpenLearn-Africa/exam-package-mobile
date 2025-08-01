import React, { forwardRef, useCallback, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { X } from 'lucide-react-native';

interface Props {
  children: React.ReactNode;
  snapPoints?: string[];
  backgroundColor?: string;
}

const BottomSheetModalWrapper = forwardRef<BottomSheetModalMethods, Props>(
  ({ children, snapPoints }, ref) => {
    const memoizedSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    const renderBackdrop = useCallback(
      (props: any) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.7}
          pressBehavior="close"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        />
      ),
      [],
    );
    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={memoizedSnapPoints}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={{ height: 0 }}
      >
        <BottomSheetView style={styles.content}>
          <View style={styles.content}>
            <View style={styles.closeBtn}>
              <TouchableOpacity
                onPress={() =>
                  (ref as React.RefObject<BottomSheetModalMethods>)?.current?.dismiss()
                }
              >
                <X color="#212529" />
              </TouchableOpacity>
            </View>
            {children}
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

export default BottomSheetModalWrapper;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 20,
  },
  closeBtn: {
    position: 'absolute',
    top: -20,
    right: 10,
    zIndex: 10,
  },
});
