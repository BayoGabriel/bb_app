import { COLORS } from '@/constants/Colors';
import { app_successful_modal_styles } from '@/styles/components_styles/modal_styles/app_successful_modal_styles';
import { app_successful_full_modal_type } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import Successful_Screen from '../widget/SuccessfulScreen';

const App_Successful_Full_Modal = forwardRef<
  BottomSheet,
  app_successful_full_modal_type
>(
  (
    {
      title,
      text,
      subButtonText,
      buttonText,
      subButtonPress,
      buttonPress,
      buttonStyle,
      subButtonStyle,
      titleStyle,
      textStyle,
      showSubButton,
      titleColorButton,
      tittleColorSubButton,
      isSuccessful = true,
    },
    ref
  ) => {
    const { width, height } = useWindowDimensions();

    const checker = { width: width, height: height };

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={['100%']}
        // keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          // borderRadius: 30,
        }}
        enableOverDrag={false}
        enableDynamicSizing={false}
        // containerStyle={{ borderRadius: 30 }}
        animateOnMount={true}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
              pressBehavior={'none'}
            />
          ),
          []
        )}
        // style={{ backgroundColor: 'transparent' }}
      >
        <BottomSheetView
          style={[app_successful_modal_styles.componentStyle, checker]}
        >
          <Successful_Screen
            title={title}
            text={text}
            subButtonText={subButtonText}
            buttonText={buttonText}
            subButtonPress={subButtonPress}
            buttonPress={buttonPress}
            showSubButton={showSubButton}
            titleStyle={[app_successful_modal_styles.titleStyle, titleStyle]}
            subButtonStyle={COLORS.buttonFaintBGColor || subButtonStyle}
            textStyle={[app_successful_modal_styles.textStyle, textStyle]}
            buttonStyle={COLORS.primaryBlack || buttonStyle}
            titleColorButton={titleColorButton}
            tittleColorSubButton={COLORS.primaryBlack || tittleColorSubButton}
            successful={isSuccessful}
          />
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default App_Successful_Full_Modal;
