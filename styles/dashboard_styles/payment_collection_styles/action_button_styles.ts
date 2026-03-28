import { StyleSheet } from "react-native";

export const action_buttons_styles = StyleSheet.create({
    row: {
      position: 'absolute',
      bottom: 20,
      left: 16,
      right: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    singleRow: {
      position: 'absolute',
      bottom: 20,
      left: 16,
      right: 16,
    },
    button: {
      width: '48%',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fullButton: {
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });