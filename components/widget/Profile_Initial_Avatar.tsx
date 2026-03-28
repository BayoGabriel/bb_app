import { SIZES } from '@/constants/font_size';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { profile_initial_avatar_props } from '@/types/components_types/widget_type';
import { get_initials } from '@/utils/get_initial';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Profile_Initial_Avatar: React.FC<profile_initial_avatar_props> = ({
  value,
  onPress,
  subtitle = 'Tap to change',
  containerStyle,
  avatarStyle,
  textStyle,
  subtitleStyle,
  logo,
  src,
}) => {
  const [loader, setLoader] = useState(true);

  const initials = get_initials(`${value}`);

  const fontSize =
    initials.length === 1
      ? SIZES.xlmxxmLarge
      : initials.length === 2
        ? SIZES.lxLarge
        : SIZES.large; // for 3 or more letters

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[{ alignItems: 'center', gap: 3 }, containerStyle]}
    >
      <View style={avatarStyle}>
        {logo && loader && (
          <View style={indentity_styles.imageAdvStyleWrapperLoading}>
            <Skeleton
              radius={'round'}
              height={73}
              width={73}
              colorMode="light"
            />
          </View>
        )}

        {logo ? (
          <Image
            source={src}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 200,
            }}
            transition={200}
            onLoadEnd={() => setLoader(false)}
          />
        ) : (
          <App_Text title={initials} style={textStyle} />
        )}
      </View>

      {subtitle && <App_Text title={subtitle} style={subtitleStyle} />}
    </TouchableOpacity>
  );
};

export default Profile_Initial_Avatar;
