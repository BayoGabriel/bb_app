import auth_create_new_pin_styles from '@/styles/auth_styles/auth_create_new_pin_styles';
import { in_app_lock_screen_styles } from '@/styles/components_styles/modal_styles/in_app_lock_screen_styles';
import { in_app_lock_screen_props } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import { Platform, useWindowDimensions, View } from 'react-native';
import { verticalScale } from 'react-native-size-matters';
import Auth_Custom_Keyboard from '../ui/keyboard/Auth_Custom_Keyboard';
import Pin_Otp_Input from '../ui/otp_inputs/Pin_Otp_Input';
import App_Text from '../ui/Text';

const In_App_Lock_Screen_Modal_Build = ({
  pin,
  setPin,
  authenticate,
  biometric,
}: in_app_lock_screen_props) => {
  const { height, width } = useWindowDimensions();

  return (
    <Fragment>
      <View
        style={[
          in_app_lock_screen_styles.container,
          {
            paddingVertical:
              Platform.OS === 'android'
                ? height <= 667
                  ? verticalScale(25)
                  : verticalScale(30)
                : height <= 667
                ? verticalScale(30)
                : verticalScale(50),
            gap: height <= 667 ? verticalScale(10) : verticalScale(35),
          },
        ]}
      >
        <View style={in_app_lock_screen_styles.containerWrapper}>
          <App_Text
            style={in_app_lock_screen_styles.confirmPinStyle}
            title={'Enter Pin'}
          />

          <View
            style={[
              in_app_lock_screen_styles.tempStylePinContainerWrapper,
              {
                gap: height <= 667 ? verticalScale(10) : verticalScale(20),
              },
            ]}
          >
            <View style={auth_create_new_pin_styles.tempStylePinContainer}>
              <View style={auth_create_new_pin_styles.tempStylePin}>
                <Pin_Otp_Input code={pin} secureTextEntry={true} type="pin" />
              </View>
            </View>
          </View>
        </View>

        <View style={[in_app_lock_screen_styles.bottomState, { width: width }]}>
          <View>
            <Auth_Custom_Keyboard
              setPin={setPin}
              emptyButton={biometric ? false : true}
              onFinger={authenticate}
            />
          </View>
        </View>
      </View>
    </Fragment>
  );
};

export default In_App_Lock_Screen_Modal_Build;
