import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import send_to_bold_model from '@/api/models/dashboard_model/send_money_model/send_to_bold_model';
import App_Text_Input_Field from '@/components/ui/App_Text_Input_Field';
import Send_Money_Label from '@/components/ui/labels/Send_Money_Label';
import Account_Type_Button_Selected from '@/components/widget/Account_Type_Button_Selected';
import Animation from '@/components/widget/Animation';
import CONSTANT from '@/constants/contants';
import { transfer_type_details } from '@/constants/data/dashboard_data/dashboard_data';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Beneficiary_And_Component from '../send_to_other_banks_view/send_to_other_banks_view_components/Beneficiary_And_Component';
import Send_Bold_Contact from './send_to_bold_view_components/Send_Bold_Contact';

export default function Send_To_Bold_First_View() {
  const { getContacts } = useContacts();

  const {
    accountNum,
    handleInput,
    account_name,
    account_number,
    benficiaryRemoveRef,
    set_remove_beneficiary,
    button_title,
    set_button_title,
    handle_reset_time,
    contactModalRef,
    handle_router_beneficiry_to_transfer,
  } = send_to_bold_model();

  const { beneficiary_list_loader, beneficiary_list } =
    dashboard_beneficary_list_model('bold', '');

  return (
    <Fragment>
      <Body_Container
        navTitle="Send to Bold"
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
                      send_money_style.containerWrapperImageWrapper
                    }
                    containerContent={send_money_style.containerContent}
                  />
                }
              />

              <Animation
                Component={
                  <View style={send_money_style.topAdvContainer}>
                    <Account_Type_Button_Selected
                      transfer_type_details={transfer_type_details}
                      button_title={button_title}
                      set_button_title={set_button_title}
                      handle_reset_time={handle_reset_time}
                    />
                    <View style={[send_money_style.topContainer]}>
                      <View style={[global_styles.width]}>
                        <View style={{ gap: 8 }}>
                          <App_Text_Input_Field
                            value={accountNum}
                            handleChangeText={handleInput}
                            keyboardType={'numeric'}
                            title="Recipient  Account Number"
                            placehoder="Recipient  Account Number"
                            maxLenght={
                              button_title?.toLowerCase() === 'personal'
                                ? 11
                                : 10
                            }
                          />

                          {button_title?.toLowerCase() === 'personal' && (
                            <Send_Bold_Contact
                              onPress={() => {
                                getContacts();

                                contactModalRef?.current?.expand();
                              }}
                            />
                          )}
                        </View>
                      </View>
                    </View>
                  </View>
                }
              />

              <Beneficiary_And_Component
                storageName={CONSTANT.RECENT_BOLD_CONTACT}
                beneficiary_data={beneficiary_list?.slice(0, 3)}
                benficiaryRemoveRef={benficiaryRemoveRef}
                set_remove_beneficiary={set_remove_beneficiary}
                beneficiary_list_loader={beneficiary_list_loader}
                onPress={handle_router_beneficiry_to_transfer}
                path={'bold'}
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
}
