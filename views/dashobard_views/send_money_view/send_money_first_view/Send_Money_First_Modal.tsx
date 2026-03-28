import dashboard_overview_model from "@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model";
import { B_LOGO, Bult_Transfer_Icon, Default_Bank_Icon } from "@/assets";
import Slide_From_Modal_Down_Modal from "@/components/modals/Slide_From_Modal_Down_Modal";
import Send_Money_Item from "@/components/widget/Send_Money_Item";
import { COLORS } from "@/constants/Colors";
import BottomSheet from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import React, { forwardRef } from "react";
import { StyleSheet, View } from "react-native";

const Send_Money_First_Modal = forwardRef<BottomSheet>((props, ref) => {
  const { handleCloseSendMoneyModalRef } = dashboard_overview_model();
  const data = [
    {
      title: "Send to Boldswitch",
      description: "Transfer to other Boldswitch users.",
      icon: B_LOGO,
      route: "send_money/Send_To_Bold",
      image: true,
    },
    {
      title: "Transfer to Other Banks",
      description: "Send money to other local banks.",
      icon: <Default_Bank_Icon backgroundColor={"#E6EDFD"} />,
      route: "send_money",
    },
    {
      title: "Bulk Transfer to Boldswitch",
      description: "Send money to multiple Boldswitch users.",
      icon: <Bult_Transfer_Icon />,
      route: "send_money/Send_Amount",
    },
  ];
  return (
    <View style={{ marginHorizontal: 20 }}>
      <Slide_From_Modal_Down_Modal
        ref={ref}
        size={["40%", "50%"]}
        indicator_slide="close"
      >
        <View style={styles.content}>
          {data.map((item, index) => {
            return (
              <Send_Money_Item
                key={index}
                icon={item.icon}
                title={item.title}
                image={item.image}
                tag={item.description}
                onPress={() => {
                  router.push(`/dashboard/${item.route}` as any);
                  handleCloseSendMoneyModalRef();
                }}
              />
            );
          })}
        </View>
      </Slide_From_Modal_Down_Modal>
    </View>
  );
});

export default Send_Money_First_Modal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.black,
  },
});
