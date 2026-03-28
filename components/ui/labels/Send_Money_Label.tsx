import send_money_top_label_style from '@/styles/dashboard_styles/send_money_top_label_style';
import { send_money_top_label_type } from '@/types/components_types/ui_types';
import React, { memo } from 'react';
import { View } from 'react-native';
import App_Text from '../Text';

const Send_Money_Top_Label = ({
  title = 'Jerp designs ltd',
  account = 'Account: 01234567890',
  containerWrapperImageWrapper,
  containerContent,
}: send_money_top_label_type) => {
  console.log(containerContent, 'containerContent__');
  return (
    <View style={send_money_top_label_style.container}>
      <View
        style={[send_money_top_label_style.containerContent, containerContent]}
      >
        <View style={send_money_top_label_style.containerWrapper}>
          <View
            style={[
              send_money_top_label_style.containerWrapperImageWrapper,
              containerWrapperImageWrapper,
            ]}
          >
            <App_Text
              title="Transfer From"
              style={send_money_top_label_style.containerWrapperTitle}
            />
          </View>

          <View style={{ gap: 2 }}>
            <App_Text
              title={title}
              style={send_money_top_label_style.nameTextStyle}
            />
            <App_Text
              title={account}
              style={send_money_top_label_style.accountNoStyle}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default memo(Send_Money_Top_Label);
