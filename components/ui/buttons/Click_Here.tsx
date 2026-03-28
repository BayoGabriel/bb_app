import { COLORS } from '@/constants/Colors';
import CONSTANT from '@/constants/contants';
import { logout_update_storage_and_navigate } from '@/helper_functions/auth_helper_function/logout_update_storage_and_navigate';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import global_styles from '@/styles/general_styles/global_style';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import App_Text from '../Text';

const Click_Here = () => {
  const { setItem, getItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE,
  );

  return (
    <View style={global_styles.textCenter}>
      <App_Text
        style={global_styles.descriptionText}
        title="Don’t have a Boldswitch business account?"
      />

      <Pressable
        onPress={() => {
          logout_update_storage_and_navigate(
            getItem,
            setItem,
            router,
            '/auth/sign_up',
            'signup',
          );
        }}
      >
        <App_Text
          style={[global_styles.descriptionText, { color: COLORS.Primary }]}
          title="Click here to sign up"
        />
      </Pressable>
    </View>
  );
};

export default Click_Here;
