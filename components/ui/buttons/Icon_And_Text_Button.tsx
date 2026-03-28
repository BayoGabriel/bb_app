import { Plus_Funds } from "@/assets";
import { SIZES } from "@/constants/font_size";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
} from "react-native";
import App_Text from "../Text";
export interface Icon_And_Text_Button_Props {
    icon: React.ReactNode;
    title: string;
    iconSIze: number
    titleStyle: StyleProp<TextStyle>
    onPress: () => void
}
const Icon_And_Text_Button = ({icon = <Plus_Funds />, title = "Add Funds", iconSIze = 16, titleStyle, onPress}: Icon_And_Text_Button_Props) => {
  return (
    <TouchableOpacity onPress={onPress} style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
        <View style={{width: iconSIze, height: iconSIze}}>
        {icon}
        </View>
        <App_Text title={title} style={[titleStyle, styles.iconText]} />
    </TouchableOpacity>
  );
};

export default Icon_And_Text_Button;

const styles = StyleSheet.create({
  iconText: {
    fontSize: SIZES.xminiSmall,
    fontWeight: "500",
    textAlign: "center",
  },
});
