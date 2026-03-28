import {
  app_screen_context_data,
  App_Screen_Extra_Context,
  app_screen_pick_up_context_data,
} from '@/contexts/context';
import React, { Fragment } from 'react';
import Profile_Email_Otp_Modal from './Profile_Email_Otp_Modal';
import Profile_Email_Otp_Screen from './Profile_Email_Otp_Screen';

const Profile_Email_Otp_Wrapper = () => {
  const { email, otpRef } = app_screen_pick_up_context_data();

  const { userData } = app_screen_context_data();

  return (
    <Fragment>
      <App_Screen_Extra_Context.Provider
        value={{ email, otpRef, phoneNumber: userData?.phoneNumber }}
      >
        <Profile_Email_Otp_Modal>
          <Profile_Email_Otp_Screen />
        </Profile_Email_Otp_Modal>
      </App_Screen_Extra_Context.Provider>
    </Fragment>
  );
};

export default Profile_Email_Otp_Wrapper;
