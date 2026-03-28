import {
  get_circle_animation_style,
  get_lottie_animation_style,
} from '@/helper_functions/outer_helper_function/on_boarding_helper_function';
import { on_boarding_rending_item } from '@/styles/components_styles/widget_styles/rending_items_styles';
import { on_boarding_rending_items } from '@/types/outter_types';
import React from 'react';
import { Image, Text, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

const On_Boarding_Render_Item = ({
  index,
  x,
  item,
}: on_boarding_rending_items) => {
  const { width: SCREEN_WIDTH } = useWindowDimensions();

  const lottieAnimationStyle = get_lottie_animation_style(
    x,
    index,
    SCREEN_WIDTH
  );
  const circleAnimation = get_circle_animation_style(x, index, SCREEN_WIDTH);

  return (
    <View
      style={[on_boarding_rending_item.itemContainer, { width: SCREEN_WIDTH }]}
    >
      <View style={on_boarding_rending_item.circleContainer}>
        <Animated.View
          style={[
            {
              width: SCREEN_WIDTH,
              height: SCREEN_WIDTH,
              borderRadius: SCREEN_WIDTH / 2,
              backgroundColor: item.backgroundColor,
            },
            circleAnimation,
          ]}
        />
      </View>
      <Animated.View style={lottieAnimationStyle}>
        <Image source={item?.animation} style={{ width: 400, height: 400 }} />
      </Animated.View>
      <View>
        <Text style={on_boarding_rending_item.itemText}>
          <Text style={on_boarding_rending_item.itemText}>{item.text}</Text>
          <Text style={on_boarding_rending_item.itemTextSub}>
            {item.textSub}
          </Text>
        </Text>
        <Text style={on_boarding_rending_item.itemDescription}>
          {item.description}
        </Text>
      </View>
    </View>
  );
};

export default On_Boarding_Render_Item;
