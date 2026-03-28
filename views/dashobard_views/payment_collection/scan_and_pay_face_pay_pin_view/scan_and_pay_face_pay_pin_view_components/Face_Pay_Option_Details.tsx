import Pin_Otp_Input from '@/components/ui/otp_inputs/Pin_Otp_Input';
import App_Text from '@/components/ui/Text';
import { Verify_Level_Bold_Icon } from '@/components/widget/Verify_Bold_Icon';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { face_pay_pin_type } from '@/types/components_types/widget_type';
import { View } from 'react-native';
import Payee_Card from './Payee_Card';

const Face_Pay_Option_Details = ({
  pin,
  name,
  accountNumber,
  image,
}: face_pay_pin_type) => {
  return (
    <View
      style={bills_airtime_amount_payment_screen_styles.middlesAdvContainer}
    >
      <Payee_Card
        icon={
          <Verify_Level_Bold_Icon
            image={image}
            styles={send_money_style.ImageStyleAdv}
          />
        }
        name={name}
        accountNumber={accountNumber}
      />

      <View style={{ alignItems: 'center', gap: 28 }}>
        <App_Text
          title={'Kindly enter your Boldswitch 6-digit PIN to verify.'}
          style={{
            fontSize: SIZES.miniSmall,
            color: COLORS.lightBlack,
            fontWeight: '400',
          }}
        />

        <Pin_Otp_Input code={pin} secureTextEntry={true} type="passcode" />
      </View>
    </View>
  );
};

export default Face_Pay_Option_Details;
