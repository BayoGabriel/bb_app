import sign_in_auth_pin_model from '@/api/models/auth_model/sign_in_auth_model/sign_in_auth_pin_model';
import Auth_Custom_Keyboard from '@/components/ui/keyboard/Auth_Custom_Keyboard';
import App_Text from '@/components/ui/Text';
import Top_Profile_Widget from '@/components/widget/Top_Profile_Widget';
import Auth_Template from '@/layouts/Auth_Template';
import global_styles from '@/styles/general_styles/global_style';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { verticalScale } from 'react-native-size-matters';

const Sign_In_Pin_View_Screen = () => {
  const { height } = useWindowDimensions();
  const { setPin, pin, biometric, authenticate } = sign_in_auth_pin_model();

  return (
    <Fragment>
      <Auth_Template title="" hideGoBack licenced>
        <View
          style={[
            global_styles.LoginPinContainer_add,
            {
              gap: height <= 667 ? verticalScale(10) : verticalScale(35),
            },
          ]}
        >
          <Top_Profile_Widget setCode={setPin} optPin={pin} />

          <View style={global_styles.LoginPinBottomPinScreen}>
            <Pressable
              onPress={() => router.push('/auth/forgot_password')}
              style={[
                global_styles.LoginPinButtonForgot,
                {
                  marginBottom:
                    Platform.OS === 'android'
                      ? height <= 667
                        ? verticalScale(10)
                        : verticalScale(20)
                      : height <= 667
                        ? verticalScale(10)
                        : verticalScale(20),
                },
              ]}
            >
              <App_Text
                style={[
                  global_styles.descriptionText,
                  global_styles.LoginPinButtonForgtText,
                ]}
                title="Forgot Pin?"
              />
            </Pressable>

            <Auth_Custom_Keyboard
              emptyButton={!biometric}
              setPin={setPin}
              onFinger={() => {
                authenticate();
              }}
            />
          </View>
        </View>
      </Auth_Template>
    </Fragment>
  );
};

export default Sign_In_Pin_View_Screen;
