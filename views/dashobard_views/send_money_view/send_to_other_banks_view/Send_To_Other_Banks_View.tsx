import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import send_to_other_banks_model from '@/api/models/dashboard_model/send_money_model/send_to_other_banks_model';
import Send_Money_Label from '@/components/ui/labels/Send_Money_Label';
import Animation from '@/components/widget/Animation';
import CONSTANT from '@/constants/contants';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Account_Number_And_Get_Bank from './send_to_other_banks_view_components/Account_Number_And_Get_Bank';
import Beneficiary_And_Component from './send_to_other_banks_view_components/Beneficiary_And_Component';

const Send_To_Other_Banks_View = () => {
  const {
    account_name,
    account_number,
    benficiaryRemoveRef,
    set_remove_beneficiary,
    handle_router_beneficiry_to_transfer,
  } = send_to_other_banks_model();

  const { beneficiary_list_loader, beneficiary_list } =
    dashboard_beneficary_list_model('transfer', '');

  return (
    <Fragment>
      <Body_Container
        navTitle="Send to Bank"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={send_money_style.bodyContainer}
        contentStyleWrapper={send_money_style.bodyContentWrapper}
        children={
          <View style={send_money_style.itemStyle}>
            <View>
              <Animation
                Component={
                  <Send_Money_Label
                    title={`${account_name?.slice(0, 26)}${
                      account_name?.length > 26 ? '...' : ''
                    }`}
                    account={`Account: ${account_number}`}
                    containerWrapperImageWrapper={
                      send_money_style.containerOthersContent
                    }
                  />
                }
              />

              <Animation
                Component={
                  <View style={send_money_style.topContainer}>
                    <Account_Number_And_Get_Bank />
                  </View>
                }
              />

              <Animation
                Component={
                  <Beneficiary_And_Component
                    storageName={CONSTANT.RECENT_OTHER_BANK_CONTACT}
                    beneficiary_data={beneficiary_list?.slice(0, 3)}
                    benficiaryRemoveRef={benficiaryRemoveRef}
                    set_remove_beneficiary={set_remove_beneficiary}
                    beneficiary_list_loader={beneficiary_list_loader}
                    path={'transfer'}
                    onPress={handle_router_beneficiry_to_transfer}
                  />
                }
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Send_To_Other_Banks_View;
