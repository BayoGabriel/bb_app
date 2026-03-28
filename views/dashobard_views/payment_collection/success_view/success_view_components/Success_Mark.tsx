import { View } from 'react-native'
import React from 'react'
import App_Text from '@/components/ui/Text'
import { Success_Check } from '@/assets'
import { success_screen_style } from '@/styles/dashboard_styles/payment_collection_styles/success_styles'

const Success_Mark = () => {
  return (
    <View style={success_screen_style.container}>
      <View style={{ width: 60, height: 60 }}>
        <Success_Check />
      </View>

      <App_Text
        title='Payment Successful'
        style={success_screen_style.title}
      />
    </View>
  )
}

export default Success_Mark
