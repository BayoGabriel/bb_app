import { Info_Indicator } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { notification_bottom_styles } from '@/styles/components_styles/modal_styles/notification_bottom_styles';
import { notification_modal_interface } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { forwardRef, memo, useCallback } from 'react';
import { Keyboard, View } from 'react-native';
import App_Modal_Button from '../ui/buttons/Modal_Button';
import Icon_Text_Block from '../widget/Icon_Text_Block';

const Notification_Bottom_Modal = forwardRef<
  BottomSheet,
  notification_modal_interface
>(
  (
    {
      message,
      title,
      Image = Info_Indicator,
      buttonTitle = 'Try Again',
      onPress,
      loading,
      adjustHieght,
      setCode,
      clearCode = false,
      onDismiss,
    },
    ref
  ) => {
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={[adjustHieght ? adjustHieght : '35%']}
        keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          borderRadius: 30,
        }}
        onClose={onDismiss}
        enableOverDrag={false}
        android_keyboardInputMode={'adjustPan'}
        containerStyle={{ margin: 10, borderRadius: 30 }}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
              onPress={() => {
                if (clearCode) {
                  setCode();
                }

                Keyboard.dismiss();
              }}
            />
          ),
          []
        )}
      >
        <BottomSheetView style={notification_bottom_styles.ComponentStyle}>
          <Icon_Text_Block
            Image={Image}
            title={title || 'Invalid Input Code'}
            message={
              message ||
              'Oops! Looks like the OTP code is invalid. Please double-check and try again.'
            }
            containerStyle={notification_bottom_styles.firstRow}
            iconStyle={notification_bottom_styles.iconStyle}
            titleStyle={notification_bottom_styles.reviewStyle}
            messageStyle={notification_bottom_styles.desciptionStyle}
          />

          <View style={{ width: '100%' }}>
            <App_Modal_Button
              indicator={true}
              title={buttonTitle}
              loading={loading}
              onPress={onPress}
              width={'100%'}
              backgroundColor={COLORS.lightPreviewBg}
              titleColor={COLORS.Primary}
            />
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default memo(Notification_Bottom_Modal);
