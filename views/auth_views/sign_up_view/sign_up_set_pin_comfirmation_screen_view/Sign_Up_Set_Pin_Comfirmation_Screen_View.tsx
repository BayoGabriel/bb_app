import sign_up_set_pin_confirmation_model from '@/api/models/auth_model/sign_up_auth_model/sign_up_set_pin_confirmation_model';
import { Auth_Indicator_One } from '@/assets';
import Auth_Custom_Keyboard from '@/components/ui/keyboard/Auth_Custom_Keyboard';
import Pass_Code_Otp_Input from '@/components/ui/otp_inputs/Pass_Code_Otp_Input';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_Up_Set_Pin_Comfirmation_Screen_View = () => {
  const { confirm_pin, setComfirmPin } = sign_up_set_pin_confirmation_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Security"
        pageLabelDescription="Please confirm the PIN created to see it they match"
        pageLabelTitle="Confirm your passcode"
        want_button={false}
        donutIcon={Auth_Indicator_One}
        num={4}
        topChild={
          <View style={OTP_Screen_Style.otpContainer}>
            <Pass_Code_Otp_Input
              code={confirm_pin}
              secureTextEntry={true}
              type="passcode"
            />
          </View>
        }
        bottomChild={
          <Auth_Custom_Keyboard
            emptyButton={true}
            setPin={setComfirmPin}
            onFinger={() => {
              // authenticate();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Sign_Up_Set_Pin_Comfirmation_Screen_View;
