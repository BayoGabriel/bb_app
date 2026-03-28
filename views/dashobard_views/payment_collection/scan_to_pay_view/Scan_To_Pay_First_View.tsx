import get_pos_company_details_model from '@/api/models/dashboard_model/collect_payment_model/get_pos_company_details_model';
import scan_to_pay_regenerate_model from '@/api/models/dashboard_model/collect_payment_model/scan_and_pay_regeneration_model';
import scan_to_pay_model from '@/api/models/dashboard_model/collect_payment_model/scan_to_pay_model';
import { scan_to_pay_timer_cancel_model } from '@/api/models/dashboard_model/collect_payment_model/scan_to_pay_timer_cancel_model';
import { scan_to_pay_timer_indicator_model } from '@/api/models/dashboard_model/collect_payment_model/scan_to_pay_timer_indicator_model';
import { scan_to_pay_timer_reset_model } from '@/api/models/dashboard_model/collect_payment_model/scan_to_pay_timer_reset_model';
import App_Text from '@/components/ui/Text';
import { payment_method_options } from '@/constants/data/dashboard_data/payment_method_options';
import Body_Container from '@/layouts/Body_Container';
import { queryClient } from '@/lib/queryClient';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { get_image_uri } from '@/utils/get_image_uri';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Success_Mark from '../success_view/success_view_components/Success_Mark';
import Action_Buttons from './scan_to_pay_view_components/Action_Buttons';
import Action_Link_Card from './scan_to_pay_view_components/Link_To_Face_Pay';
import Merchant_Card from './scan_to_pay_view_components/Merchant_Card';
import Payment_Detail_Card from './scan_to_pay_view_components/Payment_Detail_Card';
import {
  completed_details,
  payment_details,
} from './scan_to_pay_view_components/Payment_Details_Data';
import Payment_Status_Card from './scan_to_pay_view_components/Payment_Status_Card';
import Qr_Code from './scan_to_pay_view_components/Qr_Code';

const Scan_To_Pay_First_View = () => {
  const {
    amount,
    description,
    accountNumber,
    payment_state,
    defaultCompany,
    set_payment_indicator,

    set_pause_time,
  } = scan_to_pay_model();

  const { seconds, minutes, isRunning, pause, handle_restart } =
    scan_to_pay_timer_indicator_model();

  const { handleRegenerate } = scan_to_pay_timer_reset_model();

  const { handle_cancel_payment_for_timer } = scan_to_pay_timer_cancel_model();

  const { regenerate_refetch } = scan_to_pay_regenerate_model(handle_restart);

  const { handle_get_pos_details } = get_pos_company_details_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Scan and Pay"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <View>
              {payment_state?.status !== 'pending' && (
                <View
                  style={[
                    scan_to_pay_styles.scanToPayContainer,
                    { marginTop: 12, borderRadius: 12 },
                  ]}
                >
                  {payment_state?.status === 'completed' ? (
                    <Success_Mark />
                  ) : (
                    <View style={scan_to_pay_styles.app}>
                      <Payment_Status_Card
                        status={payment_state?.status}
                        // time={formattedTime}
                        time={`${minutes}:${seconds}`}
                      />
                    </View>
                  )}
                </View>
              )}

              <Merchant_Card
                name={
                  defaultCompany?.companyName
                    ? `${defaultCompany?.companyName?.slice(0, 26)}${
                        defaultCompany?.companyName?.length > 26 ? '...' : ''
                      }`
                    : 'Chicken Republic, Karu'
                }
                company_name={defaultCompany?.companyName}
                account={accountNumber}
                amount={amount}
                order_Id={
                  payment_state?.paymentReference
                    ? `${payment_state?.paymentReference?.slice(0, 16)}...`
                    : ''
                }
                logo={get_image_uri(defaultCompany?.companyLogoUrl)}
                image={defaultCompany?.companyLogoUrl}
                custom={false}
              />
            </View>

            <View style={scan_to_pay_styles.scanToPayContainer}>
              {payment_state?.status === 'pending' && (
                <View style={scan_to_pay_styles.app}>
                  <App_Text
                    title="Pay with QR Code"
                    style={scan_to_pay_styles.scanToPayText}
                  />

                  <Payment_Status_Card
                    status={payment_state?.status}
                    // time={formattedTime}
                    time={`${minutes}:${seconds}`}
                  />
                </View>
              )}

              {payment_state?.status === 'pending' ? (
                <View style={scan_to_pay_styles.scanToPayQrContainer}>
                  <Qr_Code
                    data={JSON.stringify({
                      ...payment_state,
                      logo: defaultCompany?.companyLogoUrl,
                    })}
                    isBlurred={isRunning}
                  />

                  <App_Text
                    title="Scan QR Code to Pay"
                    style={scan_to_pay_styles.scanToPayText}
                  />
                </View>
              ) : null}
            </View>

            {payment_state?.status !== 'completed' &&
            payment_state?.status !== 'cancelled' ? (
              <View style={scan_to_pay_styles.optionContainer}>
                {payment_method_options.map((option, index) => (
                  <Action_Link_Card
                    key={index}
                    firstText={option.firsttext}
                    secondText={option.secondText}
                    icon={option.icon}
                    onPress={async () => {
                      pause();

                      if (option?.title === 'transfer') {
                        set_payment_indicator(true);

                        handle_get_pos_details();

                        return;
                      }

                      router.push({
                        pathname: option.route as any,
                        params: {
                          face_details: JSON.stringify({
                            ...defaultCompany,
                            ...payment_state,
                          }),
                        },
                      });

                      setTimeout(() => {
                        set_pause_time(true);
                      }, 400);
                    }}
                  />
                ))}
              </View>
            ) : null}

            <Payment_Detail_Card
              details={[
                ...payment_details(payment_state, description),
                ...(payment_state?.status === 'completed'
                  ? completed_details(payment_state)
                  : []),
              ]}
            />
          </View>
        }
        LowerContent={
          <Action_Buttons
            isRunning={isRunning}
            status={payment_state?.status}
            onRegenerate={() => handleRegenerate(regenerate_refetch)}
            onCancelOrDone={() => handle_cancel_payment_for_timer(pause)}
            onDone={() => {
              pause();

              queryClient.invalidateQueries({ queryKey: ['user_data'] });

              router.replace('/dashboard/tab_screen');
              router.dismissAll();
            }}
          />
        }
      />
    </Fragment>
  );
};

export default Scan_To_Pay_First_View;
