import { get_confirmation_container_styles } from '@/styles/components_styles/widget_styles/get_comfirmation_container_styles';
import { get_comfirmation_container_type } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';
import { Currency_Formatter } from './CurrencyFormatter';

const Get_Comfirmation_Container = ({
  Image_Icon,
  imageContainerStyle,
  Icon,
  iconWrapperStyle,
  amountAvailable,
  content,
  title,
  descriptiontitle,
  descriptionAmountStyle,
  containerStyle,
  descriptionStyle,
  sepertor,
  amount,
  symbol,
  disabled,
  onpress,
}: get_comfirmation_container_type) => {
  return (
    <TouchableOpacity
      onPress={onpress}
      disabled={disabled}
      style={[get_confirmation_container_styles.container, containerStyle]}
    >
      <View style={get_confirmation_container_styles.detailsContent}>
        <View
          style={[
            get_confirmation_container_styles.imageContainer,
            imageContainerStyle,
          ]}
        >
          <View style={{ width: 24, height: 25 }}>
            <Image_Icon />
          </View>
        </View>

        <View
          style={[
            get_confirmation_container_styles.description,
            descriptionStyle,
          ]}
        >
          <App_Text
            title={title}
            style={[
              get_confirmation_container_styles.descriptiontitle,
              descriptiontitle,
            ]}
          />

          {content && (
            <Text
              style={[
                get_confirmation_container_styles.descriptionAmount,
                descriptionAmountStyle,
              ]}
            >
              {content}
              {sepertor && (
                <Fragment>
                  <Currency_Formatter
                    value={amount}
                    currency={`${symbol || ''}`}
                    textStlyes={[
                      get_confirmation_container_styles.descriptionAmount,
                      descriptionAmountStyle,
                    ]}
                  />
                </Fragment>
              )}
              {amountAvailable && (
                <Text
                  style={get_confirmation_container_styles.descriptionChecker}
                >
                  {amountAvailable}
                </Text>
              )}
            </Text>
          )}
        </View>
      </View>

      <View style={iconWrapperStyle}>{Icon}</View>
    </TouchableOpacity>
  );
};

export default Get_Comfirmation_Container;
