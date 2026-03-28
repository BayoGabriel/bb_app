import { Modal, StyleSheet, View } from "react-native";
import React from "react";
import App_Text from "../ui/Text";
import App_Button from "../ui/buttons/Button";
import { COLORS } from "@/constants/Colors";
import { SIZES } from "@/constants/font_size";
import { account_stateent_success_modal } from "@/types/components_types/modal_type";



const Account_Statement_Success_Modal = ({ visible, onClose }: account_stateent_success_modal) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={account_statement_modal_styles.overlay}>
        <View style={account_statement_modal_styles.modalContainer}>
          <App_Text
            title="Account statement request sent"
            style={account_statement_modal_styles.headerStyle}
          />
          <App_Text
            title="An email containing your account statement will be sent to you shortly"
            style={account_statement_modal_styles.contentStyle}
          />
          <App_Button title="OK" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
};

export const account_statement_modal_styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    alignItems: "center",
    gap: 20,
  },
  headerStyle: {
    fontSize: SIZES.medium,
    fontWeight: "600",
    color: COLORS.midnightBlue,
    textAlign: "center",
  },
  contentStyle: {
    fontSize: SIZES.small,
    fontWeight: "400",
    color: COLORS.lightBlack,
    textAlign: "center",
  },
});

export default Account_Statement_Success_Modal;
