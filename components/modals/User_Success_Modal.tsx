import { View } from 'react-native'
import React from 'react'
import App_Modal_Button from '../ui/buttons/Modal_Button'
import { Currency_Formatter } from '../widget/CurrencyFormatter'
import App_Text from '../ui/Text'
import { Success_Check } from '@/assets'
import { user_success_style } from '@/styles/dashboard_styles/payment_collection_styles/user_success_modal_style'

export interface user_success_modal_type {
    onPress?: () => void;
    amount?: number;
}
const User_Success_Modal = ({ onPress, amount }: user_success_modal_type) => {
  return (
    <View>
      <View style={user_success_style.firstRow}>
            <View style={user_success_style.iconStyle}>
                <Success_Check/>
            </View>
            <App_Text
              title="Transaction Successful"
              style={user_success_style.reviewStyle}
            />
            <App_Text
              title={`Your payment has been successfully\ncompleted`}
              style={user_success_style.desciptionStyle}
            />
          </View>

          <View>
            <Currency_Formatter
              value={amount}
              currency={``}
              textStlyes={user_success_style.amountStyle}
            />
          </View>

          <View style={{ width: '100%' }}>
            <App_Modal_Button title={'Done'} onPress={onPress} />
          </View>
    </View>
  )
}

export default User_Success_Modal

