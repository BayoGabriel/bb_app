import change_passcode_model from '@/api/models/dashboard_model/security_model/change_passcode_model';
import Title_Content_Pair from '@/components/shared/Title_Content_Pair';
import App_Button from '@/components/ui/buttons/Button';
import Pass_Code_Otp_Input from '@/components/ui/otp_inputs/Pass_Code_Otp_Input';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { useWindowDimensions, View } from 'react-native';

const Change_Passcode_Security = () => {
  const { height } = useWindowDimensions();
  const {
    transaction_indicator,
    // validateAmount,
    set_transaction_indicator,
    balance,
    securityTitle,
    securityDescription,
    disableSecurity,
    securityField,
    setSecurityField,
    submitSecuritySection,
  } = change_passcode_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Security"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View
            style={{
              gap: SIZES.miniSmall,
            }}
          >
            <View
              style={{
                backgroundColor: COLORS.white,
              }}
            >
              <View
                style={{ padding: SIZES.xlmxxmLarge, gap: SIZES.xlmxLarge }}
              >
                <Title_Content_Pair
                  title={securityTitle}
                  content={securityDescription}
                  titleStyle={OTP_Screen_Style.titleStyle}
                  contentStyle={OTP_Screen_Style.desciptionTitle}
                  gap={6}
                />
                <Pass_Code_Otp_Input
                  code={securityField}
                  secureTextEntry={true}
                  type="passcode"
                  number={6}
                />
              </View>
              <View
                style={[
                  bills_airtime_amount_payment_screen_styles.middlesContainer,

                  {
                    height: height * 0.7,
                    paddingTop: 50,
                  },
                ]}
              >
                <View
                  style={
                    bills_airtime_amount_payment_screen_styles.keyboard_container
                  }
                >
                  {/* <Custom_Refactored_Keyboard
                    emptyButton={false}
                    dot={true}
                    debounced={validateAmount}
                    setValue={setSecurityField}
                    value={securityField}
                    setLoaderModalIndicator={set_transaction_indicator}
                  /> */}
                </View>
              </View>
            </View>
          </View>
        }
        LowerContent={
          <View style={{ paddingHorizontal: SIZES.xLarge }}>
            <App_Button
              title="Next"
              disable={disableSecurity}
              onPress={submitSecuritySection}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Change_Passcode_Security;
