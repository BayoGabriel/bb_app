import Animation from '@/components/widget/Animation';
import global_styles from '@/styles/general_styles/global_style';
import { login_button_wrapper } from '@/types/components_types/button_types';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import App_Text from '../Text';
import App_Button from './Button';

const Login_Button_Wrapper: React.FC<login_button_wrapper> = ({
  handleButtonPress,
  disable,
}) => {
  return (
    <>
      <View style={global_styles.textContainer}>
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
      </View>

      <View style={global_styles.rowSpaceBetween}>
        <Animation
          Component={
            <App_Button
              title={'Continue'}
              disable={disable}
              onPress={handleButtonPress}
            />
          }
        />
      </View>
    </>
  );
};

export default Login_Button_Wrapper;
