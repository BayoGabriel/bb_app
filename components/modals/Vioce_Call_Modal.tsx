import { Features_Message } from '@/assets/svgs/Feature_Message';
import { COLORS } from '@/constants/Colors';
import { voice_call_modal_styles } from '@/styles/components_styles/modal_styles/voice_call_modal_styles';
import { vioce_call_modal_type } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { Keyboard, View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import { Verification_Fallback_Message } from '../widget/Verification_Fallback_Message';

const Vioce_Call_Modal = forwardRef<BottomSheet, vioce_call_modal_type>(
  ({ handlePress, handlePressWhatsApp }, ref) => {
    return (
      <>
        <BottomSheet
          ref={ref}
          index={-1}
          snapPoints={['47%']}
          // keyboardBlurBehavior={'restore'}
          backgroundStyle={{
            backgroundColor: COLORS.white,
            borderRadius: 30,
          }}
          android_keyboardInputMode={'adjustResize'}
          containerStyle={{ margin: 10, borderRadius: 30 }}
          backdropComponent={useCallback(
            (props: any) => (
              <BottomSheetBackdrop
                appearsOnIndex={0}
                disappearsOnIndex={-1}
                {...props}
                onPress={() => Keyboard.dismiss()}
              />
            ),
            []
          )}
        >
          <BottomSheetView style={voice_call_modal_styles.control_center}>
            <Verification_Fallback_Message
              ImageComponent={<Features_Message />}
              titleText="Didn’t get the SMS?"
              descriptionText="Try voice verification or use WhatsApp to get the code."
              noteText="Make sure your phone isn’t on silent mode."
            />

            <View style={[voice_call_modal_styles.contentContainerWrapper]}>
              <View style={voice_call_modal_styles.control_button_wrapper}>
                <App_Button
                  title="Call me"
                  style={[voice_call_modal_styles.buttonContent]}
                  width={'45%'}
                  onPress={handlePress}
                />

                <App_Button
                  title="WhatsApp"
                  style={voice_call_modal_styles.buttonContent}
                  width={'50%'}
                  onPress={handlePressWhatsApp}
                />
              </View>
              <View
                style={voice_call_modal_styles.contentContainerWrapperBottom}
              ></View>
            </View>
          </BottomSheetView>
        </BottomSheet>
      </>
    );
  }
);

export default Vioce_Call_Modal;
