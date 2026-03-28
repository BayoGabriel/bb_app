import scan_to_pay_success_model from '@/api/models/dashboard_model/collect_payment_model/scan_and_pay_success_model';
import { Copy_Icon } from '@/assets';
import App_Button from '@/components/ui/buttons/Button';
import App_Text from '@/components/ui/Text';
import Text_With_Icon from '@/components/widget/Text_With_Icon';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { queryClient } from '@/lib/queryClient';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { success_screen_style } from '@/styles/dashboard_styles/payment_collection_styles/success_styles';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import { get_image_uri } from '@/utils/get_image_uri';
import { router } from 'expo-router';
import moment from 'moment';
import React from 'react';
import { Pressable, View } from 'react-native';
import Merchant_Card from '../scan_to_pay_view/scan_to_pay_view_components/Merchant_Card';
import Payment_Detail_Card from '../scan_to_pay_view/scan_to_pay_view_components/Payment_Detail_Card';
import Success_Mark from './success_view_components/Success_Mark';

const Scan_And_Pay_Success_View = () => {
  const { params, defaultCompany } = scan_to_pay_success_model();

  return (
    <View
      style={{
        padding: SIZES.small,
        backgroundColor: COLORS.snowWhite,
        minHeight: '100%',
        position: 'relative',
        height: '100%',
        flexDirection: 'column',
        gap: SIZES.large,
      }}
    >
      <Success_Mark />
      <Merchant_Card
        name={
          params?.companyName
            ? `${params?.companyName?.slice(0, 26)}${
                params?.companyName?.length > 26 ? '...' : ''
              }`
            : 'Chicken Republic, Karu'
        }
        company_name={defaultCompany?.companyName}
        account={params?.accountNumber}
        amount={params?.amount}
        order_Id={
          params?.paymentReference
            ? `${params?.paymentReference?.slice(0, 16)}...`
            : 'ChR2829099021'
        }
        logo={get_image_uri(defaultCompany?.companyLogoUrl)}
        image={defaultCompany?.companyLogoUrl}
        custom={false}
      />
      <View style={success_screen_style.flexColumn}>
        <App_Text title="Payment Details" style={success_screen_style.title2} />

        <Payment_Detail_Card
          details={[
            { label: "Payer's Name", value: params?.accountName },
            { label: 'Amount Paid', value: params?.amount, currency: true },
            { label: 'Payment Method', value: 'Boldswitch Transfer' },
            {
              label: 'Date/Time',
              value: moment(params?.created_at).format('DD-MM-YYYY hh:mm:ss'),
            },
            { label: 'Date/Time', value: params?.created_at },
            {
              label: 'Transaction ID',
              value: (
                <Text_With_Icon
                  text={`${params?.paymentReference?.slice(0, 16)}...`}
                  containerStyle={account_details_styles.container}
                  textStyle={account_details_styles.text}
                  Icon={
                    <Pressable
                      onPress={() => {
                        copy_to_clipboard(params?.paymentReference);
                        toast_ios_copied('copied');
                      }}
                      style={{ width: 20, height: 19 }}
                    >
                      <Copy_Icon />
                    </Pressable>
                  }
                />
              ),
            },
          ]}
        />
      </View>
      <View style={success_screen_style.bottomButton}>
        <App_Button
          title="Done"
          onPress={() => {
            queryClient.invalidateQueries({ queryKey: ['user_data'] });

            router.replace('/dashboard/tab_screen');
            router.dismissAll();
          }}
          titleColor={COLORS.primaryBlack}
          backgroundColor={COLORS.buttonFaintBGColor}
        />
      </View>
    </View>
  );
};

export default Scan_And_Pay_Success_View;
