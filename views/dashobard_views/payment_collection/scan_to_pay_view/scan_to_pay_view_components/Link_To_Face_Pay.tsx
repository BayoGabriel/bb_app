import { Forward_Arrow } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { action_link_type } from '@/types/components_types/widget_type';
import Two_Icons_Two_Texts from '@/views/dashobard_views/cards_view/card_first_view/card_first_view_components/Two_Icons_Two_Texts';
import React from 'react';
import { Pressable } from 'react-native';

const Action_Link_Card = ({
  firstText,
  secondText,
  icon,
  onPress,
}: action_link_type) => {
  return (
    <Pressable
      onPress={() => onPress()}
      style={({ pressed }) => [
        {
          backgroundColor: COLORS.white,
          padding: SIZES.xSmall,
          borderRadius: SIZES.small,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Two_Icons_Two_Texts
        firstText={firstText}
        secondText={secondText}
        icon={icon}
        icon2={<Forward_Arrow />}
      />
    </Pressable>
  );
};

export default Action_Link_Card;
