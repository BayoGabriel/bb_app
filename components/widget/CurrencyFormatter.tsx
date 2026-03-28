import { custom_keyboard_input_styles } from '@/styles/components_styles/shared_styles/custom_keyboard_input_styles';
import {
  currency_formatter_type,
  number_formattered_pecentage_type,
} from '@/types/components_types/widget_type';
import React from 'react';
import { Text, TextInput } from 'react-native';
import { NumericFormat } from 'react-number-format';

export const Currency_Formatter = ({
  value,
  currency,
  textStlyes,
}: currency_formatter_type) => {
  return (
    <>
      <NumericFormat
        value={value}
        displayType={'text'}
        decimalScale={2}
        allowNegative={true}
        fixedDecimalScale={true}
        thousandSeparator={true}
        prefix={`${currency ? currency : ''}`}
        renderText={(formattedValue) => (
          <Text style={textStlyes}>{formattedValue}</Text>
        )}
      />
    </>
  );
};

export const Number_Formattered_Pecentage = ({
  value,
  symbol,
  textStlyes,
  decimal = 2,
}: number_formattered_pecentage_type) => {
  return (
    <>
      <NumericFormat
        value={value}
        displayType={'text'}
        decimalScale={decimal}
        allowNegative={true}
        fixedDecimalScale={true}
        thousandSeparator={true}
        suffix={`${symbol ? symbol : ''}`}
        renderText={(formattedValue) => (
          <Text style={textStlyes}>{formattedValue}</Text>
        )}
      />
    </>
  );
};

export const Inupt_Number_Formattered = ({
  value,
}: number_formattered_pecentage_type) => {
  return (
    <>
      <NumericFormat
        value={value === '0' ? '0.00' : value}
        displayType={'text'}
        decimalScale={2}
        thousandSeparator={true}
        renderText={(values: any) => (
          <TextInput
            style={[
              custom_keyboard_input_styles.input,
              parseFloat(values) > 0
                ? custom_keyboard_input_styles.selectedInputColor
                : custom_keyboard_input_styles.unselectedInputColor,
            ]}
            editable={false}
            value={values}
          />
        )}
      />
    </>
  );
};
