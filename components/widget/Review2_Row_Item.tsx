import { COLORS } from "@/constants/Colors";
import { row_item_props } from "@/types/components_types/ui_types";
import React from "react";
import { Text, View } from "react-native";
import { Currency_Formatter } from "./CurrencyFormatter";

const Review_Row_Item2: React.FC<row_item_props> = ({
  keyProp,
  title,
  state,
  currency,
  num,
  green,
  red,
  styles,
}) => {
  const textColor = green
    ? COLORS.turquoiseGreen
    : red
    ? COLORS.lightButtonBg
    : COLORS.steelBlue;

  const currencyTextColor = green
    ? COLORS.turquoiseGreen
    : red
    ? COLORS.lightButtonBg
    : COLORS.steelBlue;

  return (
    <View style={styles.row} key={keyProp}>
      {/* Title */}
      <View style={styles.titleWrapper}>
        <Text style={styles.titleText}>{title}</Text>
      </View>

      {/* Description */}
      <View style={styles.descriptionWrapper}>
        {num ? (
          <Currency_Formatter
            value={state || "0"}
            currency={currency ?? ""}
            textStlyes={[styles.descriptionText, { color: currencyTextColor }]}
          />
        ) : (
          <Text style={[styles.descriptionText, { color: textColor }]}>
            {state}
          </Text>
        )}
      </View>
    </View>
  );
};

export default Review_Row_Item2;
