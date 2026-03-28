import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { account_type_button_selected_props } from '@/types/dashboard_types/bank_type';
import React, { Fragment } from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Account_Type_Button_Selected = ({
  transfer_type_details,
  button_title,
  set_button_title,
  handle_reset_time,
}: account_type_button_selected_props) => {
  return (
    <Fragment>
      <View style={send_money_style.botton_container_wrapper}>
        {transfer_type_details?.map((item, key) => (
          <TouchableOpacity
            key={key}
            style={[
              send_money_style.botton_container,
              item?.title?.toLowerCase() === button_title?.toLowerCase()
                ? send_money_style.botton_container_selected
                : send_money_style.botton_container_unselected,
            ]}
            onPress={() => {
              set_button_title(item?.title);

              handle_reset_time?.();
            }}
          >
            <App_Text
              title={item?.title}
              style={[
                send_money_style.botton_container_text,
                item?.title?.toLowerCase() === button_title?.toLowerCase()
                  ? send_money_style.botton_container_text_selected
                  : send_money_style.botton_container_text_unselected,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </Fragment>
  );
};

export default Account_Type_Button_Selected;
