import set_payment_model from '@/api/models/dashboard_model/collect_payment_model/set_payment_model';
import App_Text_Input_Field from '@/components/ui/App_Text_Input_Field';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { set_payment_styles } from '@/styles/dashboard_styles/payment_collection_styles/set_payment_styles';
import { View } from 'react-native';

const Set_Payment_Center_Details_Top_Card = () => {
  const { amount, description, setDescription } = set_payment_model();

  return (
    <View style={set_payment_styles.container}>
      <View style={{}}>
        <Text_And_Loading_Text
          firstText="Enter Payment Amount"
          secondText={amount}
          loading={false}
          text_label={false}
          firstTextStyle={[set_payment_styles.firstText]}
          secondTextStyle={set_payment_styles.secondText}
          containerStyle={[set_payment_styles.amount_container]}
        />
      </View>
      <View style={{ width: '100%', paddingHorizontal: 20 }}>
        <App_Text_Input_Field
          title="Description (optional)"
          placehoder="Description (optional)"
          value={description || ''}
          handleChangeText={(text) => setDescription(text)}
          pasted={false}
        />
      </View>
    </View>
  );
};

export default Set_Payment_Center_Details_Top_Card;
