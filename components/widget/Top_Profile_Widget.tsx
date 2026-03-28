import { BUSINESS_LOGO, Profile_First_Screen } from '@/assets';
import auth_create_new_pin_styles from '@/styles/auth_styles/auth_create_new_pin_styles';
import global_styles from '@/styles/general_styles/global_style';
import sign_up_style from '@/styles/general_styles/sign_up';
import { top_profile_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Image, View } from 'react-native';
import User_Name from '../ui/User_Name';
import Login_Pin from '../ui/inputs/Login_Pin';

const Top_Profile_Widget = ({
  optPin,
  setCode,
  loading,
  name,
}: top_profile_props) => {
  return (
    <View style={global_styles.LoginPinDumpyStyle}>
      <View style={global_styles.LoginPinBoldLogoStyle}>
        <Image source={BUSINESS_LOGO} style={sign_up_style.logoIcon} />
      </View>
      <View>
        <Profile_First_Screen />
      </View>

      <View style={auth_create_new_pin_styles.tempStylePinContainer}>
        <View style={auth_create_new_pin_styles.tempStylePin}>
          <User_Name loading={loading} name={name} />
          <Login_Pin setCode={setCode} optPin={optPin} />
        </View>
      </View>
    </View>
  );
};

export default Top_Profile_Widget;
