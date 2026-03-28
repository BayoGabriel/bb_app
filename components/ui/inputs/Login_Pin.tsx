import global_styles from '@/styles/general_styles/global_style';
import React from 'react';
import App_Text from '../Text';
import Pin_Otp_Input from '../otp_inputs/Pin_Otp_Input';
interface props {
  optPin: any;
  setCode: any;
}
function Login_Pin({ setCode, optPin }: props) {
  return (
    <>
      <App_Text
        style={global_styles.LoginPinConfirmPinStyle}
        title={'Enter Pin'}
      />

      <Pin_Otp_Input
        code={optPin}
        secureTextEntry={true}
        type="pin"
        styles={{ paddingVertical: 0 }}
      />
    </>
  );
}

export default Login_Pin;
