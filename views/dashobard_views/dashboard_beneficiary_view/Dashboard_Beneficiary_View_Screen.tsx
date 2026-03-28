import beneficiary_model from '@/api/models/dashboard_model/beneficiary_model';
import dashboard_beneficary_list_model from '@/api/models/dashboard_model/general_dashboard_model/dashboard_beneficiary_list_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import Beneficiaries from '@/components/widget/Beneficiaries';
import Segmented_Tabs from '@/components/widget/Segmented_Tabs';
import { beneficiary_tabs } from '@/constants/data/dashboard_data/bills_first_page_data';
import Body_Container from '@/layouts/Body_Container';
import beneficiary_styles from '@/styles/dashboard_styles/beneficiary_styles';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { Keyboard, Pressable } from 'react-native';

const Dashboard_Beneficiary_View_Screen = () => {
  const {
    handle_router_beneficiry_to_transfer,
    set_remove_beneficiary,
    benficiaryRemoveRef,
    beneficiary,
    set_beneficiary,
  } = beneficiary_model();

  const { beneficiary_list_loader, beneficiary_list, beneficiary_refetch } =
    dashboard_beneficary_list_model(beneficiary, '');

  return (
    <Fragment>
      <Body_Container
        navTitle="Beneficiary"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        scroll={false}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        contentStyleWrapper={{ paddingHorizontal: 20 }}
        children={
          <Pressable
            onPress={() => Keyboard.dismiss()}
            style={{ height: '100%' }}
          >
            <Segmented_Tabs
              tabs={beneficiary_tabs}
              selectedIndex={beneficiary}
              containerStyle={beneficiary_styles.topHeaderStyle}
              activeTabStyle={beneficiary_styles.headerNavState}
              inactiveTabStyle={beneficiary_styles.headerNav}
              textStyle={beneficiary_styles.textIn}
              onTabPress={(item) => {
                set_beneficiary(item?.value);

                setTimeout(() => {
                  beneficiary_refetch();
                }, 400);
                // setCategory(item.value);
              }}
            />

            {beneficiary_list_loader ? (
              <List_Skeleton_Loader count={3} height={70} />
            ) : (
              <Beneficiaries
                beneficiaryData={beneficiary_list}
                isLoading={false}
                onPressMethod={async (item: any) => {
                  await set_remove_beneficiary(item);

                  benficiaryRemoveRef.current?.expand();
                }}
                onPress={handle_router_beneficiry_to_transfer}
                search_state={true}
              />
            )}
          </Pressable>
        }
      />
    </Fragment>
  );
};

export default Dashboard_Beneficiary_View_Screen;
