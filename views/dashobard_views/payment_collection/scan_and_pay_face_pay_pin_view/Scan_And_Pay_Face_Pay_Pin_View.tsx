import face_pay_pin_model from '@/api/models/dashboard_model/collect_payment_model/face_pay_pin_model';
import Animation from '@/components/widget/Animation';
import App_Gap_Content_Seperator from '@/components/widget/App_Gap_Content_Seperator';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_and_pay_face_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/face_pay_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Face_Pay_Option_Button from './scan_and_pay_face_pay_pin_view_components/Face_Pay_Option_Button';
import Face_Pay_Option_Details from './scan_and_pay_face_pay_pin_view_components/Face_Pay_Option_Details';
import Face_Pay_Option_Keyboard from './scan_and_pay_face_pay_pin_view_components/Face_Pay_Option_Keyboard';

const Scan_And_Pay_Face_Pay_Pin_View = () => {
  const { setPin, pin, loaderState, handle_make_payment, params } =
    face_pay_pin_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Enter Transaction PIN"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={scan_and_pay_face_pay_styles.container}
        children={
          <View>
            <App_Gap_Content_Seperator
              containerOne={
                <>
                  <Animation
                    style={
                      bills_airtime_amount_payment_screen_styles.topContainer
                    }
                    Component={
                      <Face_Pay_Option_Details
                        pin={pin}
                        image={params.profileImageExt}
                        name={`${params?.firstName} ${params?.lastName}`}
                        accountNumber={params?.boldAccountNumber}
                      />
                    }
                  />
                </>
              }
              containerTwo={
                <Animation
                  Component={<Face_Pay_Option_Keyboard setPin={setPin} />}
                />
              }
              gap={20}
            />
          </View>
        }
        LowerContent={
          <Face_Pay_Option_Button
            transaction_indicator={loaderState}
            handlePreview={handle_make_payment}
            amount={pin}
          />
        }
      />
    </Fragment>
  );
};

export default Scan_And_Pay_Face_Pay_Pin_View;
