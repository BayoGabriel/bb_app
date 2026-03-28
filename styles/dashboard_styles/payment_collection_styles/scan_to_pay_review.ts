import { COLORS } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const scan_to_pay_review_styles = StyleSheet.create({
    card: {
      backgroundColor: COLORS.white,
      padding: 16,
      marginVertical: 16,
      marginHorizontal: 16,
      borderRadius: 12,
      // height: 176,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logo: {
      width: 48,
      height: 48,
      marginRight: 12,
    },
    statusIcon: {
      width: 28,
      height: 28,
      marginRight: 12,
    },
    headerTextContainer: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#000',
    },
    subtitle: {
      fontSize: 14,
      color: '#666666',
    },
    paymentInfo: {
      marginTop: 20,
      alignItems: 'center',
    },
    amountLabel: {
      fontSize: 14,
      color: '#666',
      marginBottom: 4,
    },
    amountValue: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    orderIdTag: {
      backgroundColor: COLORS.snowWhite,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    orderIdText: {
      fontSize: 12,
      color: '#333',
    },
  
    // 2nd card
    statusCard: {
      height: 100,
      justifyContent: 'center',
    },
  
    // 3rd card
    detailsCard: {
      height: 97,
      justifyContent: 'center',
    },
    
    detailsCardAuto: {
      padding: 16,
      marginVertical: 16,
      marginHorizontal: 16,
      borderRadius: 12,
      backgroundColor: COLORS.white,
    },
    paymentDetailsHeader: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#000',
      marginBottom: 8,
    },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    leftText: {
      fontSize: 14,
      color: '#333',
      fontWeight: '500',
    },
    rightText: {
      fontSize: 14,
      color: '#000',
      fontWeight: 'bold',
      paddingBottom: 8,
    },
    failed_title: {
      color: '#FF4D4D',
    },
    successful_title: {
      color: COLORS.turquoiseGreen,
    },
  
    // Buttons
    buttonRow: {
      position: 'absolute',
      bottom: 20,
      left: 16,
      right: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    buttonRowSingle: {
      position: 'absolute',
      bottom: 20,
      left: 16,
      right: 16,
    },
    buttonHalf: {
      // width: '48%',
      // paddingVertical: 14,
      // borderRadius: 8,
      // alignItems: 'center',
      // justifyContent: 'center',
    },
    buttonBlack: {
      backgroundColor: COLORS.buttonFaintBGColor,
      color: '#00000',
    },
    buttonFull: {
      width: '100%',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: COLORS.buttonFaintBGColor,
    },
    buttonText: {
      color: '#101828',
      fontSize: 16,
      fontWeight: '600',
    },
    buttonOutline: {
      backgroundColor: '#101828',
      borderWidth: 1,
      borderColor: '#000',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonOutlineText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });