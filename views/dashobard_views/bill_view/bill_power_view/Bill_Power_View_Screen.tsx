import dashboard_bills_beneficary_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_list_model';
import dashboard_bills_power_model from '@/api/models/dashboard_model/dashboard_bills_model/dashobard_bill_power_model';
import Animation from '@/components/widget/Animation';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import Bill_Airtime_Banner from '../bill_airtime_view/bill_airtime_view_components/Bill_Airtime_Banner';
import Power_Purchase_Form from './bill_power_view_component/Power_Purchase_Form';

const Bill_Power_View_Screen = () => {
  const { height } = useWindowDimensions();

  const {
    benficiaryRemoveRef,
    radioButtons,
    selected_power_type_id,
    set_selected_power_type_id,
    power_number,
    selected_power,
    onBlur,
    handleInput,
    onFocus,
    power_loader,
    powerModalRef,
    loaderDataState,
    handle_submit_request,
    show_label,
    set_remove_beneficiary,
    handle_router_beneficiry_to_transfer,
  } = dashboard_bills_power_model();

  const { beneficiary_list, beneficiary_list_loader } =
    dashboard_bills_beneficary_list_model('bill', 'electricity-bill');

  return (
    <Fragment>
      <Body_Container
        navTitle={'Buy Power'}
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <Fragment>
            <Pressable onPress={() => onBlur()}>
              <Animation
                Component={
                  <View style={bill_airtime_styles.itemStyle}>
                    <Bill_Airtime_Banner />
                  </View>
                }
              />

              <Animation
                Component={
                  <View
                    style={[
                      bills_airtime_first_screen_styles.topContainer,
                      { height: height * 0.8 },
                    ]}
                  >
                    <Power_Purchase_Form
                      power_number={power_number}
                      handleInput={handleInput}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      isLoading={power_loader}
                      selected_power={selected_power}
                      powerDataRef={powerModalRef}
                      loaderDataState={loaderDataState}
                      handleSubmit={handle_submit_request}
                      show_label={show_label}
                      setSelectedId={set_selected_power_type_id}
                      selectedId={selected_power_type_id}
                      radioButtons={radioButtons}
                      set_remove_beneficiary={set_remove_beneficiary}
                      benficiaryRemoveRef={benficiaryRemoveRef}
                      beneficiary_list={beneficiary_list}
                      beneficiary_list_loader={beneficiary_list_loader}
                      handle_router_beneficiry_to_transfer={
                        handle_router_beneficiry_to_transfer
                      }
                    />
                  </View>
                }
              />
            </Pressable>
          </Fragment>
        }
      />
    </Fragment>
  );
};

export default Bill_Power_View_Screen;
