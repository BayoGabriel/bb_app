import { use_phone_number_checker_form } from '@/api/form_handlers/auth_form_handlers/general_auth_form_handlers';
import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Forgot_Password_First_Screen_Modal from '@/views/auth_views/forgot_password_view/forgot_password_first_screen_view/Forgot_Password_First_Screen_Modal';
import Forgot_Password_First_Screen_View from '@/views/auth_views/forgot_password_view/forgot_password_first_screen_view/Forgot_Password_First_Screen_View';
import { Fragment } from 'react';
import { FormProvider } from 'react-hook-form';

export default function HomeScreen() {
  const methods = use_phone_number_checker_form();

  return (
    <Fragment>
      <FormProvider {...methods}>
        <Global_Modal_Provider>
          <Forgot_Password_First_Screen_Modal>
            <Forgot_Password_First_Screen_View />
          </Forgot_Password_First_Screen_Modal>
        </Global_Modal_Provider>
      </FormProvider>
    </Fragment>
  );
}
