import business_details_management_model from '@/api/models/dashboard_model/business_management/business_details_management_model';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Business_Account_Highlighted_Value_Card from './business_account_details_components/Business_Account_Highlighted_Value_Card';
import Business_Account_Info_List from './business_account_details_components/Business_Account_Info_List';

const Business_Account_Detail_First_View = () => {
  const { account, on_copy } = business_details_management_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Account Information"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <View
              style={{
                backgroundColor: COLORS.white,
                paddingVertical: 24,
                paddingHorizontal: 24,
                marginTop: 16,
                borderWidth: 1,
                borderRadius: 12,
                borderColor: COLORS.VisionSubColor,
                gap: 32,
              }}
            >
              <Business_Account_Highlighted_Value_Card
                label="Boldswitch Virtual Account Number"
                value={account?.accountNumber}
                actionText="Copy"
                onActionPress={on_copy}
              />

              <Business_Account_Info_List
                items={[
                  { label: 'Bank Name', value: account?.bankName },
                  { label: 'Account Name', value: account?.accountName },
                  {
                    label: 'Bank Verification Number',
                    value: account?.bankCode,
                  },
                ]}
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Business_Account_Detail_First_View;
