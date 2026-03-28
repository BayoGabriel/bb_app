import { text_card_styles } from '@/styles/components_styles/ui_styles/text_card_styles';
import { get_comfirmation_container_type } from '@/types/components_types/ui_types';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const Text_Card = ({
  image,
  imageContainerStyle,
  Icon,
  imageStyle,
  iconWrapperStyle,
  amountAvailable,
  content,
  onpress,
  hasImage = true,
  title,
  descriptiontitle,
  descriptionAmountStyle,
  containerStyle,
  descriptionStyle,
  detailsContent,
  hasIcon = false,
}: get_comfirmation_container_type) => {
  const Image_Function = image;

  return (
    <TouchableOpacity
      onPress={onpress}
      style={[text_card_styles.container, containerStyle]}
    >
      <View style={[text_card_styles.detailsContent, detailsContent]}>
        {hasImage && (
          <View style={[text_card_styles.imageContainer, imageContainerStyle]}>
            <Image_Function />
          </View>
        )}

        <View style={[text_card_styles.description, descriptionStyle]}>
          <Text style={[text_card_styles.descriptiontitle, descriptiontitle]}>
            {title}
          </Text>
          {content && (
            <Text
              style={[
                text_card_styles.descriptionAmount,
                descriptionAmountStyle,
              ]}
            >
              {content}{' '}
              {amountAvailable && (
                <Text style={text_card_styles.descriptionChecker}>
                  {amountAvailable}
                </Text>
              )}
            </Text>
          )}
        </View>
        {hasIcon && <View style={iconWrapperStyle}>{Icon}</View>}
      </View>
    </TouchableOpacity>
  );
};

export default Text_Card;
