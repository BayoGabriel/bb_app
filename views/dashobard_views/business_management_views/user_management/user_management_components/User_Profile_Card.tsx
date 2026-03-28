import { Dots_Icon, Right_Arrow, User_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { user_profile_styles } from '@/styles/dashboard_styles/business_management_styles/user_profile_style';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

export interface user_profile_card_type {
  role: string;
  name: string;
  status?: string;
  manage?: boolean;
  handleOpenManageUserModal?: () => void;
  status_function?: boolean;
  containerStyle?: any;
  want_logo?: boolean;
  logo?: any;
  image?: boolean;
}
const User_Profile_Card = ({
  role,
  name,
  status,
  manage = false,
  handleOpenManageUserModal,
  status_function = false,
  containerStyle,
  want_logo = false,
  image,
  logo,
}: user_profile_card_type) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${name}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xlmxxmLarge
      : initials.length === 2
        ? SIZES.lxLarge
        : SIZES.large; // for 3 or more letters

  return (
    <View style={[user_profile_styles.container, containerStyle]}>
      <View style={user_profile_styles.sub}>
        {!want_logo ? (
          <View style={user_profile_styles.icon}>
            <User_Icon />
          </View>
        ) : (
          <View style={user_profile_styles.icon_wrapper}>
            {image && loader && (
              <View style={indentity_styles.imageAdvStyleWrapperLoading}>
                <Skeleton
                  radius={'round'}
                  height={46}
                  width={46}
                  colorMode="light"
                />
              </View>
            )}

            {image ? (
              <Image
                source={logo}
                style={merchant_card_style.logo}
                // placeholder={CHICKEN_REPUBLIC_LOGO}
                transition={200}
                onLoadEnd={() => setLoader(false)}
              />
            ) : (
              <View
                style={manage_business_major_styles.topAdvLevelMajorProfile}
              >
                <App_Text
                  title={initials}
                  style={[
                    manage_business_major_styles.profilePicText,
                    { fontSize },
                  ]}
                />
              </View>
            )}
          </View>
        )}

        <View
          style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}
        >
          <Text_And_Loading_Text
            firstText={name}
            secondText={role}
            firstTextStyle={user_profile_styles.firstText}
            secondTextStyle={user_profile_styles.secondText}
            containerStyle={{ gap: 5 }}
          />
          {status_function === true && (
            <App_Text title={status} style={user_profile_styles.status} />
          )}
        </View>
      </View>
      <Pressable
        style={user_profile_styles.icon2}
        onPress={handleOpenManageUserModal}
      >
        {manage ? <Right_Arrow /> : <Dots_Icon />}
      </Pressable>
    </View>
  );
};

export default User_Profile_Card;
