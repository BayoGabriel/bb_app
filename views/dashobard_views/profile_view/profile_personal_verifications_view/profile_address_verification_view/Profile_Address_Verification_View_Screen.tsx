import profile_address_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_address_verification_model';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import React, { Fragment } from 'react';
import { Platform, StyleSheet } from 'react-native';
import Profile_Address_Form from './profile_address_verification_view_component/Profile_Address_Verification_View_Form';

const Profile_Address_Verification_View_Screen = () => {
  const { formState, handleFormSubmit, control } =
    profile_address_verification_model();

  return (
    <Fragment>
      <Profile_Description_Wrapper
        mainContainer={styles.mainContainer}
        navTitle="Verify Address"
        buttonTitle="Verify"
        title="What is your address?"
        content="Please provide your address for verification, as it's necessary to ensure accuracy."
        disable={!formState?.isValid}
        onPress={handleFormSubmit}
        children={<Profile_Address_Form control={control} />}
      />
    </Fragment>
  );
};

export default Profile_Address_Verification_View_Screen;

const styles = StyleSheet.create({
  mainContainer: { marginBottom: Platform.OS === 'android' ? 100 : 100 },
});
