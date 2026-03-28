import { Lemon_Avatar, Profile_Icon } from '@/assets';
import CONSTANT from '@/constants/contants';
import { verify_bold_icon_props } from '@/types/components_types/widget_type';
import { Fragment } from 'react';
import { Image, View } from 'react-native';

export const Verify_Bold_Icon = ({ image, styles }: verify_bold_icon_props) => {
  return (
    <Fragment>
      {!image ? (
        <View style={{ width: 40, height: 40 }}>
          <Lemon_Avatar />
        </View>
      ) : (
        <Image
          source={{
            uri: `${CONSTANT.AMAZON_BUCKET}${image}`,
          }}
          style={styles}
        />
      )}
    </Fragment>
  );
};

export const Verify_Level_Bold_Icon = ({
  image,
  styles,
}: verify_bold_icon_props) => {
  return (
    <Fragment>
      {!image ? (
        <Profile_Icon />
      ) : (
        <Image
          source={{
            uri: `${CONSTANT.AMAZON_BUCKET}${image}`,
          }}
          style={styles}
        />
      )}
    </Fragment>
  );
};
