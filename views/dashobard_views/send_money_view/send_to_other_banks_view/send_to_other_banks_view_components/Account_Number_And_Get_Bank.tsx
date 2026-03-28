import send_to_other_banks_model from '@/api/models/dashboard_model/send_money_model/send_to_other_banks_model';
import App_Text_Input_Field from '@/components/ui/App_Text_Input_Field';
import Get_Banks_Label from '@/components/ui/labels/Get_Banks_Label';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import React from 'react';
import { View } from 'react-native';

const Account_Number_And_Get_Bank = () => {
  const {
    handleOpenBankModal,
    bank,
    accountNum,
    handleInput,
    bank_list_loader,
  } = send_to_other_banks_model();

  return (
    <View style={[global_styles.width, { gap: 24 }]}>
      <View>
        <App_Text_Input_Field
          value={accountNum}
          handleChangeText={handleInput}
          keyboardType={'numeric'}
          title="Account Number"
          placehoder="Account Number"
          maxLenght={10}
          pasted={false}
        />
      </View>

      <View
        style={[
          global_styles.marginBottom20,
          send_money_style.bankSelectionContainer,
        ]}
      >
        <Get_Banks_Label
          bank={bank}
          setShowModal={handleOpenBankModal}
          isLoading={bank_list_loader}
        />
      </View>
    </View>
  );
};

export default Account_Number_And_Get_Bank;
