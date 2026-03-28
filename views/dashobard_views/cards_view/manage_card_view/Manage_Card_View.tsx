import { Atm_Card, Contactless_Payment, Edit2_Icon, Forward_Arrow, Manage_Card, Security, Transaction_Limit_Icon } from "@/assets";
import Body_Container from "@/layouts/Body_Container";
import { bills_first_screen_styles } from "@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles";
import bulk_transfer_styles from "@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles";
import { router } from "expo-router";
import { FlatList, ScrollView, TouchableOpacity, View, StyleSheet } from "react-native";
import Two_Icons_Two_Texts from "../card_first_view/card_first_view_components/Two_Icons_Two_Texts";
import App_Toggle from "@/components/ui/buttons/App_Toggle";

const Manage_Card_View = () => {
  
  const cards_data = [
    {
        icon: <Transaction_Limit_Icon/>,
        icon2: <Edit2_Icon color="#7F808C"/>,
        firstText: 'Transaction Limit',
        secondText: 'Set your daily spending limit'
      },
      {
        icon: <Manage_Card/>,
        icon2: <Forward_Arrow/>,
        firstText: 'Manage Pin',
        secondText: 'Change your card pin'
      },
      {
        icon: <Atm_Card/>,
        icon2: <App_Toggle/>,
        firstText: 'Freeze Card',
      },
      {
        icon: <Atm_Card/>,
        icon2: <Forward_Arrow/>,
        firstText: 'Cancel Card',
      },
  ];
  return (
    <>
      <Body_Container
        navTitle="Manage Cards"
        MainContainer={bulk_transfer_styles.bodyContainer}
        contentStyleWrapper={bulk_transfer_styles.bodyContentWrapper}
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        children={
          <View style={styles.mainContainer}>
            <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, width: '100%', }}>
            {cards_data.map((item: any, index: number) => (
              <Two_Icons_Two_Texts
                key={index}
                firstText={item.firstText}
                secondText={item.secondText}
                icon={item.icon}
                icon2={item.icon2}
              />
            ))}
            </View>
          </View>
        }
      />
    </>
  );
};

export default Manage_Card_View;


const styles = StyleSheet.create({
    mainContainer: {
        gap: 20,
        paddingVertical: 20,
        paddingHorizontal: 20,
        width: '100%',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
})