import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { bank_account_card_styles } from '@/styles/dashboard_styles/payment_collection_styles/bank_Account_styles';
import { bank_account_card_types } from '@/types/components_types/widget_type';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { View } from 'react-native';

const Bank_Account_Card = ({
  account_number,
  bank_name,
  account_name,
  company_name,
  image,
  logo,
  bank_icon,
}: bank_account_card_types) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${company_name}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xxLarge
      : initials.length === 2
        ? SIZES.xLarge
        : SIZES.large; // for 3 or more letters

  return (
    <View style={bank_account_card_styles.mainContainer}>
      <Text_And_Loading_Text
        firstText="Collect with Bank Transfer"
        secondText="Get paid directly to your account."
        firstTextStyle={bank_account_card_styles.firstTextStyle}
        secondTextStyle={bank_account_card_styles.secondTextStyle}
      />
      <View style={bank_account_card_styles.bgContainer}>
        <Text_And_Loading_Text
          firstText="Account Number"
          secondText={account_number}
          firstTextStyle={{
            fontSize: SIZES.small,
            fontWeight: 400,
            color: COLORS.steelBlue,
          }}
          secondTextStyle={{
            fontSize: SIZES.xxLarge,
            fontWeight: 600,
            color: COLORS.primaryBlack,
          }}
        />
        <View style={bank_account_card_styles.flexView}>
          <Text_And_Loading_Text
            firstText="Bank Name"
            secondText={
              <View style={bank_account_card_styles.imageAndText}>
                <Image
                  source={bank_icon}
                  style={bank_account_card_styles.logo}
                />
                <App_Text
                  title={bank_name}
                  style={{
                    fontSize: SIZES.miniSmall,
                    fontWeight: 500,
                    color: COLORS.primaryBlack,
                  }}
                />
              </View>
            }
            firstTextStyle={{
              fontSize: SIZES.small,
              fontWeight: 400,
              color: COLORS.steelBlue,
            }}
            secondTextStyle={{
              fontSize: SIZES.xxLarge,
              fontWeight: 600,
              color: COLORS.primaryBlack,
            }}
          />
          <View style={bank_account_card_styles.dash} />
          <Text_And_Loading_Text
            firstText="Account Name"
            secondText={
              <View style={bank_account_card_styles.imageAndText}>
                {loader && (
                  <View style={indentity_styles.imageStyleWrapperLoading}>
                    <Skeleton
                      radius={'round'}
                      height={20}
                      width={20}
                      colorMode="light"
                    />
                  </View>
                )}

                {image ? (
                  <Image
                    source={logo}
                    transition={200}
                    style={bank_account_card_styles.logo}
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

                <App_Text
                  title={account_name}
                  // style={bank_account_card_styles.secondTextStyle}
                  style={{
                    fontSize: SIZES.miniSmall,
                    fontWeight: 500,
                    color: COLORS.primaryBlack,
                  }}
                />
              </View>
            }
            firstTextStyle={{
              fontSize: SIZES.small,
              fontWeight: 400,
              color: COLORS.steelBlue,
            }}
            secondTextStyle={bank_account_card_styles.secondTextStyle}
          />
        </View>
      </View>
    </View>
  );
};

export default Bank_Account_Card;
