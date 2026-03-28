import { Check_Success_Good, Edit2_Icon, Trash_Icon } from '@/assets';
import App_Text_Currency_Input_Field from '@/components/ui/App_Text_Currency_Input_Field';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { single_account_styles } from '@/styles/dashboard_styles/bulk_transfer_styles/single_account_styles';
import { single_account_type } from '@/types/components_types/ui_types';
import React, { Fragment } from 'react';
import { TouchableOpacity, View } from 'react-native';

const Single_Account = ({
  isEditing,
  get_account_id,
  id,
  number = '08078715534',
  name = 'Grace Kent',
  amount = '5,000,000',
  openDeleteModal,
  control,
  bank = 'United bank for Africa PLC',
  handle_select_account_for_edit,
  on_update_account,
  onChangeTextAmount,
  edit_amount,
}: single_account_type & { control: any }) => {
  return (
    <Fragment>
      <View style={single_account_styles.container}>
        <View>
          <Text_And_Loading_Text
            firstText={`${name?.slice(0, 16)}${name?.length > 15 ? '...' : ''}`}
            secondText={
              <View
                style={{
                  flexDirection: 'row',
                  gap: 2,
                  alignItems: 'flex-start',
                }}
              >
                <App_Text
                  title={number}
                  style={single_account_styles.firstTextStyleBold}
                />
                <View style={single_account_styles.line} />
                <App_Text
                  title={bank.length > 10 ? bank.slice(0, 10) + '...' : bank}
                  style={single_account_styles.firstTextStyle}
                />
              </View>
            }
            containerStyle={{
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 8,
            }}
            firstTextStyle={[overview_card_styles.firstTextIncomeStyle]}
            secondTextStyle={[
              overview_card_styles.secondTextIncomeStyle,
              single_account_styles.secondTextStyle,
            ]}
          />
        </View>

        <View>
          <Currency_Formatter
            value={amount}
            currency={`₦`}
            textStlyes={[single_account_styles.secondTextStyle]}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: 14 }}>
          <TouchableOpacity
            style={single_account_styles.iconContainer}
            onPress={handle_select_account_for_edit}
          >
            <Edit2_Icon />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={openDeleteModal}
            style={single_account_styles.iconContainer}
          >
            <Trash_Icon />
          </TouchableOpacity>
        </View>
      </View>

      {isEditing && get_account_id?.id === id && (
        <View
          style={[
            single_account_styles.editContainer,
            single_account_styles?.editContainer_margin,
          ]}
        >
          <App_Text_Currency_Input_Field
            value={edit_amount}
            handleChangeText={(x: string) => {
              onChangeTextAmount(x);
            }}
            keyboardType={'numeric'}
            title="Pay Amount"
            placehoder="100,000"
            pasted={true}
            Icon={Check_Success_Good}
            onPress={on_update_account}
          />
        </View>
      )}
    </Fragment>
  );
};

export default Single_Account;
