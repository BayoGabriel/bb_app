import dashboard_bills_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_model';
import Animation from '@/components/widget/Animation';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import Body_Container from '@/layouts/Body_Container';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { Pressable, View } from 'react-native';
import Bill_Airtime_Banner from './bill_airtime_view_components/Bill_Airtime_Banner';
import Bill_Airtime_Phone_Number_Contact_Section from './bill_airtime_view_components/Bill_Airtime_Phone_Number_Contact_Section';

const Bill_Airtime_View_First_Screen = () => {
  const { getContacts } = useContacts();

  const {
    airtime_loader,
    networkRef,
    selected_network,
    phone_number,
    handleInput,
    onFocus,
    onBlur,
    show_label,
    handle_route,
    contactModalRef,
  } = dashboard_bills_network_model('/open/bill/airtime');

  return (
    <Fragment>
      <Body_Container
        navTitle="Airtime Topup"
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
                  <Bill_Airtime_Phone_Number_Contact_Section
                    networkRef={networkRef}
                    selected_network={selected_network}
                    airtime_loader={airtime_loader}
                    phone_number={phone_number}
                    show_label={show_label}
                    getContacts={getContacts}
                    handleInput={handleInput}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    handle_route={handle_route}
                    contactModalRef={contactModalRef}
                  />
                }
              />
            </Pressable>
          </Fragment>
        }
      />
    </Fragment>
  );
};

export default Bill_Airtime_View_First_Screen;
