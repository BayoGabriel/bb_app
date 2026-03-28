import forgot_password_basic_user_data_model from '@/api/models/auth_model/forgot_password_model/forgot_password_basic_user_data_model';
import Two_Of_Two from '@/assets/svgs/Two_Of_Two';
import App_Input from '@/components/ui/App_Input';
import Terms_Policy_Checkbox from '@/components/widget/Terms_Policy_Checkbox';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Forgot_Password_First_Screen_View = () => {
  const { control, formState, handle_form_submit, isLoading } =
    forgot_password_basic_user_data_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Recover Passcode"
        pageLabelDescription="Enter your Boldswitch Business account phone number"
        pageLabelTitle="What is your Phone Number?"
        buttonPress={handle_form_submit}
        donutIcon={Two_Of_Two}
        buttonText="Continue"
        buttonDiable={!formState.isValid}
        topChild={
          <View>
            <App_Input
              placeholder="0802 123 4567"
              secureTextField={false}
              marginTop={0}
              control={control}
              control_name="phoneNumber"
              disabled={isLoading}
              checkForSignUp={true}
            />
          </View>
        }
        bottomChild={<Terms_Policy_Checkbox />}
      />
    </Fragment>
  );
};

export default Forgot_Password_First_Screen_View;
