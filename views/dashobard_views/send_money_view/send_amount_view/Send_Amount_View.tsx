import send_amount_model from '@/api/models/dashboard_model/send_money_model/send_amount_model';
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader';
import { Verify_Bold_Icon } from '@/components/widget/Verify_Bold_Icon';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { Fragment } from 'react';
import { View } from 'react-native';
import Send_Amount_Recipient_Account from '../../../../components/widget/Send_Amount_Recipient_Account';
import Send_Amount_Amount_And_Balance from './send_amount_view_components/Send_Amount_Amount_And_Balance';
import Send_Amount_Keyboard from './send_amount_view_components/Send_Amount_Keyboard';
import Set_Amount_And_Button from './send_amount_view_components/Set_Amount_And_Button';

const Send_Amount_View = () => {
  const {
    isBold,
    imageExtension,
    receiverName,
    receiverAccount,
    bankName,
    logoImage,
    displayAccount,
  } = send_amount_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Send amount to"
        MainContainer={set_amount_styles.bodyContainer}
        contentStyleWrapper={set_amount_styles.bodyContentWrapper}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        children={
          <View style={set_amount_styles.maiinContainer}>
            <Send_Amount_Recipient_Account
              icon={
                <Fragment>
                  {!isBold ? (
                    <Bank_Loader_Icon
                      intialValue={bankName || 'ALAT by WEMA'}
                      image={logoImage}
                      flagIcon={set_amount_styles.topBankIconStyle}
                    />
                  ) : (
                    <Verify_Bold_Icon
                      image={imageExtension}
                      styles={set_amount_styles.topBankIconStyle}
                    />
                  )}
                </Fragment>
              }
              accountName={`${receiverName?.slice(0, 26)}${
                receiverName?.length > 26 ? '...' : ''
              }`}
              accountDetails={
                isBold
                  ? `Account Number: ${displayAccount}`
                  : `${bankName} - ${receiverAccount}`
              }
              containerStyle={set_amount_styles.contentDetailsStyle}
              contentDetailsWrapperStyles={
                set_amount_styles.contentDetailsWrapperStyles
              }
              contentDetailsTextOne={set_amount_styles.contentDetailsTextOne}
              contentDetailsTextTwo={set_amount_styles.contentDetailsTextTwo}
            />

            <View style={set_amount_styles.topContentsContainer}>
              <Send_Amount_Amount_And_Balance />
            </View>

            <Send_Amount_Keyboard />
          </View>
        }
        LowerContent={<Set_Amount_And_Button />}
      />
    </Fragment>
  );
};

export default Send_Amount_View;
