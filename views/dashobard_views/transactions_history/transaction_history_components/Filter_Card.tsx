import { StyleSheet} from "react-native";
import React, { memo } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import App_Clickable_Text_Icon_Wrapper from "./App_Clickable_Text_Icon_Wrapper";
import { filter_card_type } from "@/types/components_types/widget_type";



const Filter_Card = ({
  onPress,
  title,
  cardContainer,
  textStyle,
}: filter_card_type) => {
  return (
    <>
      <App_Clickable_Text_Icon_Wrapper
        text={title}
        Icon={
          <Ionicons
            name={"chevron-down-outline"}
            size={20}
            color={COLORS.darkText}
          />
        }
        textStyle={[styles.text, textStyle]}
        onPress={onPress}
        containerStyle={[styles.cardContainer, cardContainer]}
      />
    </>
  );
};

export default memo(Filter_Card);

const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    gap: 6,
    backgroundColor: COLORS.frostWhiteBg,
    borderRadius: 12,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontSize: SIZES.medium,
    color: COLORS.Primary,
    // lineHeight: 19.36,
    fontWeight: "400",
    textTransform: "capitalize",
  },
});
