import App_Text from '@/components/ui/Text';
import { transaction_receipt_styles } from '@/styles/dashboard_styles/transaction_history_styles/transaction_receipt_styles';
import { children_node } from '@/types/general_types/general_type';
import { Text, View } from 'react-native';

const Reciept_Wrapper = ({ children }: children_node) => {
  return (
    <View style={transaction_receipt_styles.container}>
      <View style={transaction_receipt_styles.containerWrapper}>
        <View style={transaction_receipt_styles.containerTop}>
          <View style={{ width: 130 }}>
            {/* <Image
              source={IMAGES.TextualBoldSwitch}
              style={transaction_receipt_styles.containerTopLogo}
            /> */}
          </View>

          <Text style={transaction_receipt_styles.containerTopTitle}>
            Transaction Receipt
          </Text>
        </View>

        <View>{children}</View>
      </View>

      <View style={transaction_receipt_styles.containerBottom}>
        <View style={transaction_receipt_styles.containerBottomTop}>
          <App_Text
            title={'Customer support'}
            style={transaction_receipt_styles.containerBottomTopTitle}
          />

          <App_Text
            title={'support@boldswitch.ng'}
            style={transaction_receipt_styles.containerBottomTopDescription}
          />
        </View>

        <View style={transaction_receipt_styles.containerBottomBottom}>
          <App_Text
            title={
              'Upgrade your lifestyle with BoldSwitch! Experience zero transfer fees, seamless bill payments, instant low-collateral loans, savings options, virtual services, and much more.'
            }
            style={transaction_receipt_styles.containerBottomBottomTitle}
          />
        </View>
      </View>
    </View>
  );
};

export default Reciept_Wrapper;
