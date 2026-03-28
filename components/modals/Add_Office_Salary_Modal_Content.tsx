import { Check_Success_Good, Lemon_Avatar } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { boldswitch_transfer_tab_array } from '@/constants/data/dashboard_data/overview_data';
import { SIZES } from '@/constants/font_size';
import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import { add_member_type } from '@/types/components_types/widget_type';
import Bulk_Office_Toggle from '@/views/dashobard_views/send_money_view/bulk_transfer_view/bulk_payment_group_view.tsx/bulk_payment_group_view_components/Bulk_Office_Toggle';
import React from 'react';
import { Text, View } from 'react-native';
import { Progress_Bar_Loader } from '../loaders/Progress_Bar_Loader';
import { App_Tab } from '../shared/App_Tab';
import App_Text_Currency_Input_Field from '../ui/App_Text_Currency_Input_Field';
import App_Text_Input_Bottom_Sheet_Field from '../ui/App_Text_Input_Bottom_Sheet_Field';
import App_Button from '../ui/buttons/Button';
import Get_Banks_Label from '../ui/labels/Get_Banks_Label';
import Animation from '../widget/Animation';

const Add_Office_Salary_Modal_Content = ({
  submitOfficeSalary,
  bulkTo,
  bank,
  handleOpenBankModal,
  bank_list_loader,
  handleChangeText,
  transfer_resolvered_beneficiary,
  resovled_account_number,
  amount,
  onChangeTextAmount,
  loader,
  handle_toggle,
  transfer_indicator,
  handle_transfer_indicator,
  on_open_contact_list,
}: add_member_type) => {
  return (
    <View
      style={amount_bills_review_modal_builder_styles.ComponentExpressStyle}
    >
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ textAlign: 'center', color: '#101828', fontSize: 20 }}>
          Office Salary
        </Text>
        <View
          style={{
            height: 1,
            backgroundColor: '#EAECF0',
            marginVertical: 20,
            marginHorizontal: 12,
          }}
        ></View>

        <Bulk_Office_Toggle handle_toggle={handle_toggle} bulkTo={bulkTo} />

        <View style={{ gap: 34 }}>
          <View style={{ gap: 28 }}>
            <Animation
              Component={
                <View style={{ gap: 8, marginTop: 10 }}>
                  <View style={send_money_style.topAdvLevelContainerWrapper}>
                    {bulkTo && (
                      <App_Tab
                        tab_array={boldswitch_transfer_tab_array}
                        selection={transfer_indicator}
                        setSelection={(text: any) =>
                          handle_transfer_indicator(text)
                        }
                      />
                    )}

                    <View style={global_styles.width}>
                      <App_Text_Input_Bottom_Sheet_Field
                        value={resovled_account_number || ''}
                        handleChangeText={(x: string) => handleChangeText(x)}
                        keyboardType={'numeric'}
                        title="Account Number"
                        placehoder="Account Number"
                        maxLenght={
                          bulkTo
                            ? transfer_indicator?.toLowerCase() === 'personal'
                              ? 11
                              : 10
                            : 10
                        }
                        pasted={
                          bulkTo &&
                          transfer_indicator?.toLowerCase() === 'personal'
                        }
                        Icon={Lemon_Avatar}
                        canEdit={!loader}
                        onPress={on_open_contact_list}
                      />
                      {loader && <Progress_Bar_Loader />}
                    </View>
                  </View>

                  {transfer_resolvered_beneficiary?.accountName && (
                    <View
                      style={{
                        backgroundColor: '#EEFFDE',
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: 12,
                        paddingVertical: 8.5,
                        borderRadius: 100,
                        gap: 8,
                      }}
                    >
                      <View style={{ width: 20, height: 20 }}>
                        <Check_Success_Good />
                      </View>

                      <Text
                        style={{
                          fontSize: SIZES.small,
                          fontWeight: '500',
                          color: COLORS.midnightBlue,
                        }}
                      >
                        {`${transfer_resolvered_beneficiary?.accountName?.slice(
                          0,
                          38,
                        )}${
                          transfer_resolvered_beneficiary?.accountName?.length >
                          38
                            ? '...'
                            : ''
                        }` || ''}
                      </Text>
                    </View>
                  )}
                </View>
              }
            />

            {!bulkTo && (
              <View>
                <Get_Banks_Label
                  bank={bank}
                  setShowModal={handleOpenBankModal}
                  isLoading={bank_list_loader}
                />
              </View>
            )}
          </View>

          <View>
            <App_Text_Currency_Input_Field
              value={amount}
              handleChangeText={(x: string) => {
                onChangeTextAmount(x);
              }}
              keyboardType={'numeric'}
              title="Pay Amount"
              placehoder="100,000"
              onPress={() => {}}
              canEdit={!loader}
            />
          </View>
        </View>
      </View>

      <View style={send_money_style.button_bottom}>
        <App_Button
          title="Save"
          disable={!resovled_account_number || !amount}
          onPress={submitOfficeSalary}
        />
      </View>
    </View>
  );
};

export default Add_Office_Salary_Modal_Content;
