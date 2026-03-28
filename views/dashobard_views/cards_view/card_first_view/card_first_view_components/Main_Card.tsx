import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import React from 'react'
import { COLORS } from '@/constants/Colors'
import { Copy_Icon, OPEN_CARD } from '@/assets'
import { SIZES } from '@/constants/font_size'
import Text_With_Icon from '@/components/widget/Text_With_Icon'
import { toast_ios_copied } from '@/utils/copy_library'
import App_Text from '@/components/ui/Text'

const Main_Card = () => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={OPEN_CARD} style={styles.image} />
      </View>
      <View style={[styles.flexCol, styles.textContainer]}>
      <View style={[styles.flexCol, {width: '100%', gap: 10}]}>
        <View style={styles.flexCol}>
            <App_Text
                title='Card Number'
                style={styles.labeText}
            />
            <Text_With_Icon
            text="2022 1900 2800 1234"
            containerStyle={styles.flexRow}
            textStyle={styles.textStyle}
            Icon={
                <Pressable
                onPress={() => toast_ios_copied('Copied')}
                style={{ width: 20, height: 19 }}
                >
                <Copy_Icon />
                </Pressable>
            }
            />
        </View>
        <View style={[styles.flexRow, {width: '100%', justifyContent: 'space-between'}]}>
            <View style={styles.flexCol}>
                <App_Text
                    title='Expiry Date'
                    style={styles.labeText}
                />
                <App_Text
                    title='12/25'
                    style={styles.textStyle}
                />
            </View>
            <View style={styles.flexCol}>
                <App_Text
                    title='CVV'
                    style={styles.labeText}
                />
                <App_Text
                    title='123'
                    style={styles.textStyle}
                />
            </View>
        </View>
      </View>
      <View style={[styles.flexCol, {width: '100%', gap: 5}]}>
        <App_Text
            title='Jerry Achika'
            style={styles.textStyle}
        />
        <App_Text
            title='123 Main St, San Francisco, CA, US 94105'
            style={styles.address}
        />
      </View>
      </View>
    </View>
  )
}

export default Main_Card

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: COLORS.buttonFaintBGColor,
        borderRadius: 20,
        // alignItems: 'center',
        justifyContent: 'flex-start',
        marginBottom: 20,
        flexDirection: 'row',
        height: 250,
    },
    imageContainer: {
        width: '30%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    labeText: {
        fontSize: SIZES.miniSmall,
        fontWeight: '500',
        color: COLORS.grey,
    },
    flexCol: {
        flexDirection: 'column',
    },
    flexRow: {
        flexDirection: 'row',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        borderRadius: 20,
    },
    textContainer: {
        padding: 20,
        height: '100%',
        width: '70%',
        // alignItems: 'center',
        justifyContent: 'space-between',
    },
    textStyle: {
        fontSize: SIZES.xlmedium,
        fontWeight: '500',
        color: COLORS.primaryBlack,
    },
    address: {
        fontSize: SIZES.miniSmall,
        fontWeight: '500',
        color: COLORS.primaryBlack,
    },
})