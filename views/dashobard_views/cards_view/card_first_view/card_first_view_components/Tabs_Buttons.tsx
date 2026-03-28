import { View } from "react-native";
import React from "react";
import { card_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/cards_styles";
import App_Button from "@/components/ui/buttons/Button";
import { COLORS } from "@/constants/Colors";
import cards_model from "@/api/models/dashboard_model/cards_model/cards_model";

const Tabs_Buttons = () => {
  const { activeTab, setActiveTab, tabs, openPhysicalCardModal } =
    cards_model();

  return (
    <View style={card_styles.btnContainer}>
      {tabs.map((tab: any) => {
        const isActive = activeTab === tab.key;

        const handlePress = () => {
          if (tab.key === "virtual") {
            setActiveTab("virtual");
          } else if (tab.key === "physical") {
            openPhysicalCardModal();
          }
        };

        return (
          <View style={card_styles.btn} key={tab.key}>
            <App_Button
              title={tab.label}
              onPress={() => {}}
              // onPress={handlePress}
              style={{
                backgroundColor: isActive ? COLORS.greyBlue : "transparent",
              }}
              borderColor={isActive ? COLORS.greyBlue : "transparent"}
              titleColor={isActive ? COLORS.skyBlueAccent : COLORS.charcoalGray}
              borderRadius={20}
              height={35}
            />
          </View>
        );
      })}
    </View>
  );
};

export default Tabs_Buttons;
