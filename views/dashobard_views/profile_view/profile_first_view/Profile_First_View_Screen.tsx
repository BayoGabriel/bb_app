import {
  PROFILE_SCREEN_DATA,
  PROFILE_SCREEN_DATA_EMPLOYEE,
  PROFILE_UNVERIFIED_SCREEN_DATA,
} from '@/constants/data/dashboard_data/profile_data';
import { app_screen_context_data } from '@/contexts/context';
import Body_Container from '@/layouts/Body_Container';
import { profile_global_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_global_styles';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import User_Profile_Section from './profile_first_view_components/User_Profile_Section';

const Profile_First_View_Screen = () => {
  const { default_company, account, userData } = app_screen_context_data();

  return (
    <Fragment>
      <Body_Container
        navTitle="Profile"
        MainContainer={profile_global_styles.bodyMainContainer}
        contentStyleWrapper={profile_global_styles.bodyContentWrapper}
        remove_go_back={false}
        right_component={false}
        AppBarStyle={profile_global_styles.appBarStyle}
        children={
          <User_Profile_Section
            onVerifyPress={() => {
              router.push('/dashboard/profile/profile_verification');
            }}
            settingsMenuData={
              !userData?.isVerified || userData?.isVerified
                ? PROFILE_UNVERIFIED_SCREEN_DATA
                : account &&
                    default_company?.accessLevel?.toLowerCase() !== 'employee'
                  ? PROFILE_SCREEN_DATA
                  : PROFILE_SCREEN_DATA_EMPLOYEE
            }
            onSettingsItemPress={(route) => router.push(route as never)}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_First_View_Screen;
