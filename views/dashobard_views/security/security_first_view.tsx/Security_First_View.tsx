import in_app_forgot_password_basic_user_data_model from '@/api/models/auth_model/auth_in_app_forgot_passord_models/in_app_forgot_password_basic_user_data_model';
import { Right_Arrow } from '@/assets';
import Lock_Icon from '@/assets/svgs/Lock_Icon';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SECURITY_SCREEN_DATA } from '@/constants/data/dashboard_data/security_data';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { router } from 'expo-router';
import { View } from 'moti';
import React, { Fragment } from 'react';
import { Pressable } from 'react-native';

const Security_First_View = () => {
  const { handle_form_submit } = in_app_forgot_password_basic_user_data_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Security"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View
            style={{
              padding: SIZES.xLarge,
              gap: SIZES.miniSmall,
              backgroundColor: COLORS.white,
            }}
          >
            {SECURITY_SCREEN_DATA.map((item, index) => (
              <Pressable
                key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  // backgroundColor: "blue",
                  height: 'auto',
                  borderBottomColor: COLORS.VisionSubColor,
                  borderBottomWidth: 1,
                  paddingVertical: SIZES.large,
                  backgroundColor: COLORS.white,
                  paddingHorizontal: SIZES.large,
                }}
                onPress={() => {
                  if (item?.name?.toLowerCase() === 'change passcode') {
                    handle_form_submit();
                    return;
                  }

                  router.push(item.route as any);
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  <View style={{ width: 25, height: 25 }}>
                    <Lock_Icon />
                  </View>
                  <App_Text
                    title={item.name}
                    style={{ fontWeight: 'normal', fontSize: SIZES.miniSmall }}
                  />
                </View>
                <View
                  style={{ width: SIZES.miniSmall, height: SIZES.miniSmall }}
                >
                  <Right_Arrow />
                </View>
              </Pressable>
            ))}
          </View>
        }
      />
    </Fragment>
  );
};

export default Security_First_View;
