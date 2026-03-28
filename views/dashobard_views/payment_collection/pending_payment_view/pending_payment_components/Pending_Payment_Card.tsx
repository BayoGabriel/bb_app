import { Right_Arrow } from '@/assets';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { get_image_uri } from '@/utils/get_image_uri';
import { get_initials } from '@/utils/get_initial';
import Icon_And_Text_And_Loading_Text from '@/views/dashobard_views/cards_view/card_first_view/card_first_view_components/Icon_And_Text_And_Loading_Text';
import { Image } from 'expo-image';
import moment from 'moment';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { View } from 'react-native';
import Pending_Payment_Double_Text from './Pending_Payment_Double_Text';

const Pending_Payment_Card = ({ data, default_company }: any) => {
  console.log(
    default_company,
    'default_company___default_company___default_company',
  );

  const [loader, setLoader] = useState(true);

  const image_uri = get_image_uri(default_company?.companyLogoUrl);

  const initials = get_initials(`${default_company?.companyName}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xmedium
      : initials.length === 2
        ? SIZES.medium
        : SIZES.miniSmall; // for 3 or more letters

  return (
    <View
      style={{
        backgroundColor: COLORS.white,
        borderRadius: SIZES.large,
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 14,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Icon_And_Text_And_Loading_Text
          firstText={'Order ID:'}
          secondText={
            data?.paymentReference
              ? `${data?.paymentReference?.slice(0, 16)}...`
              : ''
          }
          icon={
            <>
              {default_company?.companyLogoUrl && loader && (
                <View style={indentity_styles.imageWrapperStyleWrapperLoading}>
                  <Skeleton
                    radius={'round'}
                    height={40}
                    width={40}
                    colorMode="light"
                  />
                </View>
              )}

              {default_company?.companyLogoUrl ? (
                <Image
                  source={image_uri}
                  style={merchant_card_style.logoWrapper}
                  // placeholder={CHICKEN_REPUBLIC_LOGO}
                  transition={200}
                  onLoadEnd={() => setLoader(false)}
                />
              ) : (
                <View
                  style={
                    manage_business_major_styles.topAdvLevelUpMajorLevelWorkProfile
                  }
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
            </>
          }
        />

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <App_Text
            title={'View details'}
            style={{
              fontSize: SIZES.miniSmall,
              fontWeight: '600',
              color: COLORS.greyBlue,
            }}
          />

          <View style={{ width: 20, height: 20 }}>
            <Right_Arrow />
          </View>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <Currency_Formatter
          currency={'₦'}
          value={data?.amount}
          textStlyes={bulk_transfer_styles.amount_style}
        />

        <View style={{ gap: 9 }}>
          <Pending_Payment_Double_Text
            title={'Date'}
            value={moment(data?.created_at).format('DD-MM-YYYY • hh:mm')}
            value_styles={bulk_transfer_styles.date_style}
          />

          <Pending_Payment_Double_Text
            title={'Status'}
            value={'payment processing'}
          />
        </View>
      </View>
    </View>
  );
};

export default Pending_Payment_Card;
