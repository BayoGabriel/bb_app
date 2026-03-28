import sign_in_option_model from '@/api/models/dashboard_model/security_model/sign_in_option_model';
import Finger_Icon from '@/assets/svgs/Finger_Icon';
import Passcode_Icon from '@/assets/svgs/Passcode_Icon';
import App_Text from '@/components/ui/Text';
import App_Toggle from '@/components/widget/App_Toggle';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_In_Options_First_View = () => {
  const { authenticate, biometric_title } = sign_in_option_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Sign-in Options"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={{ padding: SIZES.xLarge, gap: SIZES.large }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: COLORS.white,
                padding: SIZES.large,
                borderRadius: SIZES.large,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SIZES.miniSmall,
                }}
              >
                <View style={{ width: 65, height: 65 }}>
                  <Passcode_Icon />
                </View>
                <View>
                  <App_Text
                    title="Passcode"
                    style={{ fontSize: SIZES.miniSmall }}
                  />
                  <App_Text
                    title="Login with your 6 digit code"
                    style={{ fontSize: SIZES.miniSmall, fontWeight: 'normal' }}
                  />
                </View>
              </View>
              <View
                style={{
                  width: SIZES.xlmxxmLarge,
                  height: SIZES.xlmxxmLarge,
                  borderColor: COLORS.primaryBlue,
                  borderRadius: '100%',
                  borderWidth: 2,
                  padding: 2,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <View
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: COLORS.primaryBlue,
                    borderRadius: 100,
                  }}
                ></View>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: COLORS.white,
                padding: SIZES.large,
                borderRadius: SIZES.large,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SIZES.large,
                }}
              >
                <View style={{ width: 65, height: 65 }}>
                  <Finger_Icon />
                </View>
                <View>
                  <App_Text
                    title="Enable Biometrics"
                    style={{ fontSize: SIZES.miniSmall }}
                  />
                  <App_Text
                    title="Login with fingerprint or face ID"
                    style={{ fontSize: SIZES.miniSmall, fontWeight: 'normal' }}
                  />
                </View>
              </View>
              <App_Toggle
                toggle={biometric_title}
                updateToggle={authenticate}
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Sign_In_Options_First_View;
