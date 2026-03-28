import in_app_forgot_phone_otp_validation_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_phone_otp_validation_model';
import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import Two_Of_Two from '@/assets/svgs/Two_Of_Two';
import Resend_Code_Widget from '@/components/shared/Resend_Code_Widget';
import Otp_Input from '@/components/ui/otp_inputs/Otp_Input';
import Terms_Policy_Checkbox from '@/components/widget/Terms_Policy_Checkbox';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import { mask_email } from '@/utils/mask_email';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const In_App_Forgot_Password_Email_Otp_Screen_View = () => {
  const { control, handleFormSubmit, formState, email } =
    in_app_forgot_phone_otp_validation_model();

  const {
    seconds,
    loaderState,
    handle_send_otp,
    voiceModalRef,
    isRunning,
    voice_call,
  } = resend_otp_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Recover Passcode"
        pageLabelDescription={`We sent a code to ${mask_email(
          email,
          2,
          10,
        )} Please check your email and enter the code below.`}
        pageLabelTitle="Enter OTP"
        buttonPress={handleFormSubmit}
        donutIcon={Two_Of_Two}
        buttonText="Continue"
        buttonDiable={!formState.isValid}
        topChild={
          <View style={{ gap: 20 }}>
            <View style={OTP_Screen_Style.otpContainer}>
              <Otp_Input
                control_name={'otp'}
                control={control}
                secureTextEntry={true}
                type="otp"
              />
            </View>

            <Resend_Code_Widget
              seconds={seconds}
              isRunning={isRunning}
              voiceCall={voice_call}
              onResend={() => handle_send_otp('email', '', email)}
              loadResend={loaderState}
              onOpenOptions={() => voiceModalRef.current?.expand()}
            />
          </View>
        }
        bottomChild={<Terms_Policy_Checkbox />}
      />
    </Fragment>
  );
};

export default In_App_Forgot_Password_Email_Otp_Screen_View;
