import dashboard_bills_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_model';
import dashboard_bills_data_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_data_network_model';
import Animation from '@/components/widget/Animation';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import Bill_Airtime_Banner from '../bill_airtime_view/bill_airtime_view_components/Bill_Airtime_Banner';
import Data_Purchase_Form from './bill_data_view_component/Data_Purchase_Form';

const Bill_Data_View_First_Screen = () => {
  const { getContacts } = useContacts();

  const {
    onFocus,
    onBlur,
    show_label,
    contactModalRef,
    phone_number,
    handleInput,
    airtime_loader,
    selected_network,
    networkRef,
  } = dashboard_bills_network_model('/open/bill/data');

  const {
    networkDataRef,
    selected_network_data,
    loaderDataState,
    handle_submit_request,
  } = dashboard_bills_data_network_model();

  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <Body_Container
        navTitle="Buy Data"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <Fragment>
            <Pressable onPress={onBlur}>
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
                    <Data_Purchase_Form
                      phone_number={phone_number}
                      handleInput={handleInput}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      isLoading={airtime_loader}
                      selectedNetwork={selected_network}
                      showLabel={show_label}
                      getContacts={getContacts}
                      contactModalRef={contactModalRef}
                      loaderDataState={loaderDataState}
                      selectedNetworkData={selected_network_data}
                      networkRef={networkRef}
                      networkDataRef={networkDataRef}
                      handleSubmit={handle_submit_request}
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

export default Bill_Data_View_First_Screen;
