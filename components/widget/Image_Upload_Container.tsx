import { Image_Logo_Icon } from '@/assets';
import { image_upload_container_styles } from '@/styles/components_styles/widget_styles/image_upload_container_styles';
import { image_upload_container_type } from '@/types/general_types/general_type';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';

const Image_Upload_Container = ({
  containerWrapper,
  title,
  onPress,
  image,
  hasSubText = false,
  subText,
  uploadIconAndTextContainer,
}: image_upload_container_type) => {
  return (
    <Pressable
      onPress={onPress}
      style={[image_upload_container_styles.container, containerWrapper]}
    >
      {image && (
        <Image
          source={{ uri: image }}
          resizeMode="cover"
          style={image_upload_container_styles.imageUpload}
        />
      )}

      {!image && (
        <View style={image_upload_container_styles.contentWrapper}>
          <View
            style={[
              image_upload_container_styles.uploadIconAndTextContainer,
              uploadIconAndTextContainer,
            ]}
          >
            <View style={image_upload_container_styles.imageContainer}>
              <Image_Logo_Icon />
            </View>
            <View>
              <Text style={image_upload_container_styles.fontState}>
                {title}
              </Text>
              {hasSubText && (
                <Text style={image_upload_container_styles.subTextStyles}>
                  {subText}
                </Text>
              )}
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
};

export default Image_Upload_Container;
