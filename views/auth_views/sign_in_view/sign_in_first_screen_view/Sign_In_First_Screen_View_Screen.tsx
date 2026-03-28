import sign_in_model from '@/api/models/auth_model/sign_in_auth_model/sign_in_model';
import { BUSINESS_LOGO } from '@/assets';
import App_Input from '@/components/ui/App_Input';
import Click_Here from '@/components/ui/buttons/Click_Here';
import Login_Button_Wrapper from '@/components/ui/buttons/Login_Button';
import Animation from '@/components/widget/Animation';
import Auth_Template from '@/layouts/Auth_Template';
import sign_up_style from '@/styles/general_styles/sign_up';
import React, { Fragment } from 'react';
import { Image, useWindowDimensions, View } from 'react-native';

const Sign_In_First_Screen_View_Screen = () => {
  const { height } = useWindowDimensions();

  const { control, formState, handle_submit_form, mutation } = sign_in_model();

  return (
    <Fragment>
      <Auth_Template title="Sign In" hideGoBack licenced>
        <View
          style={[
            sign_up_style.top,
            {
              height,
              alignItems: 'center',
              position: 'relative',
            },
          ]}
        >
          <View style={{ alignItems: 'center' }}>
            <Image source={BUSINESS_LOGO} style={sign_up_style.logoIcon} />
          </View>
          <Animation
            Component={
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
            }
          />

          <Login_Button_Wrapper
            disable={!formState.isValid}
            handleButtonPress={handle_submit_form}
          />

          <Click_Here />
        </View>
      </Auth_Template>
    </Fragment>
  );
};

export default Sign_In_First_Screen_View_Screen;
