import { Profile_Icon } from '@/assets';
import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { profile_image_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

const Profile_Image: React.FC<profile_image_props> = ({
  imageUrl,
  loading = false,
  imageStyleWrapper,
  profileImageStyle,
}) => {
  const [loader, setLoader] = useState(true);

  return (
    <View style={[indentity_styles.imageStyleWrapper, imageStyleWrapper]}>
      {imageUrl ? (
        <>
          {loader && (
            <View style={indentity_styles.imageStyleWrapperLoading}>
              <Skeleton
                radius={'round'}
                height={78}
                width={78}
                colorMode="light"
              />
            </View>
          )}

          <Image
            source={imageUrl}
            style={[indentity_styles.imageStyle, profileImageStyle]}
            transition={200}
            onLoadEnd={() => setLoader(false)}
          />
        </>
      ) : (
        <View style={{ width: moderateScale(50), height: moderateScale(50) }}>
          <Profile_Icon />
        </View>
      )}
    </View>
  );
};

export default Profile_Image;
