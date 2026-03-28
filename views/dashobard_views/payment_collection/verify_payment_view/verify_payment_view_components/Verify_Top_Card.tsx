import { View, StyleSheet } from "react-native";
import React from "react";
import App_Text from "@/components/ui/Text";
import Pin_Otp_Input from "@/components/ui/otp_inputs/Pin_Otp_Input";
import { COLORS } from "@/constants/Colors";

const Verify_Top_Card = () => {
  return (
    <View style={styles.innerContainer}>
      <View style={styles.textContainer}>
        <App_Text title="Enter Transaction PIN" style={styles.titleText} />
        <App_Text
          title="Please enter your 6-digit PIN to continue."
          style={styles.subtitleText}
        />
        <View style={styles.pinContainer}>
          <Pin_Otp_Input
            secureTextEntry={true}
            type="pin"
            styles={{ paddingVertical: 0 }}
          />
        </View>
      </View>
    </View>
  );
};

export default Verify_Top_Card;
const styles = StyleSheet.create({
  textContainer: {
    marginTop: 30,
    marginBottom: 25,
  },
  innerContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flex: 1,
  },
  titleText: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primaryBlack,
    textAlign: "left",
    marginBottom: 6,
  },
  subtitleText: {
    fontSize: 15,
    fontWeight: "400",
    color: COLORS.primaryBlack,
    textAlign: "left",
    opacity: 0.7,
    marginBottom: 20,
  },
  pinContainer: {
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: 5,
  },
});
