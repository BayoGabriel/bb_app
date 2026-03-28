import profile_view_model from '@/api/models/dashboard_model/profile_model/profile_view_model';
import Identity from '@/components/shared/Identity';
import Profile_Settings_Menu_List from '@/components/shared/ProfileSettingsMenuList';
import Logout_App from '@/components/ui/LogoutApp';
import { app_screen_context_data } from '@/contexts/context';
import { profile_global_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_global_styles';
import { profile_index_screen_style } from '@/styles/dashboard_styles/dashboard_profile_styles/profile_index_screen_styles';
import { user_profile_section_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import { get_image_uri } from '@/utils/get_image_uri';
import React from 'react';
import { View } from 'react-native';

const User_Profile_Section: React.FC<user_profile_section_props> = ({
  onVerifyPress,
  settingsMenuData,
  onSettingsItemPress,
}) => {
  const { userData, company, account, default_company } =
    app_screen_context_data();

  const { logoutRef } = profile_view_model();

  return (
    <View
      style={[
        profile_global_styles.mainProfileContainer,
        profile_index_screen_style.itemStyle,
      ]}
    >
      {/* User Identity Section */}
      <Identity
        text={`${
          userData?.firstName
            ? `${userData?.firstName} ${userData?.lastName}`
            : 'Anonymous'
        }`}
        imageUrl={
          company?.companyLogoUrl ? get_image_uri(company?.companyLogoUrl) : ''
        }
        tier={userData?.isVerified === true ? 3 : Number(account?.tier) + 1}
        tier_value={userData?.isVerified === true ? 1 : 0}
        imageStyleWrapper={profile_index_screen_style.imageStyleWrapper}
        profileImageStyle={profile_index_screen_style.profileImageIcon}
        numberStyle={profile_index_screen_style.profileTextAdv}
        sub_text={default_company?.accessLevel || '--'}
        on_verification={onVerifyPress}
      />

      {/* Profile Settings Menu */}
      <Profile_Settings_Menu_List
        data={settingsMenuData}
        onItemPress={onSettingsItemPress}
      />

      {/* Logout Component */}
      <Logout_App logoutModalRef={logoutRef} />
    </View>
  );
};

export default User_Profile_Section;
