import { Copy_Icon } from '@/assets';
import Icon_Button from '@/components/ui/buttons/Icon_Button';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import Text_With_Icon from '@/components/widget/Text_With_Icon';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { account_details_type } from '@/types/components_types/widget_type';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

const Account_Details = ({
  setModalCurrency,
  handlePress,
  src,
  name,
  amount,
  account_number,
  icon,
  image,
}: account_details_type) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${name}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xmedium
      : initials.length === 2
        ? SIZES.medium
        : SIZES.miniSmall; // for 3 or more letters

  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginTop: 15,
        elevation: 3,
        paddingHorizontal: 25,
      }}
    >
      <View style={account_details_styles.topStyle}>
        <View
          style={[
            account_details_styles.topStyle,
            {
              gap: 10,
              flexDirection: 'row',
              alignItems: 'center',
            },
          ]}
        >
          {/* <Image
            source={src}
            style={{ width: 28, height: 28, borderRadius: 6 }}
            resizeMode="contain"
          /> */}

          <View style={{ width: 28, height: 28, borderRadius: 6 }}>
            {image && loader && (
              <View style={indentity_styles.imageAdvLevelUpStyleWrapperLoading}>
                <Skeleton
                  radius={'round'}
                  height={30}
                  width={30}
                  colorMode="light"
                />
              </View>
            )}

            {image ? (
              <Image
                source={src}
                style={merchant_card_style.logo_level}
                // placeholder={CHICKEN_REPUBLIC_LOGO}
                transition={200}
                onLoadEnd={() => setLoader(false)}
              />
            ) : (
              <View
                style={manage_business_major_styles.topAdvLevelUpMajorProfile}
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

          <Icon_Button title={name} onPress={handlePress} icon={icon} />
        </View>

        <Text_With_Icon
          text={account_number}
          containerStyle={account_details_styles.container}
          textStyle={account_details_styles.text}
          Icon={
            <Pressable
              onPress={() => {
                copy_to_clipboard(account_number);
                toast_ios_copied('Copied');
              }}
              style={{ width: 20, height: 20 }}
            >
              <Copy_Icon />
            </Pressable>
          }
        />
      </View>

      <App_Text
        title="Available"
        style={{
          fontWeight: '400',
          fontSize: SIZES.small,
          color: COLORS.greyBlue,
          marginTop: 15,
        }}
      />

      <Currency_Formatter
        value={amount}
        currency="₦"
        textStlyes={account_details_styles.amountStyle}
      />
    </View>
  );
};

export default Account_Details;
