import { Tv_Icon_Loader } from '@/components/ui/TvIconLoader';
import Image_And_Text_And_Icon from '@/components/widget/Image_And_Text_And_Icon';
import Text_Banner from '@/components/widget/Text_Banner';
import { COLORS } from '@/constants/Colors';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import {
  bills_Info_banner_props,
  render_bill_screen_items_props,
  render_bill_tv_screen_items_props,
} from '@/types/dashboard_types/bills_view_types';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export const Bills_Info_Banner: React.FC<bills_Info_banner_props> = ({
  backgroundColor = COLORS.billsBanner,
  titleColor = COLORS.black,
  leadingIcon = true,
  leadingIconBackgroundColor = COLORS.backgroundDarkColor,
  justifyContentOff = false,
  containerStyle,
}) => {
  return (
    <View style={[bills_first_screen_styles.topContainer, containerStyle]}>
      <View style={global_styles.width}>
        <Text_Banner
          containerBackgroundColor={backgroundColor}
          justifyContentOff={justifyContentOff}
          leadingIcon={leadingIcon}
          title={'When you pay for bills on Bold'}
          titleColor={titleColor}
          leadingIconBackgroundColor={leadingIconBackgroundColor}
          desciption={'2% Cashback'}
        />
      </View>
    </View>
  );
};

export const Render_Bill_Screen_Items: React.FC<
  render_bill_screen_items_props
> = ({ data }) => {
  return (
    <View style={bills_first_screen_styles.topContainer}>
      <View style={global_styles.width}>
        {data.map((item, index) => (
          <Image_And_Text_And_Icon
            key={index}
            index={index}
            Icon={item.icon}
            name={item.name}
            onPress={item.route}
          />
        ))}
      </View>
    </View>
  );
};

export const Render_Bill_Tv_Screen_Items: React.FC<
  render_bill_tv_screen_items_props
> = ({ data }) => {
  return (
    <View style={bills_first_screen_styles.topContainer}>
      <View style={global_styles.width}>
        {data?.map((item, index) => (
          <Image_And_Text_And_Icon
            key={index}
            index={index}
            Icon={<Tv_Icon_Loader intialValue={item?.title?.toLowerCase()} />}
            icon={true}
            name={item.title}
            onPress={() =>
              router.push({
                pathname: '/dashboard/bills/tv_bills/Tv_Series',
                params: { tv: JSON.stringify(item) },
              })
            }
          />
        ))}
      </View>
    </View>
  );
};
