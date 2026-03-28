import { View, StyleSheet } from 'react-native'
import React from 'react'
import App_Text from '@/components/ui/Text'
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter'
import { SIZES } from '@/constants/font_size'
import { COLORS } from '@/constants/Colors'

const Issuing_Fee = () => {
  return (
    <View style={styles.container}>
      <App_Text 
        title="Issuing Fee" 
        style={styles.firstTextStyle}
       />
      <Currency_Formatter
        value={2}
        currency={`₦`}
        textStlyes={[
            styles.secondTextStyle,
        ]}
      />
    </View>
  )
}

export default Issuing_Fee


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.frostWhiteBg,
        padding: SIZES.small,
        borderRadius: SIZES.small,
        width: '100%',
    },
    firstTextStyle: {
        fontSize: SIZES.small,
        fontWeight: 'bold',
        color: COLORS.greyBlue,
    },
    secondTextStyle: {
        fontSize: SIZES.small,
        fontWeight: 'bold',
        color: COLORS.greyBlue,
    },
})