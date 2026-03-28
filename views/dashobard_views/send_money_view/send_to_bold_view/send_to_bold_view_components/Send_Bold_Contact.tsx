import App_Double_Edge from "@/components/widget/App_Double_Edge";
import { bills_airtime_first_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles";
import { contact_type } from "@/types/components_types/shared_types";
import React from "react";
import { View } from "react-native";

const Send_Bold_Contact = ({ onPress }: contact_type) => {
  return (
    <View style={bills_airtime_first_screen_styles.right_arrow_wrapper}>
      <View style={bills_airtime_first_screen_styles.right_arrow_container}>
        <App_Double_Edge title="Contacts" onPress={onPress} />
      </View>
    </View>
  );
};

export default Send_Bold_Contact;
