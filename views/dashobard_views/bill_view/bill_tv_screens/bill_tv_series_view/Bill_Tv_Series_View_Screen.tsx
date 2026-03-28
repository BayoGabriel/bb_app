import dashboard_bills_beneficary_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_beneficiary_list_model';
import dashboard_bills_tv_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_tv_network_model';
import Animation from '@/components/widget/Animation';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import Bill_Airtime_Banner from '../../bill_airtime_view/bill_airtime_view_components/Bill_Airtime_Banner';
import Tv_Series_Purchase_Form from './bill_tv_series_view_components/Tv_Series_Purchase_Form';

const Bill_Tv_Series_View_Screen = () => {
  const { height } = useWindowDimensions();

  const {
    card_number,
    handleInput,
    onFocus,
    onBlur,
    tv_loader,
    selected_tv,
    tvDataRef,
    loaderDataState,
    handle_submit_request,
    show_label,
    params,
    set_remove_beneficiary,
    benficiaryRemoveRef,
    handle_router_beneficiry_to_transfer,
  } = dashboard_bills_tv_model();

  const { beneficiary_list, beneficiary_list_loader } =
    dashboard_bills_beneficary_list_model('bill', 'tv-subscription');

  return (
    <Fragment>
      <Body_Container
        navTitle={params?.title?.toUpperCase() || 'Tv'}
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
                    <Tv_Series_Purchase_Form
                      card_number={card_number}
                      handleInput={handleInput}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      isLoading={tv_loader}
                      selected_tv={selected_tv}
                      tvDataRef={tvDataRef}
                      loaderDataState={loaderDataState}
                      handleSubmit={handle_submit_request}
                      show_label={show_label}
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

export default Bill_Tv_Series_View_Screen;
