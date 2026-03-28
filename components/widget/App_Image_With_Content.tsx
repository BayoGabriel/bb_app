import { app_image_with_content_styles } from '@/styles/components_styles/widget_styles/app_image_with_content_styles';
import { app_image_with_content_type } from '@/types/components_types/widget_type';
import React from 'react';
import { Image, View } from 'react-native';
import App_Text from '../ui/Text';

const App_Image_With_Content = ({
  image,
  title,
  content,
  contentDetails,
  contentDetailsWrapper,
  contentDetailsImage,
  contentDetailsTextContainer,
  contentDetailsTextOne,
  contentDetailsTextTwo,
  textImage = false,
  icon,
}: app_image_with_content_type) => {
  return (
    <View
      style={[app_image_with_content_styles.contentDetails, contentDetails]}
    >
      <View
        style={[
          app_image_with_content_styles.contentDetailsWrapper,
          contentDetailsWrapper,
        ]}
      >
        {textImage ? (
          <>{icon}</>
        ) : (
          <Image
            source={image}
            style={[
              app_image_with_content_styles.contentDetailsImage,
              contentDetailsImage,
            ]}
          />
        )}

        <View
          style={[
            app_image_with_content_styles.contentDetailsTextContainer,
            contentDetailsTextContainer,
          ]}
        >
          <App_Text
            title={title}
            style={[
              app_image_with_content_styles.contentDetailsTextOne,
              contentDetailsTextOne,
            ]}
          />

          <App_Text
            title={content}
            style={[
              app_image_with_content_styles.contentDetailsTextTwo,
              contentDetailsTextTwo,
            ]}
          />
        </View>
      </View>
    </View>
  );
};

export default App_Image_With_Content;
