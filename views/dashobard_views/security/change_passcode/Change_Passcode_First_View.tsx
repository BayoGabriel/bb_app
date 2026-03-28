import verify_phone_num_model from "@/api/models/dashboard_model/security_model/verify_phone_num_model";
import { Auth_Indicator_One } from "@/assets";
import Resend_Code_Widget from "@/components/shared/Resend_Code_Widget";
import Otp_Input from "@/components/ui/otp_inputs/Otp_Input";
import Auth_Wrapper from "@/layouts/Auth_Wrapper";
import { otp_screen_style } from "@/styles/auth_styles/otp_screen_style copy";
import { mask_phone_number } from "@/utils/mask_phone_number";
import React, { Fragment } from "react";
import { useWindowDimensions, View } from "react-native";

const Change_Passcode_First_View = () => {
  const { height } = useWindowDimensions();
  const {
    phoneNumber,
    handle_form_submit,
    authType,
    formState,
    control,
    handle_resend_otp,
  } = verify_phone_num_model();

  return (
    <Fragment>
      <Auth_Wrapper
        onboardTitle="Verify phone number"
        pageLabelDescription={`We sent a code to ${mask_phone_number(
          phoneNumber
        )}. check your messages and enter code below`}
        pageLabelTitle="Enter OTP"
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
                control_name={"otp"}
                control={control}
                secureTextEntry={true}
              />
              {/* <Pin_Sub_Otp_Input control_name={'otp'} control={control} /> */}
            </View>

            <Resend_Code_Widget
              seconds={0}
              voiceCall={0}
              onResend={() => handle_resend_otp("phone")}
              loadResend={false}
              onOpenOptions={() => {}}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Change_Passcode_First_View;
