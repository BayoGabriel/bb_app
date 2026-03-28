import { COLORS } from '@/constants/Colors';
import { loader_modal_styles } from '@/styles/components_styles/modal_styles/loader_modal_styles';
import { loader_components_interface } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { Keyboard, View } from 'react-native';
import { Chase } from 'react-native-animated-spinkit';
import App_Text from '../ui/Text';

const Loader_Components = forwardRef<BottomSheet, loader_components_interface>(
  ({ text, onDismiss, handleLoaderChange }, ref) => {
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={['18%']}
        keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          borderRadius: 30,
        }}
        enableOverDrag={true}
        enablePanDownToClose={false}
        enableHandlePanningGesture={false}
        onClose={onDismiss}
        onChange={handleLoaderChange}
        android_keyboardInputMode={'adjustPan'}
        containerStyle={{ margin: 10, borderRadius: 30 }}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
              pressBehavior={'none'}
              onPress={() => {
                Keyboard.dismiss();
              }}
            />
          ),
          []
        )}
        // style={{ backgroundColor: 'transparent' }}
      >
        <>
          <BottomSheetView style={loader_modal_styles.ComponentStyleWrapper}>
            <View style={loader_modal_styles.loaderContainer}>
              <Chase size={48} color={COLORS.RareBlue}></Chase>

              <View style={loader_modal_styles.loaderLowerContainer}>
                <App_Text
                  title={text}
                  style={loader_modal_styles.loaderTextStyles}
                />
              </View>
            </View>
          </BottomSheetView>
        </>
      </BottomSheet>
    );
  }
);

export default Loader_Components;
