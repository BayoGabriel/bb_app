import { Info_Account } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { notification_modal_type } from '@/types/components_types/shared_types';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { forwardRef, memo, useCallback } from 'react';
import { Keyboard, Platform, StyleSheet, View } from 'react-native';
import App_Text from '../ui/Text';
import App_Modal_Button from '../ui/buttons/Modal_Button';

/*
  NotificationModal component displays a modal with customizable message, title, image, and button.
  - setVisibility: Function to toggle visibility of the modal
  - visible: Visibility state of the modal
  - message: Optional message to display in the modal
  - title: Optional title to display in the modal
  - height: Optional height of the modal
  - image: Optional image to display in the modal
  - buttonTitle: Optional title for the button
  - onPress: Function to be called when the button is pressed
  - loading: Loading state of the button
*/

const Verify_Now_Modal = forwardRef<BottomSheetModal, notification_modal_type>(
  (
    {
      message,
      title,
      //   image = IMAGES.modalErrorIcon,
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
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={[adjustHieght ? adjustHieght : '35%']}
        keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          borderRadius: 30,
        }}
        onDismiss={onDismiss}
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
        <BottomSheetView style={styles.ComponentStyle}>
          <View>
            <Info_Account />
          </View>

          <View style={styles.firstRow}>
            {title ? (
              <App_Text
                title={title || 'Invalid Input Code'}
                style={{
                  ...styles.reviewStyle,
                  fontSize: message
                    ? Platform.OS === 'android'
                      ? SIZES.large
                      : SIZES.xmedium
                    : Platform.OS === 'android'
                    ? SIZES.medium
                    : SIZES.miniSmall,
                }}
              />
            ) : null}

            {message ? (
              <App_Text
                title={
                  message ||
                  'Oops! Looks like the OTP code is invalid. Please double-check and try again.'
                }
                style={styles.desciptionStyle}
              />
            ) : null}
          </View>

          <View style={{ width: '100%', position: 'absolute', bottom: '10%' }}>
            <App_Modal_Button
              indicator={true}
              title={buttonTitle}
              loading={loading}
              onPress={onPress}
              width={'100%'}
              backgroundColor={COLORS.lightPreviewBg}
              titleColor={COLORS.RareBlue}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

export default memo(Verify_Now_Modal);

// Styles
const styles = StyleSheet.create({
  ComponentStyle: {
    paddingHorizontal: 20,
    borderRadius: 34,
    height: '100%',
    alignItems: 'center',
    // justifyContent: 'space-between',
    position: 'relative',
  },

  firstRow: {
    // marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  reviewStyle: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: SIZES.large,
    color: COLORS.midnightBlue,
  },

  desciptionStyle: {
    fontSize: SIZES.miniSmall,
    textAlign: 'center',
    color: COLORS.steelBlue,
    fontWeight: '400',
    marginVertical: 10,
  },

  iconStyle: {
    width: SIZES.xxxlLarge,
    height: SIZES.xxxlLarge,
    resizeMode: 'cover',
  },
});
