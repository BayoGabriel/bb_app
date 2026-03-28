import { COLORS } from '@/constants/Colors';
import React from 'react';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';
import Model_Text_Details from './Model_Text_Details';

export interface transfer_top_details_indicator_type {
  details: any;
  sliceData?: any;
}

const Transfer_Top_Details_Indicator = ({
  details,
  sliceData,
}: transfer_top_details_indicator_type) => {
  return (
    <>
      {details?.receiverMetaData ? (
        <View style={styles.recipient}>
          <Model_Text_Details
            label="Recipient: "
            title={details?.receiverMetaData?.beneficiaryName}
            subTitle={sliceData(details?.receiverMetaData?.bankName)}
            description={details?.receiverMetaData?.bankAccount}
          />

          <Model_Text_Details
            label="Sender: "
            title={details?.senderName}
            subTitle={details?.entry}
            description={
              details?.isBold
                ? details.boldAccountNumber
                : details?.sourceMetaData?.account_number
                  ? details.sourceMetaData.account_number
                  : details.senderAccount
            }
          />
        </View>
      ) : details?.sourceMetaData ? (
        <View style={styles.recipient}>
          <Model_Text_Details
            label="Recipient: "
            title={details?.receiverMetaData?.beneficiaryName}
            subTitle={`BoldSwitch`}
            description={details?.receiverAccount}
          />

          <Model_Text_Details
            label="Sender: "
            title={details?.senderName}
            subTitle={sliceData(details?.sourceMetaData?.bank_name)}
            description={details?.sourceMetaData?.account_number}
          />
        </View>
      ) : (
        <></>
      )}
    </>
  );
};

export default Transfer_Top_Details_Indicator;

export const Transfer_Top_Details_Indicator_No_Border = ({
  details,
  sliceData,
}: transfer_top_details_indicator_type) => {
  return (
    <>
      {details?.receiverMetaData ? (
        // <View style={styles.recipientBorder}>
        <>
          <Model_Text_Details
            label="Recipient: "
            title={details?.receiverMetaData?.beneficiaryName}
            subTitle={sliceData(details?.receiverMetaData?.bankName)}
            description={details?.receiverMetaData?.bankAccount}
          />

          <Model_Text_Details
            label="Sender: "
            title={details?.senderName}
            subTitle={`Bold`}
            description={details?.boldAccountNumber}
          />
        </>
      ) : // </View>
      details?.sourceMetaData ? (
        // <View style={styles.recipientBorder}>
        <>
          <Model_Text_Details
            label="Recipient: "
            title={details?.senderName}
            subTitle={`Bold`}
            description={details?.receiverAccount}
          />

          <Model_Text_Details
            label="Sender: "
            title={details?.sourceMetaData?.account_name}
            subTitle={sliceData(details?.sourceMetaData?.bank_name)}
            description={details?.sourceMetaData?.account_number}
          />
        </>
      ) : (
        // </View>
        <></>
      )}
    </>
  );
};

const styles = ScaledSheet.create({
  recipient: {
    paddingHorizontal: '19@ms',
    paddingVertical: '13@ms',
    backgroundColor: COLORS.white,
    borderRadius: '8@ms',
    borderBottomWidth: 0.9,
    borderBottomColor: COLORS.brandDarkColorWinner,
    gap: 17,
    width: '100%',
  },

  recipientBorder: {
    paddingHorizontal: '19@ms',
    paddingVertical: '13@ms',
    backgroundColor: COLORS.white,
    borderRadius: '8@ms',
    gap: 17,
  },
});
