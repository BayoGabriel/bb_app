import transfer_payment_collection_model from '@/api/models/dashboard_model/collect_payment_model/transfer_payment_collection_model';
import { B_LOGO } from '@/assets';
import App_Button from '@/components/ui/buttons/Button';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { payment_details_card_styles } from '@/styles/dashboard_styles/payment_collection_styles/payment_detail_card_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { get_image_uri } from '@/utils/get_image_uri';
import moment from 'moment';
import { Fragment } from 'react';
import { View } from 'react-native';
import Merchant_Card from '../scan_to_pay_view/scan_to_pay_view_components/Merchant_Card';
import Payment_Detail_Card from '../scan_to_pay_view/scan_to_pay_view_components/Payment_Detail_Card';
import Bank_Account_Card from './bank_transfer_components/Bank_Account_Card';

const Bank_Transfer_View = () => {
  const { params, open_confirm_modal, default_company } =
    transfer_payment_collection_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Collect with Bank Transfer"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <Merchant_Card
              name={`${params?.accountName?.slice(0, 20)}${
                params?.accountName?.length > 20 ? '...' : ''
              }`}
              account={params?.accountNumber}
              amount={params?.amount}
              order_Id={
                params?.paymentReference
                  ? `${params?.paymentReference?.slice(0, 16)}...`
                  : 'ChR2829099021'
              }
              logo={get_image_uri(default_company?.companyLogoUrl)}
              image={default_company?.companyLogoUrl}
              company_name={default_company?.companyName}
              custom={false}
            />

            <Bank_Account_Card
              account_name={`${params?.accountName?.slice(0, 20)}${
                params?.accountName?.length > 20 ? '...' : ''
              }`}
              bank_name="Boldswitch"
              logo={get_image_uri(default_company?.companyLogoUrl)}
              company_name={default_company?.companyName}
              image={default_company?.companyLogoUrl}
              bank_icon={B_LOGO}
              account_number={params?.accountNumber}
            />

            <Payment_Detail_Card
              details={[
                {
                  label: 'Amount',
                  value: (
                    <Currency_Formatter
                      value={params?.amount}
                      currency="₦"
                      textStlyes={payment_details_card_styles.rightText}
                    />
                  ),
                },
                { label: 'Note', value: params?.description },
                {
                  label: 'Date/Time',
                  value: moment(params?.created_at).format(
                    'DD-MM-YYYY hh:mm:ss',
                  ),
                },
              ]}
            />
          </View>
        }
        LowerContent={
          <View>
            <App_Button
              title="Confirm Payment"
              onPress={open_confirm_modal}
              backgroundColor={COLORS.buttonFaintBGColor}
              titleColor={COLORS.greyBlue}
              style={{
                marginHorizontal: 'auto',
              }}
              width={'90%'}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Bank_Transfer_View;
