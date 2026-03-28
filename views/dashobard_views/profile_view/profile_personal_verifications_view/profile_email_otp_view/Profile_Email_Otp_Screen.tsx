import resend_otp_model from '@/api/models/auth_model/sign_up_auth_model/resending_otp_type_model';
import profile_email_otp_verification_modal from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_email_otp_verification_modal';
import Otp_Resend_Component from '@/components/widget/Otp_Resend_Component';
import { app_screen_extra_context_data } from '@/contexts/context';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import { mask_email_string } from '@/utils/mask_phone_number';
import React, { Fragment } from 'react';

const Profile_Email_Otp_Screen = () => {
  const { handleFormSubmit, formState, control } =
    profile_email_otp_verification_modal();

  const { email } = app_screen_extra_context_data();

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
      <Profile_Description_Wrapper
        navTitle="Please check your email"
        content={`Before you continue, Verify your phone number. we sent a code to ${mask_email_string(
          email,
        )}.`}
        title="Verify Email Address"
        onPress={handleFormSubmit}
        buttonTitle="Continue"
        disable={!formState.isValid}
        children={
          <Otp_Resend_Component
            control={control}
            seconds={seconds}
            onResend={handle_send_otp}
            onOpenOptions={() => voiceModalRef.current?.expand()}
            isRunning={isRunning}
            voice_call={voice_call}
            email={email}
            loaderState={loaderState}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_Email_Otp_Screen;
