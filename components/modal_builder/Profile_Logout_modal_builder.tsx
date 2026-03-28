import { COLORS } from '@/constants/Colors';
import { profile_logout_modal_builder } from '@/styles/components_styles/modal_builder_styles/profile_logout_modal_builder';
import { profile_Logout_modal_builder_type } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import App_Button from '../ui/buttons/Button';

const Profile_Logout_modal_builder = ({
  logoutRef,
  loaderMessage,
  handeLocalStorage,
}: profile_Logout_modal_builder_type) => {
  return (
    <Fragment>
      {/* <View style={profile_logout_modal_builder.container}> */}
      {/* Title of the logout prompt */}
      <App_Text
        title={'Log out'}
        style={profile_logout_modal_builder.titleStyle}
      />

      {/* Content wrapper for the description */}
      <View style={profile_logout_modal_builder.contentWrapper}>
        <App_Text
          title={'Are you sure you want to logout?'}
          style={profile_logout_modal_builder.contentTitle}
        />
      </View>

      {/* Button wrapper for "Cancel" and "Yes, Logout!" buttons */}
      <View style={profile_logout_modal_builder.buttonWrapper}>
        {/* "Cancel" button */}
        <App_Button
          title="Cancel"
          style={profile_logout_modal_builder.cancelButton}
          titleColor={COLORS.midnightBlue}
          onPress={() => logoutRef.current?.close()}
        />

        {/* "Yes, Logout!" button */}
        <App_Button
          indicator={true}
          title="Yes, Logout!"
          style={profile_logout_modal_builder.OkButton}
          loading={loaderMessage === 'loading'}
          onPress={handeLocalStorage}
        />
      </View>
      {/* </View> */}
    </Fragment>
  );
};

export default Profile_Logout_modal_builder;
