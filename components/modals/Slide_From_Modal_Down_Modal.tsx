import { COLORS } from '@/constants/Colors';
import { slide_from_down_modal_type } from '@/types/components_types/modal_type';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { Keyboard, StyleSheet } from 'react-native';

const Slide_From_Modal_Down_Modal = forwardRef<
  BottomSheetModal,
  slide_from_down_modal_type
>(
  (
    {
      children,
      containerStyle,
      onDismiss,
      size,
      indicator_slide,
      backgroundStyle = {
        backgroundColor: COLORS.white,
      },
      modalStyle = {},
      enableOverDrag = true,
      enableDynamicSizing = true,
      enablePanDownToClose = false,
    },
    ref,
  ) => {
    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={size}
        // keyboardBlurBehavior={'restore'}
        backgroundStyle={backgroundStyle}
        onDismiss={onDismiss}
        enableOverDrag={enableOverDrag}
        enablePanDownToClose={enablePanDownToClose}
        enableHandlePanningGesture={false}
        enableDynamicSizing={enableDynamicSizing}
        keyboardBlurBehavior={'restore'}
        android_keyboardInputMode={'adjustPan'}
        containerStyle={modalStyle}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
              pressBehavior={indicator_slide}
              onPress={() => Keyboard.dismiss()}
            />
          ),
          [],
        )}
        // style={{ backgroundColor: 'transparent' }}
      >
        <BottomSheetView style={[styles.container, containerStyle]}>
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

export default Slide_From_Modal_Down_Modal;

const styles = StyleSheet.create({
  modalContainer: {
    justifyContent: 'flex-end',
    margin: 0,
  },

  container: {
    height: '100%',
    backgroundColor: COLORS.white,
  },
});
