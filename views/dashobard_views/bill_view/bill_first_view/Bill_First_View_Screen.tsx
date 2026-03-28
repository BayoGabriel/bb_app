import Animation from '@/components/widget/Animation';
import { bill_screen_data } from '@/constants/data/dashboard_data/bills_first_page_data';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import {
  Bills_Info_Banner,
  Render_Bill_Screen_Items,
} from './bill_first_view_components/Bills_Index_Screen';

const Bill_First_View_Screen = () => {
  return (
    <Fragment>
      <Body_Container
        navTitle="Bill Payment"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <Fragment>
            <View style={bills_first_screen_styles.itemStyle}>
              <Animation Component={<Bills_Info_Banner />} />
              <Animation
                Component={<Render_Bill_Screen_Items data={bill_screen_data} />}
              />
            </View>
          </Fragment>
        }
      />
    </Fragment>
  );
};

export default Bill_First_View_Screen;
