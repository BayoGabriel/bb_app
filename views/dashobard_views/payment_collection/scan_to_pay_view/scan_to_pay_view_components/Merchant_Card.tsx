import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { merchant_card_type } from '@/types/components_types/widget_type';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { View } from 'react-native';

const Merchant_Card = ({
  name,
  account,
  amount,
  order_Id,
  logo,
  custom,
  style,
  company_name,
  image = true,
}: merchant_card_type) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${company_name}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xxLarge
      : initials.length === 2
        ? SIZES.xLarge
        : SIZES.large; // for 3 or more letters

  return (
    <View style={[merchant_card_style.card, style]}>
      <View
        style={{
          flexDirection: custom ? 'column' : 'row',
          alignItems: 'center',
          gap: 10,
        }}
      >
        {image && loader && (
          <View style={indentity_styles.imageStyleWrapperLoading}>
            <Skeleton
              radius={'round'}
              height={40}
              width={40}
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
          <View style={manage_business_major_styles.topAdvMajorProfile}>
            <App_Text
              title={initials}
              style={[
                manage_business_major_styles.profilePicText,
                { fontSize },
              ]}
            />
          </View>
        )}

        <View style={merchant_card_style.textContainer}>
          <App_Text title={name} style={merchant_card_style.title} />
          <View style={merchant_card_style.headerRow1}>
            <App_Text
              title={'Boldswitch Account'}
              style={merchant_card_style.subtitle}
            />
            <View style={merchant_card_style.dot}></View>
            <App_Text title={account} style={merchant_card_style.subtitle} />
            <View style={merchant_card_style.dot}></View>
            <App_Text title={'NGN'} style={merchant_card_style.subtitle} />
          </View>
        </View>
      </View>

      <View style={merchant_card_style.paymentInfo}>
        <App_Text
          title="Total Amount to pay"
          style={merchant_card_style.amountLabel}
        />
        <Currency_Formatter
          value={amount}
          currency="₦"
          textStlyes={[merchant_card_style.amountValue]}
        />
        {!custom && (
          <View style={merchant_card_style.orderTag}>
            <App_Text
              title={`Order ID: ${order_Id}`}
              style={merchant_card_style.orderText}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default Merchant_Card;
