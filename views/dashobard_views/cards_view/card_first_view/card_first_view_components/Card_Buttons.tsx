import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { router } from 'expo-router'
import cards_model from '@/api/models/dashboard_model/cards_model/cards_model'
import { COLORS } from '@/constants/Colors'
import { SIZES } from '@/constants/font_size'
import { Forward_Arrow } from '@/assets'


const Card_Buttons = () => {
    const { setShowCardDetails, showCardDetails } = cards_model()
    const card_data = [
        {
            icon: <Forward_Arrow/>,
            text: 'Show Card Details',
            onPress: () => {setShowCardDetails(!showCardDetails)},
            styles: styles.button
        },
        {
            icon: <Forward_Arrow/>,
            text: 'Manage Cards',
            onPress: () => {router.push('/dashboard/cards/Manage_Card' as any)},
            styles: styles.button1
        },
    ]
  return (
    <View style={{flexDirection: "row", justifyContent: "space-between"}}>
      {card_data.map((item: any, index: number) => (
        <TouchableOpacity
          key={index}
          onPress={item.onPress}
          style={item.styles}
        >
          <Text style={styles.buttonText}>{item.text}</Text>
          <View style={styles.icon}>{item.icon}</View>
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default Card_Buttons

const styles = StyleSheet.create({
    button: {
        padding: 10,
        borderRadius: 70,
        backgroundColor: COLORS.Secondary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        gap: 6,
        width: '60%'
    },
    button1: {
        padding: 10,
        borderRadius: 70,
        backgroundColor: COLORS.Secondary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        gap: 6,
        width: '40%'
    },
    buttonText: {
        color: COLORS.greyBlue,
        fontSize: SIZES.miniSmall,
    },
    icon: {
        width: 16,
        height: 16,
    }
})