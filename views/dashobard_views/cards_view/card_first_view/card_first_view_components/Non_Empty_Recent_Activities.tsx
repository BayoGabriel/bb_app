import { StyleSheet, View } from 'react-native'
import React from 'react'
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text'
import { COLORS } from '@/constants/Colors'
import { SIZES } from '@/constants/font_size'
import { Recent_Icon } from '@/assets'

const Non_Empty_Recent_Activities = ({firstText, secondText, icon, icon2}: any) => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
      <View style={[styles.iconContainer, {width: 40, height: 40}]}><Recent_Icon/></View>
        <Text_And_Loading_Text
            firstText={firstText}
            secondText={secondText}
            containerStyle={{
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            }}
            text_label={true}
            firstTextStyle={[
            styles.firstTextStyle,
            ]}
            secondTextStyle={[
            styles.secondTextStyle,
            ]}
        />
      </View>
        <Text_And_Loading_Text
          firstText={icon}
          secondText={icon2}
          containerStyle={{
          flexDirection: 'column',
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          }}
          firstTextStyle={[
          styles.firstTextStyle,
          ]}
          secondTextStyle={[
          styles.secondTextStyle,
          ]}
        />
    </View>
  )
}

export default Non_Empty_Recent_Activities

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: COLORS.white,
        padding: 10,
        borderRadius: 20,
        gap: 10
    },
    iconContainer: {
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    firstTextStyle: {
        fontSize: SIZES.miniSmall,
        fontWeight: '500',
        color: COLORS.greyBlue,
    },
    secondTextStyle: {
        fontSize: SIZES.miniSmall,
        fontWeight: '400',
        color: COLORS.steelBlue,
    },
})