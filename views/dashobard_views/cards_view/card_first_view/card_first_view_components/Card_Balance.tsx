import { StyleSheet } from 'react-native'
import React from 'react'
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text'
import { COLORS } from '@/constants/Colors'
import { SIZES } from '@/constants/font_size'

const Card_Balance = () => {
  return (
    <Text_And_Loading_Text
      firstText="Available Balance"
      secondText="0"
      containerStyle={{
        width: '100%',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.Secondary,
        padding: 10,
        borderRadius: 70,
      }}
      text_label={false}
      firstTextStyle={{
        fontSize: SIZES.miniSmall,
        fontWeight: 500,
        color: COLORS.greyBlue,
        textAlign: 'center',
        width: '100%',
      }}
      secondTextStyle={{
        fontSize: SIZES.xLarge,
        fontWeight: 600,
        color: COLORS.primaryBlack,
        textAlign: 'center',
        width: '100%',
      }}
    />
  )
}

export default Card_Balance

const styles = StyleSheet.create({})