import { Transaction_Success_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { transaction_modal_style_builder } from '@/styles/components_styles/modal_builder_styles/transaction_modal_style_builder_styles';
import { transact_success_interface } from '@/types/components_types/modal_type';
import format_currency from '@/utils/format_currency';
import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import App_Text from '../ui/Text';
import App_Button from '../ui/buttons/Button';

const Transaction_Success_Modal_Builder = ({
  amount,
  onPress,
  symbol,
  icon,
  descriptionText,
  hasTitle,
  title = 'Transaction Successful',
  rightButton = 'Done',
  Cancel_Modal_On_Press,
}: transact_success_interface) => {
  return (
    <Fragment>
      <View style={transaction_modal_style_builder.firstRow}>
        <View style={transaction_modal_style_builder.iconImageContainer}>
          <View style={transaction_modal_style_builder.iconStyle}>
            <Transaction_Success_Icon />
          </View>

          <View style={transaction_modal_style_builder.imageContainerStyle}>
            {icon}
          </View>
        </View>

        <App_Text
          title={`-${symbol}${format_currency(amount).slice(4)}`}
          style={transaction_modal_style_builder.amountStyle}
        />
      </View>
      <View style={transaction_modal_style_builder.descriptionContainer}>
        {hasTitle && (
          <App_Text
            title={title}
            style={transaction_modal_style_builder.description_title_Style}
          />
        )}

        <App_Text
          title={descriptionText}
          style={transaction_modal_style_builder.desciptionStyle}
        />
      </View>

      <View style={transaction_modal_style_builder.buttonWrapper}>
        <App_Button
          title="Receipt"
          style={{
            ...transaction_modal_style_builder.buttonContent,
            ...transaction_modal_style_builder.cancelButton,
          }}
          titleColor={COLORS.steelBlue}
          onPress={Cancel_Modal_On_Press}
        />

        <App_Button
          title={rightButton}
          style={transaction_modal_style_builder.buttonContent}
          onPress={onPress}
        />
      </View>
    </Fragment>
  );
};

export default Transaction_Success_Modal_Builder;

const styles = StyleSheet.create({});
