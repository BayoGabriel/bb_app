import sign_up_first_screen_model from '@/api/models/auth_model/sign_up_auth_model/sign_up_first_screen_model';
import { Auth_Indicator_One } from '@/assets';
import App_Input from '@/components/ui/App_Input';
import Terms_Policy_Checkbox from '@/components/widget/Terms_Policy_Checkbox';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_Up_View_Screen = () => {
  const { control, mutation, formState, handle_submit_form } =
    sign_up_first_screen_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Verify phone number"
        pageLabelDescription="Enter the phone number for your Boldswitch Business account."
        pageLabelTitle="What is your Phone Number?"
        buttonPress={handle_submit_form}
        donutIcon={Auth_Indicator_One}
        num={1}
        buttonText="Continue"
        buttonDiable={!formState.isValid}
        functions_id={true}
        topChild={
          <View>
            <App_Input
              placeholder="0802 123 4567"
              secureTextField={false}
              marginTop={0}
              control={control}
              control_name="phoneNumber"
              disabled={mutation.isPending}
              checkForSignUp={true}
              function_id={true}
            />
          </View>
        }
        bottomChild={<Terms_Policy_Checkbox />}
      />
    </Fragment>
  );
};

export default Sign_Up_View_Screen;
