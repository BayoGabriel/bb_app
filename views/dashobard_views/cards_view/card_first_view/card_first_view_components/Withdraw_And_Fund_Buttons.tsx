import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { router } from 'expo-router'
import cards_model from '@/api/models/dashboard_model/cards_model/cards_model'
import { COLORS } from '@/constants/Colors'
import { SIZES } from '@/constants/font_size'
import { Add_Funds, WIthdraw_Funds } from '@/assets'


const Withdraw_And_Fund_Buttons = () => {
    const {  } = cards_model()
    const card_data = [
        {
            icon: <Add_Funds/>,
            text: 'Fund Card',
            onPress: () => {router.push('/dashboard/cards/Fund_Card' as any)}
        },
        {
            icon: <WIthdraw_Funds/>,
            text: 'Withdraw',
            onPress: () => {router.push('/dashboard/cards/Withdraw_from_Card' as any)}
        },
    ]
  return (
    <View style={{flexDirection: "row", justifyContent: "space-between"}}>
      {card_data.map((item: any, index: number) => (
        <TouchableOpacity
          key={index}
          onPress={item.onPress}
          style={styles.button}
        >
            
          <View style={styles.icon}>{item.icon}</View>
          <Text style={styles.buttonText}>{item.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default Withdraw_And_Fund_Buttons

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
        width: '48%'
    },
    buttonText: {
        color: COLORS.greyBlue,
        fontSize: SIZES.xlmedium,
    },
    icon: {
        width: 40,
        height: 40,
    }
})