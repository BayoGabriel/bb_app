import dashboard_bills_tv_list_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_tv_list_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import App_Text from '@/components/ui/Text';
import Animation from '@/components/widget/Animation';
import Body_Container from '@/layouts/Body_Container';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import { bill_airtime_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Bill_Airtime_Banner from '../../bill_airtime_view/bill_airtime_view_components/Bill_Airtime_Banner';
import { Render_Bill_Tv_Screen_Items } from '../../bill_first_view/bill_first_view_components/Bills_Index_Screen';

const Bill_Tv_First_Screen_View_Screen = () => {
  const { height } = useWindowDimensions();

  const { tv_list, tv_loader } = dashboard_bills_tv_list_model();

  return (
    <Fragment>
      <Body_Container
        navTitle={'Tv'}
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <Fragment>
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
                  <View>
                    <App_Text
                      title="Select Service Provider"
                      style={
                        bills_airtime_first_screen_styles.selectServiceProviderStyle
                      }
                    />

                    {tv_loader ? (
                      <List_Skeleton_Loader count={5} height={40} />
                    ) : (
                      <View>
                        <Render_Bill_Tv_Screen_Items data={tv_list || []} />
                      </View>
                    )}
                  </View>
                </View>
              }
            />
          </Fragment>
        }
      />
    </Fragment>
  );
};

export default Bill_Tv_First_Screen_View_Screen;
