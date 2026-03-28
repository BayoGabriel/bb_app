import reset_transaction_pin_model from '@/api/models/dashboard_model/security_model/reset_transaction_pin_model';
import { Auth_Indicator_One } from '@/assets';
import Resend_Code_Widget from '@/components/shared/Resend_Code_Widget';
import Otp_Input from '@/components/ui/otp_inputs/Otp_Input';
import App_Text from '@/components/ui/Text';
import Auth_Wrapper from '@/layouts/Auth_Wrapper';
import { otp_screen_style } from '@/styles/auth_styles/otp_screen_style copy';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Reset_Transaction_Pin_First_View = () => {
  const {
    resetStage,
    submitPinReset,
    disableBtn,
    currentPin,
    // newTransactionPin,
    // confirm_transaction_pin,
    phoneNumber,
    handle_form_submit,
    authType,
    formState,
    control,
    handle_resend_otp,
  } = reset_transaction_pin_model();

  return (
    <Fragment>
      {resetStage == 'olnewd' ? (
        <Auth_Wrapper
          onboardTitle="Transaction Security "
          pageLabelDescription="Before proceeding to change the PIN, please enter your current transaction PIN."
          pageLabelTitle="Enter current transaction PIN"
          buttonPress={handle_form_submit}
          functions_id={true}
          donutIcon={Auth_Indicator_One}
          num={2}
          buttonText="Continue"
          buttonDiable={!formState.isValid}
          topChild={
            <View style={{ gap: 20 }}>
              <View style={otp_screen_style.otpContainer}>
                <Otp_Input
                  control_name={'otp'}
                  control={control}
                  secureTextEntry={true}
                  number={4}
                />
                {/* <Pin_Sub_Otp_Input control_name={'otp'} control={control} /> */}
              </View>

              <Resend_Code_Widget
                seconds={0}
                voiceCall={0}
                onResend={() => handle_resend_otp('phone')}
                loadResend={false}
                onOpenOptions={() => {}}
              />
            </View>
          }
        />
      ) : (
        <Auth_Wrapper
          onboardTitle="Transaction Security "
          pageLabelDescription="Create a 6 digit PIN to make your Boldswitch business account more secure"
          pageLabelTitle="New transaction PIN"
          buttonPress={handle_form_submit}
          functions_id={true}
          donutIcon={Auth_Indicator_One}
          num={2}
          buttonText="Continue"
          buttonDiable={!formState.isValid}
          topChild={
            <View style={{ gap: 20 }}>
              {/* <View style={otp_screen_style.otpContainer}> */}
              <View>
                <App_Text title="Enter new transaction PIN" />
                <Otp_Input
                  control_name={'otp'}
                  control={control}
                  secureTextEntry={true}
                  number={4}
                />
              </View>
              <View>
                <App_Text title="Confirm new transaction PIN" />

                <Otp_Input
                  control_name={'otp'}
                  control={control}
                  secureTextEntry={true}
                  number={4}
                />
              </View>
            </View>
            // </View>
          }
        />
      )}
    </Fragment>
  );
};

export default Reset_Transaction_Pin_First_View;
