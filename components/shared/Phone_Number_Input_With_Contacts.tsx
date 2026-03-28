import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import { phone_number_input_with_contacts_props } from '@/types/components_types/shared_types';
import React from 'react';
import { View } from 'react-native';
import Amount_Input from '../widget/Amount_Input';
import App_Double_Edge from '../widget/App_Double_Edge';

const Phone_Number_Input_With_Contacts: React.FC<
  phone_number_input_with_contacts_props
> = ({
  value,
  label = 'Input',
  placeholder = 'Enter value',
  showLabel = true,
  maxLength = 50,
  disabled = false,
  isLeading = true,
  isTrailing = false,
  checker = false,
  onChange,
  onFocus,
  onBlur,
  selectItemPlaceholder = 'Select',
  image,
  onSelectPress,
  showActionButton = false,
  actionButtonLabel = 'Action',
  onActionPress,
}) => {
  return (
    <View
      style={[
        global_styles.marginBottom20,
        bills_airtime_first_screen_styles.containerState, // Assuming this style exists in your styles file
      ]}
    >
      <Amount_Input
        showLabel={showLabel}
        value={value}
        label={label}
        placeholder={placeholder}
        onChangedText={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled}
        isLeading={isLeading}
        isTrailing={isTrailing}
        checker={checker}
        selectItemPlaceholder={selectItemPlaceholder}
        image={image}
        selfImage={!!image}
        maxLength={maxLength}
        setShowModal={onSelectPress}
        leftContainer={bills_airtime_first_screen_styles.leftContainer} // Assuming this style exists
      />

      {showActionButton && (
        <View style={bills_airtime_first_screen_styles.right_arrow_wrapper}>
          <View style={bills_airtime_first_screen_styles.right_arrow_container}>
            <App_Double_Edge
              title={actionButtonLabel}
              onPress={onActionPress}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default Phone_Number_Input_With_Contacts;
