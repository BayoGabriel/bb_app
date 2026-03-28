import { Info_Icon } from '@/assets';
import App_Input from '@/components/ui/App_Input';
import App_Text_Input_Field from '@/components/ui/App_Text_Input_Field';
import App_Text from '@/components/ui/Text';
import { add_user_management_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/user_management_styles';
import React from 'react';
import { View } from 'react-native';

export interface invite_user_types {
  control: any;
}

const Invite_User_Inputs = ({ control }: invite_user_types) => {
  return (
    <View style={add_user_management_styles.container}>
      <App_Text
        title="Invite Users to Join Your Business"
        style={add_user_management_styles.title}
      />

      <View style={{ gap: 12 }}>
        <View style={{ gap: 24 }}>
          <App_Input
            placeholder="User Phone Number"
            secureTextField={false}
            marginTop={0}
            control={control}
            control_name="phoneNumber"
            // disabled={mutation.isPending}
            checkForSignUp={true}
            function_id={true}
          />

          <App_Text_Input_Field
            value={''}
            keyboardType={'default'}
            title="User Email"
            placehoder="User Email"
            pasted={false}
            control={control}
            control_name={'email'}
          />
        </View>

        <View style={add_user_management_styles.infoContainer}>
          <View style={add_user_management_styles.infoIconContainer}>
            <Info_Icon />
          </View>

          <App_Text
            title="Users will receive their invites via SMS and email."
            style={add_user_management_styles.description}
          />
        </View>
      </View>
    </View>
  );
};

export default Invite_User_Inputs;
