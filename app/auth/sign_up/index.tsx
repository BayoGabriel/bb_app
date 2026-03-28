import { use_phone_number_checker_form } from '@/api/form_handlers/auth_form_handlers/general_auth_form_handlers';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Sign_Up_View_Screen from '@/views/auth_views/sign_up_view/sign_up_first_screen_view/Sign_Up_View_Screen';
import Sign_Up_View_Screen_Modal from '@/views/auth_views/sign_up_view/sign_up_first_screen_view/Sign_Up_View_Screen_Modal';
import React, { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

const Sign_Up = () => {
  const methods = use_phone_number_checker_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <Global_Modal_Provider>
          <Sign_Up_View_Screen_Modal>
            <Sign_Up_View_Screen />
          </Sign_Up_View_Screen_Modal>
        </Global_Modal_Provider>
      </FormProvider>
    </Fragment>
  );
};

export default Sign_Up;