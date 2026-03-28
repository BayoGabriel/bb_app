import { Cash_Back_Gift_Icon, Profile_Icon } from '@/assets';
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader';
import { Network_Loader_Icons } from '@/components/ui/Network_Icon_Loader';
import { Power_Loader_Icons } from '@/components/ui/Power_Icon_Loader';
import { Tv_Icon_Loader } from '@/components/ui/TvIconLoader';
import { resolveTransactionIcon } from '@/helper_functions/dashboard_helper_function/dashboard_transaction_helper_function/transaction_icon_resolver';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { merchant_card_style } from '@/styles/dashboard_styles/payment_collection_styles/merchant_card_style';
import { get_image_uri } from '@/utils/get_image_uri';
import { Image as Image_Uri } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

const Transaction_Icon_State = ({ item }: { item: any }) => {
  const icon = resolveTransactionIcon(item);

  switch (icon.type) {
    case 'image':
      return icon?.label !== 'default' ? (
        <Image source={{ uri: icon.image }} style={styles.image} />
      ) : (
        <Profile_Icon />
      );

    case 'bank':
      return (
        <Bank_Loader_Icon intialValue={icon.label} flagIcon={styles.image} />
      );

    case 'network':
      return (
        <Network_Loader_Icons
          intialValue={icon.label}
          flagIcon={styles.image}
        />
      );

    case 'tv':
      return (
        <Tv_Icon_Loader intialValue={icon.label} flagIcon={styles.image} />
      );

    case 'power':
      return (
        <Power_Loader_Icons intialValue={icon.label} flagIcon={styles.image} />
      );

    case 'cashback':
    default:
      return <Cash_Back_Gift_Icon />;
  }
};

export default Transaction_Icon_State;

export const Pos_Transaction_Icon_State = ({
  item,
  default_company,
}: {
  item: any;
  default_company?: any;
}) => {
  const [loader, setLoader] = useState(true);

  const image_uri = get_image_uri(default_company?.companyLogoUrl);

  if (default_company?.companyLogoUrl) {
    return (
      <View style={styles.image}>
        {image_uri && loader && (
          <View style={indentity_styles.imageWrapperStyleWrapperLoading}>
            <Skeleton
              radius={'round'}
              height={'100%'}
              width={'100%'}
              colorMode="light"
            />
          </View>
        )}

        {image_uri && (
          <Image_Uri
            source={image_uri}
            style={merchant_card_style.logoWrapper}
            // placeholder={CHICKEN_REPUBLIC_LOGO}
            transition={200}
            onLoadEnd={() => setLoader(false)}
          />
        )}
      </View>
    );
  } else {
    return <Cash_Back_Gift_Icon />;
  }
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
});
