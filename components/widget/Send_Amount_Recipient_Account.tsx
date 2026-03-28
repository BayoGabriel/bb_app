import App_Image_With_Content from '@/components/widget/App_Image_With_Content';
import { COLORS } from '@/constants/Colors';
import { send_amount_recipient_account_props } from '@/types/components_types/widget_type';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const Send_Amount_Recipient_Account: React.FC<
  send_amount_recipient_account_props
> = ({
  icon,
  accountName,
  accountDetails,
  showTextImage = true,
  containerStyle,
  contentDetailsStyles,
  contentDetailsWrapperStyles,
  contentDetailsTextOne,
  contentDetailsTextTwo,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <App_Image_With_Content
        textImage={showTextImage}
        icon={icon}
        title={accountName}
        content={accountDetails}
        contentDetails={contentDetailsStyles}
        contentDetailsWrapper={contentDetailsWrapperStyles}
        contentDetailsTextOne={contentDetailsTextOne}
        contentDetailsTextTwo={contentDetailsTextTwo}
      />
    </View>
  );
};

export default Send_Amount_Recipient_Account;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    marginHorizontal: 'auto',
    padding: 10,
    width: '100%',
  },
});
