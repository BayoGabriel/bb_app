import CONSTANT from '@/constants/contants';
import { sign_up_storage_async } from '@/constants/data/auth_data/sign_up_storage_async';
import {
  get_animated_color_style,
  get_arrow_animation_style,
  get_button_animation_style,
  get_text_animation_style,
} from '@/helper_functions/outer_helper_function/on_boarding_helper_function';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { custom_buttom_styles } from '@/styles/components_styles/ui_styles/Buton_styles/custom_button_styles';
import { custom_button_type } from '@/types/outter_types';
import { router } from 'expo-router';
import React, { memo } from 'react';
import { TouchableOpacity, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

const Custom_Button = ({
  flatListRef,
  flatListIndex,
  dataLength,
  x,
}: custom_button_type) => {
  const { setItem } = Use_Local_Storage(CONSTANT.BOLD_APP_LOCAL_STORAGE);

  const { width } = useWindowDimensions();

  const buttonAnimationStyle = get_button_animation_style(width);
  const arrowAnimationStyle = get_arrow_animation_style(
    flatListIndex,
    dataLength
  );
  const textAnimationStyle = get_text_animation_style();
  const animatedColor = get_animated_color_style();

  return (
    <TouchableOpacity
      onPress={async () => {
        if (flatListIndex.value < dataLength - 1) {
          flatListRef.current?.scrollToIndex({
            index: flatListIndex.value + 1,
          });
        } else {
          await setItem(sign_up_storage_async);

          router.replace('/auth/sign_up');
        }
      }}
    >
      <Animated.View
        style={[
          custom_buttom_styles.container,
          buttonAnimationStyle,
          animatedColor,
        ]}
      >
        <Animated.Text
          style={[custom_buttom_styles.textButton, textAnimationStyle]}
        >
          Get Started
        </Animated.Text>
        {/* <Animated.Image
          source={require("../../../assets/images/ArrowIcon.png")}
          style={[styles.arrow, arrowAnimationStyle]}
        /> */}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default memo(Custom_Button);
