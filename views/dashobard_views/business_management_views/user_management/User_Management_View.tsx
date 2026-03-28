import user_management_model from '@/api/models/dashboard_model/business_management/user_management_model';
import { Big_Plus_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import App_Button from '@/components/ui/buttons/Button';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Search_Input from '../business_management_first_view/business_management_view_components/Search_Input';
import User_Profile_Card from './user_management_components/User_Profile_Card';

const User_Management_View = () => {
  const {
    search_query_user,
    search_company_user,
    handleOpenManageUserModal,
    handle_search_users,
    users,
    companyData,
    account,
    set_select_company_user,
  } = user_management_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Manage Users"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles?.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <Search_Input
              handle_search_users={handle_search_users}
              search_query={search_query_user}
            />

            {users?.length <= 0 ||
            (search_query_user && search_company_user?.length <= 0) ? (
              <View style={user_management_styles.empty}>
                <App_Text
                  title="No users added yet"
                  style={user_management_styles.title}
                />
                <App_Button
                  title="Add User"
                  onPress={() => {
                    router.push({
                      pathname:
                        '/dashboard/profile/business_management/user_management/Add_User',
                      params: {
                        company_users: JSON.stringify({
                          companyData,
                          account,
                        }),
                      },
                    });
                  }}
                  titleColor={COLORS.RareBlue}
                  backgroundColor={COLORS.buttonFaintBGColor}
                />
              </View>
            ) : search_query_user ? (
              search_company_user?.map((item: any, index: any) => (
                <User_Profile_Card
                  key={index}
                  name={item?.email}
                  role={item?.accessLevel}
                  status={item?.status}
                  status_function={true}
                  handleOpenManageUserModal={() => {
                    set_select_company_user(item);

                    handleOpenManageUserModal();
                  }}
                />
              ))
            ) : (
              users?.map((item: any, index: any) => (
                <User_Profile_Card
                  key={index}
                  name={item?.email}
                  role={item?.accessLevel}
                  status={item?.status}
                  status_function={true}
                  handleOpenManageUserModal={() => {
                    set_select_company_user(item);

                    handleOpenManageUserModal();
                  }}
                />
              ))
            )}
          </View>
        }
        LowerContent={
          <View>
            <Pressable
              onPress={() => {
                router.push({
                  pathname:
                    '/dashboard/profile/business_management/user_management/Add_User',
                  params: {
                    company_users: JSON.stringify({
                      companyData,
                      account,
                    }),
                  },
                });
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

export default User_Management_View;

export const user_management_styles = StyleSheet.create({
  btn: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: COLORS.primaryBlack,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  empty: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SIZES.small,
    width: '100%',
    marginVertical: 'auto',
    height: 500,
  },
  title: {
    fontSize: SIZES.miniSmall,
    fontWeight: 400,
    color: COLORS.coolGray,
  },

  selected: {
    backgroundColor: COLORS.snowWhite,
    borderWidth: 0.3,
    borderColor: COLORS.RareBlue,
  },
});
