import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import { profile_bvn_form_fields } from '@/constants/data/dashboard_data/profile_bvn_form_fields';
import { bvn_verification_form_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const Profile_BVN_Verification_Form: React.FC<bvn_verification_form_props> = ({
  control,
}) => {
  return (
    <View style={styles.containerStyle}>
      {profile_bvn_form_fields.map((field) => (
        <App_Input_Text
          key={field.name}
          control={control}
          name={field.name}
          title={field.title}
          placehoder={field.placeholder}
          maxLength={field.maxLength}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: { gap: 28 },
  mainContainer: { marginBottom: 380 },
});

export default Profile_BVN_Verification_Form;
