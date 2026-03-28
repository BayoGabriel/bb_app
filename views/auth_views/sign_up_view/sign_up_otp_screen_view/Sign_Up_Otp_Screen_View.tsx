import otp_validation_model from '@/api/models/auth_model/general_auth_model/otp_validation_model';
import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import { Auth_Indicator_One } from '@/assets';
import Resend_Code_Widget from '@/components/shared/Resend_Code_Widget';
import Otp_Input from '@/components/ui/otp_inputs/Otp_Input';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { otp_screen_style } from '@/styles/auth_styles/otp_screen_style copy';
import { mask_phone_number } from '@/utils/mask_phone_number';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_Up_Otp_Screen_View = () => {
  const {
    seconds,
    loaderState,
    handle_send_otp,
    voiceModalRef,
    isRunning,
    voice_call,
  } = resend_otp_model();

  const { phoneNumber, handle_form_submit, authType, formState, control } =
    otp_validation_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Verify phone number"
        pageLabelDescription={`We sent a code to ${mask_phone_number(
          phoneNumber,
        )}. check your messages and enter code below`}
        pageLabelTitle="Enter OTP"
        buttonPress={handle_form_submit}
        functions_id={true}
        donutIcon={authType === 'Signup User' ? Auth_Indicator_One : null}
        num={2}
        buttonText="Continue"
        buttonDiable={!formState.isValid}
        topChild={
          <View style={{ gap: 20 }}>
            <View style={otp_screen_style.otpContainer}>
              <Otp_Input
                control_name={'otp'}
                control={control}
                secureTextEntry={true}
              />
              {/* <Pin_Sub_Otp_Input control_name={'otp'} control={control} /> */}
            </View>

            <Resend_Code_Widget
              seconds={seconds}
              isRunning={isRunning}
              voiceCall={voice_call}
              onResend={() =>
                handle_send_otp(
                  'phone',
                  authType === 'Signup User' ? 'new' : '',
                )
              }
              loadResend={loaderState}
              onOpenOptions={() => voiceModalRef.current?.expand()}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Sign_Up_Otp_Screen_View;
