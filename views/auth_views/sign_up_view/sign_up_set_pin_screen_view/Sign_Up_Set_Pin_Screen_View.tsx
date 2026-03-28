import sign_up_set_pin_model from '@/api/models/auth_model/sign_up_auth_model/sign_up_set_pin_model';
import { Auth_Indicator_One } from '@/assets';
import Auth_Custom_Keyboard from '@/components/ui/keyboard/Auth_Custom_Keyboard';
import Pass_Code_Otp_Input from '@/components/ui/otp_inputs/Pass_Code_Otp_Input';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { otp_screen_style } from '@/styles/auth_styles/otp_screen_style copy';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_Up_Set_Pin_Screen_View = () => {
  const { handle_submit_form, pin, setPin } = sign_up_set_pin_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Security"
        pageLabelDescription={`Create a 6 digit passcode to make your Boldswitch business account more secure.`}
        pageLabelTitle="Setup your passcode"
        buttonPress={handle_submit_form}
        functions_id={true}
        donutIcon={Auth_Indicator_One}
        num={3}
        want_button={false}
        topChild={
          <View style={{ gap: 20 }}>
            <View style={otp_screen_style.otpContainer}>
              <Pass_Code_Otp_Input
                code={pin}
                secureTextEntry={true}
                type="passcode"
              />
            </View>
          </View>
        }
        bottomChild={
          <Auth_Custom_Keyboard
            emptyButton={true}
            setPin={setPin}
            onFinger={() => {
              // authenticate();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Sign_Up_Set_Pin_Screen_View;
