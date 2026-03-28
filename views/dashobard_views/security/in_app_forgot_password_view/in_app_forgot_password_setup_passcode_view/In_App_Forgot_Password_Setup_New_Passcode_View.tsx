import in_app_forgot_set_passcode_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_set_passcode_model';
import Two_Of_Two from '@/assets/svgs/Two_Of_Two';
import Auth_Custom_Keyboard from '@/components/ui/keyboard/Auth_Custom_Keyboard';
import Pin_Otp_Input from '@/components/ui/otp_inputs/Pin_Otp_Input';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import { Fragment } from 'react';
import { View } from 'react-native';

export default function In_App_Forgot_Password_Setup_New_Passcode_View() {
  const { setPin, pin } = in_app_forgot_set_passcode_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Security"
        pageLabelDescription="Create a 6 digit passcode to make your Boldswitch business account more secure."
        pageLabelTitle="Setup your passcode"
        want_button={false}
        donutIcon={Two_Of_Two}
        topChild={
          <View style={OTP_Screen_Style.otpContainer}>
            <Pin_Otp_Input
              code={pin}
              setCode={setPin}
              secureTextEntry={true}
              type="passcode"
            />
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
}
