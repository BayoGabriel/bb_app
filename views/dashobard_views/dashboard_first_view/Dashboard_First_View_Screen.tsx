import dashboard_authentication_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_authentication_model';
import App_Text from '@/components/ui/Text';
import Auth_Custom_Keyboard from '@/components/ui/keyboard/Auth_Custom_Keyboard';
import Top_Profile_Widget from '@/components/widget/Top_Profile_Widget';
import global_styles from '@/styles/general_styles/global_style';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { Pressable, View } from 'react-native';

const Dashboard_First_View_Screen = () => {
  const {
    setPin,
    pin,
    authenticate,
    biometric,
    user_name,
    firstName,
    lastName,
  } = dashboard_authentication_model();

  return (
    <Fragment>
      <View style={global_styles.LoginPinContainer}>
        <Top_Profile_Widget
          name={firstName ? `${firstName} ${lastName}` : '-'}
          setCode={setPin}
          optPin={pin}
        />

        <View style={global_styles.LoginPinBottomPinScreen}>
          <Pressable
            onPress={() => router.push('/auth/forgot_password')}
            style={global_styles.LoginPinButtonForgot}
          >
            <App_Text
              style={[
                global_styles.descriptionText,
                global_styles.LoginPinButtonForgtText,
              ]}
              title="Forgot Pin?"
            />
          </Pressable>

          <Auth_Custom_Keyboard
            emptyButton={!biometric}
            setPin={setPin}
            onFinger={() => {
              authenticate();
            }}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Dashboard_First_View_Screen;
