import { View, Text } from 'react-native'
import React from 'react'
import Pass_Code_Otp_Input from '@/components/ui/otp_inputs/Pass_Code_Otp_Input'
import { OTP_Screen_Style } from '@/styles/auth_styles/otp_screen_style'
import Title_Content_Pair from '@/components/shared/Title_Content_Pair'
import { verify_pin_type } from '@/types/components_types/ui_types'


const Verify_Payment_Top_Container = ({pin}: verify_pin_type) => {
  return (
    <View style={{flexDirection: 'column', gap: 20}}>
        <Title_Content_Pair
            title={'Enter Transaction PIN'}
            content={'Please enter your 6-digit PIN to continue.'}
            titleStyle={OTP_Screen_Style.titleStyle}
            contentStyle={OTP_Screen_Style.desciptionTitle}
            gap={15}
        />
        <Pass_Code_Otp_Input
            code={pin}
            secureTextEntry={true}
            type="passcode"
        />
    </View>
  )
}

export default Verify_Payment_Top_Container