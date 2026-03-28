import profile_email_verification_model from '@/api/models/dashboard_model/profile_model/profile_personal_verification_models/profile_email_verification_model';
import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import { COLORS } from '@/constants/Colors';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';

const Profile_Email_Verification_View_Screen = () => {
  const { handleFormSubmit, control, formState } =
    profile_email_verification_model();

  return (
    <Fragment>
      <Profile_Description_Wrapper
        navTitle="Verify Information"
        disable={!formState.isValid}
        buttonTitle={'Verify'}
        title="Please provide your email address"
        content="To enhance the security of your account, please furnish your Bank Verification Number."
        onPress={handleFormSubmit}
        Major_Main_Container_Style={{ backgroundColor: COLORS.white }}
        children={
          <View style={styles.containerStyle}>
            <App_Input_Text
              name={'email'}
              title="Email Address"
              keyboardType="email-address"
              placehoder="Email Address"
              control={control}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default Profile_Email_Verification_View_Screen;

const styles = StyleSheet.create({
  containerStyle: { gap: 28 },
  mainContainer: { marginBottom: 380 },
});
