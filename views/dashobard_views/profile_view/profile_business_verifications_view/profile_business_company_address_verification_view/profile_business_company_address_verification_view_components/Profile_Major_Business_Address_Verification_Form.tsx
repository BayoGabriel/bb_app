import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import { profile_business_address_form_fields } from '@/constants/data/dashboard_data/profile_bvn_form_fields';
import { bvn_verification_form_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const ProfileMajorBusinessAddressVerificationForm: React.FC<
  bvn_verification_form_props
> = ({ control }) => {
  return (
    <View style={styles.container}>
      {profile_business_address_form_fields.map((field) => (
        <App_Input_Text
          key={field.name}
          control={control}
          name={field.name}
          title={field.title}
          placehoder={field.placeholder}
          keyboardType={field.keyboardType}
          canEdit={field.canEdit}
        />
      ))}
    </View>
  );
};

export default ProfileMajorBusinessAddressVerificationForm;

const styles = StyleSheet.create({
  container: {
    gap: 24,
  },
});
