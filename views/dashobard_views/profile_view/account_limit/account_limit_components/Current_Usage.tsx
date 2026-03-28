import React from "react";
import { View } from "react-native";
import { COLORS } from "@/constants/Colors";
import format_currency from "@/utils/format_currency";
import Limit_Row from "./Limit_Row";

export type current_usage_type = {
  spentToday: number;
  unSpentToday: number;
};

const Current_Usage = ({ spentToday, unSpentToday }: current_usage_type) => {
  return (
    <>
      <View
        style={{
          height: 1,
          backgroundColor: COLORS.VisionSubColor,
          marginVertical: 5,
        }}
      />

      <Limit_Row
        label="Spent Today"
        value={format_currency(spentToday.toString())}
      />

      <Limit_Row
        label="Remaining Today"
        value={format_currency(unSpentToday.toString())}
        highlight
      />
    </>
  );
};

export default Current_Usage;
