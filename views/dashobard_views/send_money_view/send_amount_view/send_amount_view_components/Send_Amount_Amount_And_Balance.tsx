import send_amount_model from '@/api/models/dashboard_model/send_money_model/send_amount_model';
import Balance_Currency_Component from '@/components/ui/Balance_Currency_Component';
import App_Text from '@/components/ui/Text';
import { set_payment_styles } from '@/styles/dashboard_styles/set_payment_styles';
import global_styles from '@/styles/general_styles/global_style';
import format_currency from '@/utils/format_currency';
import { TextInput, View } from 'react-native';
import { NumericFormat } from 'react-number-format';

const Send_Amount_Amount_And_Balance = () => {
  const { selectedCurrency, amount, balance } = send_amount_model();

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={global_styles.rowCenter}>
        {selectedCurrency.code === 'NGN' ? (
          <App_Text
            title="₦"
            style={[
              set_payment_styles.nairaStyle,
              parseFloat(amount) > 0
                ? set_payment_styles.selectedInputColor
                : set_payment_styles.selectedMuchInputColor,
            ]}
          />
        ) : (
          <App_Text title="$" style={set_payment_styles.nairaStyle} />
        )}

        <NumericFormat
          value={amount === '0' ? '0.00' : amount}
          displayType={'text'}
          decimalScale={2}
          thousandSeparator={true}
          renderText={(values) => (
            <TextInput
              style={[
                set_payment_styles.input,
                parseFloat(amount) > 0
                  ? set_payment_styles.selectedInputColor
                  : set_payment_styles.unselectedInputColor,
              ]}
              value={values}
              editable={false}
            />
          )}
        />
      </View>

      <Balance_Currency_Component
        currency={selectedCurrency.code === 'NGN' ? '₦' : '$'}
        currencyTitle={selectedCurrency.code}
        balance={`${selectedCurrency.code === 'NGN' ? '₦' : '$'}${
          balance ? format_currency(balance?.toString()).slice(4) : '0.00'
        }`}
      />
    </View>
  );
};

export default Send_Amount_Amount_And_Balance;
