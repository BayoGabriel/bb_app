import React from "react";
import { Pressable, View } from "react-native";

const App_Toggle = ({
  toggle,
  updateToggle,
}: {
  toggle: boolean;
  updateToggle: () => void;
}) => {
  return (
    <Pressable
      style={{
        width: 45,
        height: 25,
        padding: 3,
        backgroundColor: !toggle ? "#F2F4F7" : "#101828",
        borderRadius: 100,
      }}
      onPress={updateToggle}
    >
      <View
        style={{
          height: "100%",
          width: 18,
          borderRadius: 100,
          backgroundColor: "#FFFFFF",
          shadowColor: "#1018280F",
          shadowOffset: {
            width: 15,
            height: 15,
          },
          marginLeft: toggle ? "auto" : 0,
          elevation: 15,
        }}
      ></View>
    </Pressable>
  );
};

export default App_Toggle;
