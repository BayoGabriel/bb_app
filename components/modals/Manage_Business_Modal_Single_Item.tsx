import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { user_profile_styles } from '@/styles/dashboard_styles/business_management_styles/user_profile_style';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { manage_business_modal_single_type } from '@/types/components_types/widget_type';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';
import { Currency_Formatter } from '../widget/CurrencyFormatter';

interface ExtendedType extends manage_business_modal_single_type {
  isSelected?: boolean;
  onSelect?: () => void;
  container_style?: any;
  logo: any;
  image?: boolean;
}

const Manage_Business_Modal_Single_Item = ({
  number,
  name,
  balance,
  isSelected,
  onSelect,
  container_style,
  image,
  logo,
}: ExtendedType) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${name}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xlmxxmLarge
      : initials.length === 2
        ? SIZES.lxLarge
        : SIZES.large; // for 3 or more letters

  return (
    <TouchableOpacity
      onPress={onSelect}
      style={[
        user_profile_styles.container,
        styles.base,
        isSelected && styles.selected,
        container_style,
      ]}
      activeOpacity={0.8}
    >
      <View style={user_profile_styles.sub}>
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
            <View style={manage_business_major_styles.topAdvLevelMajorProfile}>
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

        {/* <View style={user_profile_styles.details_wrapper}> */}
        <Text_And_Loading_Text
          containerStyle={{
            alignItems: 'flex-start',
            height: '100%',
            gap: 4,
          }}
          firstText={name}
          secondText={number}
          firstTextStyle={user_profile_styles.firstText}
          secondTextStyle={user_profile_styles.secondText}
        />

        {/* <Currency_Formatter />
        </View> */}
      </View>

      <View
        style={{
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          height: '100%',
        }}
      >
        <Currency_Formatter value={balance} currency="₦" />
      </View>
    </TouchableOpacity>
  );
};

export default Manage_Business_Modal_Single_Item;

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
  },
  selected: {
    backgroundColor: COLORS.snowWhite,
    borderWidth: 0.3,
    borderColor: COLORS.RareBlue,
  },
});
