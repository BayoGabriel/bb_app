import business_management_model from '@/api/models/dashboard_model/business_management/business_management_model';
import { Big_Plus_Icon } from '@/assets';
import App_Button from '@/components/ui/buttons/Button';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { get_image_uri } from '@/utils/get_image_uri';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { Pressable, View } from 'react-native';
import User_Profile_Card from '../user_management/user_management_components/User_Profile_Card';
import { user_management_styles } from '../user_management/User_Management_View';
import Search_Input from './business_management_view_components/Search_Input';

const Business_Management_First_View = () => {
  const {
    companies,
    handle_search_users,
    search_query,
    search_users,
    handle_push_company,
  } = business_management_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Manage Business"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <Search_Input
              handle_search_users={handle_search_users}
              search_query={search_query}
            />

            {companies?.length <= 0 ||
            (search_query && search_users?.length <= 0) ? (
              <View style={user_management_styles.empty}>
                <App_Text
                  title="No users added yet"
                  style={user_management_styles.title}
                />
                <App_Button
                  title="Add User"
                  onPress={() => {
                    router.push(
                      '/dashboard/profile/profile_verification/profile_business_verification',
                    );
                  }}
                  titleColor={COLORS.RareBlue}
                  backgroundColor={COLORS.buttonFaintBGColor}
                />
              </View>
            ) : search_query ? (
              search_users?.map((item: any, index: number) => (
                <Pressable
                  key={index}
                  onPress={() => {
                    handle_push_company(item);
                  }}
                >
                  <User_Profile_Card
                    manage={true}
                    name={item.companyName}
                    role={item.accessLevel}
                    containerStyle={
                      item.isDefault ? user_management_styles.selected : {}
                    }
                    want_logo={true}
                    image={item?.companyLogoUrl}
                    logo={get_image_uri(item?.companyLogoUrl)}
                  />
                </Pressable>
              ))
            ) : (
              companies?.map((item: any, index: number) => (
                <Pressable
                  key={index}
                  onPress={() => {
                    handle_push_company(item);
                  }}
                >
                  <User_Profile_Card
                    manage={true}
                    name={item.companyName}
                    role={item.accessLevel}
                    containerStyle={
                      item.isDefault ? user_management_styles.selected : {}
                    }
                    want_logo={true}
                    image={item?.companyLogoUrl}
                    logo={get_image_uri(item?.companyLogoUrl)}
                  />
                </Pressable>
              ))
            )}
          </View>
        }
        LowerContent={
          <View>
            <Pressable
              onPress={() => {
                router.push(
                  '/dashboard/profile/profile_verification/profile_business_verification',
                );
              }}
              style={user_management_styles.btn}
            >
              <Big_Plus_Icon />
            </Pressable>
          </View>
        }
      />
    </Fragment>
  );
};

export default Business_Management_First_View;
