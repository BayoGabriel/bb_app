import { View, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { Forward_Arrow } from '@/assets'
import Text_With_Icon from '@/components/widget/Text_With_Icon'
import App_Text from '@/components/ui/Text'
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles'
import { COLORS } from '@/constants/Colors'
import { SIZES } from '@/constants/font_size'
import { useRouter } from 'expo-router'

const Scan_To_Pay_First_View_Child = () => {
    const router = useRouter()
    const options = [
        { id: 1, label: 'Request Payment', url: 'Request_Payment' },
        { id: 2, label: 'Generate Invoice', url: 'Generate_Invoice' },
      ];
  return (
    <View style={scan_to_pay_styles.wrapper}>
        <App_Text
            title="Scan and Pay"
            style={scan_to_pay_styles.headerText}
        />
        <App_Text
            title="You can request payment or others can scan your QR code to pay."
            style={bulk_transfer_styles.topTitleStyle}
        />

        <View style={scan_to_pay_styles.optionsContainer}>
            {options.map(({ id, label, url }) => (
            <TouchableOpacity key={id} onPress={() => router.push(`/dashboard/payment_collection/scan_to_pay/${url}` as any)}>
                <Text_With_Icon
                text={label}
                containerStyle={scan_to_pay_styles.optionBox}
                textStyle={scan_to_pay_styles.optionText}
                Icon={<Forward_Arrow />}
                />
            </TouchableOpacity>
            ))}
        </View>
        </View>
  )
}

const scan_to_pay_styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    gap: 10,
    paddingHorizontal: SIZES.xlmxLarge,
    paddingVertical: SIZES.medium,
  },
  headerText: {
    fontSize: SIZES.xmedium,
    fontWeight: '700',
    color: COLORS.primaryBlack,
  },
  optionsContainer: {
    flexDirection: 'column',
    gap: 10,
  },
  optionBox: {
    padding: SIZES.xlmxLarge,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
    backgroundColor: COLORS.Secondary,
  },
  optionText: {
    fontSize: SIZES.medium,
    fontWeight: '500',
    color: COLORS.primaryBlack,
  },
});
  
export default Scan_To_Pay_First_View_Child