import { View, Text } from 'react-native'
import React from 'react'
import App_Image_With_Content from '@/components/widget/App_Image_With_Content'
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader'
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles'

const Send_Amount_Recipient_Account = () => {
  return (
    <View style={{backgroundColor: "#F8F8FA", marginHorizontal: "auto", padding: 10, width: "100%", paddingHorizontal: 20}}>
        <App_Image_With_Content
            textImage={true}
            icon={
            <Bank_Loader_Icon
                intialValue="ALAT by WEMA"
                flagIcon={set_amount_styles.topBankIconStyle}
            />
            }
            title={'Grace Kent'}
            contentDetailsTextOne={{fontSize: 14}}
            contentDetailsTextTwo={{fontSize: 10}}
            content={'GT Bank - 01233456789'}
        />
    </View>
  )
}

export default Send_Amount_Recipient_Account