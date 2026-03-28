import business_details_management_model from '@/api/models/dashboard_model/business_management/business_details_management_model';
import business_user_list_model from '@/api/models/dashboard_model/business_management/business_user_list_model';
import { Profile_Eclipse } from '@/assets';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { get_image_uri } from '@/utils/get_image_uri';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Action_Link_Card from '../../payment_collection/scan_to_pay_view/scan_to_pay_view_components/Link_To_Face_Pay';
import Business_Details_Account_Info_Card from './business_details_first_components/Business_Details_Account_Info_Card';
import Business_Details_Card from './business_details_first_components/Business_Details_Card';
import Business_Details_Profile_Card from './business_details_first_components/Business_Detals_Profile_Card';

const Business_Detail_First_View = () => {
  const { companyData, account, photoModalRef, on_copy } =
    business_details_management_model();

  const { handle_company_user } = business_user_list_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Business Details"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <Business_Details_Profile_Card
              companyName={companyData?.companyName}
              companyCategory={companyData?.companyCategory}
              on_change_pic={() => {
                photoModalRef.current?.expand();
              }}
              logo={companyData?.companyLogoUrl}
              src={
                companyData?.companyLogoUrl
                  ? get_image_uri(companyData?.companyLogoUrl)
                  : ''
              }
            />

            <Business_Details_Card
              category={companyData?.companyCategory}
              address={companyData?.companyAddress}
              description={companyData?.companyDescription}
            />

            <Business_Details_Account_Info_Card
              accountNumber={account?.accountNumber}
              bankName={account?.bankName}
              onCopyPress={on_copy}
              onAccountPress={() => {
                router.push({
                  pathname:
                    '/dashboard/profile/business_management/business_detail/Account_Detail',
                  params: {
                    company_data: JSON.stringify({ companyData, account }),
                  },
                });
              }}
            />

            <Action_Link_Card
              firstText={'Manage Users'}
              secondText={'Add, remove, and control user access.'}
              icon={
                <View style={{ width: 24, height: 24 }}>
                  <Profile_Eclipse />
                </View>
              }
              onPress={handle_company_user}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Business_Detail_First_View;
