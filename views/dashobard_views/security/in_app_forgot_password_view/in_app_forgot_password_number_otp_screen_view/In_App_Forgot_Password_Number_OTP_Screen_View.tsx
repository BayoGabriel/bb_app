import in_app_forgot_phone_otp_validation_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_phone_otp_validation_model';
import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import Two_Of_Two from '@/assets/svgs/Two_Of_Two';
import Resend_Code_Widget from '@/components/shared/Resend_Code_Widget';
import Otp_Input from '@/components/ui/otp_inputs/Otp_Input';
import Terms_Policy_Checkbox from '@/components/widget/Terms_Policy_Checkbox';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { otp_screen_style } from '@/styles/auth_styles/otp_screen_style copy';
import { mask_phone_number } from '@/utils/mask_phone_number';
import { Fragment } from 'react';
import { View } from 'react-native';

export default function In_App_Forgot_Password_Number_OTP_Screen_View() {
  const { control, handleFormSubmit, formState, phoneNumber } =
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
        pageLabelDescription={`We sent a code to ${mask_phone_number(
          phoneNumber,
        )}. check your messages and enter code below`}
        pageLabelTitle="Enter OTP"
        buttonPress={handleFormSubmit}
        donutIcon={Two_Of_Two}
        buttonText="Continue"
        buttonDiable={!formState.isValid}
        topChild={
          <View style={{ gap: 20 }}>
            <View style={otp_screen_style.otpContainer}>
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
              onResend={() => handle_send_otp('phone', '')}
              loadResend={loaderState}
              onOpenOptions={() => voiceModalRef.current?.expand()}
            />
          </View>
        }
        bottomChild={<Terms_Policy_Checkbox />}
      />
    </Fragment>
  );
}
