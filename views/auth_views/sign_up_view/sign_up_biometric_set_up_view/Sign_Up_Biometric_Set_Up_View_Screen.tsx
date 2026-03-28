import { Auth_Indicator_One, Biometric_Display } from '@/assets';
import Terms_Policy_Checkbox from '@/components/widget/Terms_Policy_Checkbox';
import CONSTANT from '@/constants/contants';
import { biometric_update_storage_and_navigate } from '@/helper_functions/auth_helper_function/biometric_update_storage_and_navigate';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import global_styles from '@/styles/general_styles/global_style';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Sign_Up_Biometric_Set_Up_View_Screen = () => {
  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE,
  );

  const handleButtonPress = async (text: string) => {
    biometric_update_storage_and_navigate(
      getItem,
      setItem,
      router,
      '/auth/sign_up/Biometrics_Success',
      text,
    );
  };

  return (
    <Fragment>
      <Auth_Wrapper
        OneButton={false}
        onboardTitle="Biometric Setup"
        pageLabelDescription="Speed up and secure your login with biometrics."
        pageLabelTitle="Setup your  biometrics"
        buttonPress={() => handleButtonPress('biometric')}
        buttonPressLeft={() => handleButtonPress('non_biometric')}
        buttonText="Continue"
        buttonLeftText="Skip"
        buttonLeftDiable={true}
        donutIcon={Auth_Indicator_One}
        num={4}
        buttonDiable={false}
        topChild={
          <View style={global_styles.center}>
            <Biometric_Display />
          </View>
        }
        bottomChild={<Terms_Policy_Checkbox />}
      />
    </Fragment>
  );
};

export default Sign_Up_Biometric_Set_Up_View_Screen;
