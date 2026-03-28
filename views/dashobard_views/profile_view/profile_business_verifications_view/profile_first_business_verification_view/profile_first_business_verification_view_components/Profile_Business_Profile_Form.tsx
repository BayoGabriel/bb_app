import Custom_Modal_Selector from '@/components/ui/Custom_Modal_Selector';
import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import { COLORS } from '@/constants/Colors';
import { business_profile_form_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Profile_Business_Details_Form from './Profile_Business_Details_Form';

const Profile_Business_Profile_Form: React.FC<business_profile_form_props> = ({
  control,
  businessTypeModalRef,
  ownShareModalRef,
  businessCategoryModalRef,
  updateBusinessType,
  updateBusinessOwnership,
  updateBusinessCategory,
  businessRegDateModalRef,
  updateBusinessRegDate,
}) => {
  return (
    <View style={styles.containerStyle}>
      <App_Input_Text
        title="Business Name"
        placehoder="Business Name"
        control={control}
        name="companyName"
      />

      <Custom_Modal_Selector
        onPress={() => businessTypeModalRef.current?.expand()}
        topLabel="Business Type"
        title={updateBusinessType || 'Select business type'}
        menuTitleColor={{
          color:
            updateBusinessType !== '' ? COLORS.midnightBlue : COLORS.lightBlack,
        }}
      />

      {updateBusinessType && (
        <Profile_Business_Details_Form
          updateBusinessType={updateBusinessType}
          updateBusinessOwnership={updateBusinessOwnership}
          updateBusinessCategory={updateBusinessCategory}
          control={control}
          ownShareModalRef={ownShareModalRef}
          businessCategoryModalRef={businessCategoryModalRef}
          businessRegDateModalRef={businessRegDateModalRef}
          updateBusinessRegDate={updateBusinessRegDate}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: { gap: 28, marginBottom: 30 },
  mainContainer: { marginBottom: 380 },
});

export default Profile_Business_Profile_Form;
