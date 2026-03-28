import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { transfer_transaction_receipt_type } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';
import Click_To_Copy_Text_Component from './Click_To_Copy_Text_Component';
import Detail_Label from './Detail_Label';
import Model_Text_Details from './Model_Text_Details';
import { Transfer_Top_Details_Indicator_No_Border } from './Transfer_Top_Details_Indicator';

const Receipt_Data = ({
  data,
  details,
  sliceData,
}: transfer_transaction_receipt_type) => {
  return (
    <View style={styles.container}>
      {data?.map((item, index) => (
        <Fragment key={index}>
          {item?.type === 'normal' ? (
            <Detail_Label
              title={item?.label || ''}
              subtitle={item?.description}
              rowContainer={styles.rowContainer}
              titleStyle={styles.titleStyle}
              subtitleStyle={styles.subtitleStyle}
            />
          ) : item?.type === 'modal' ? (
            <Model_Text_Details
              label={`${item?.label}: `}
              title={item?.description}
              subTitle={`${item?.bank}`}
              description={item?.sender}
            />
          ) : item?.type === 'transfer' ? (
            <Transfer_Top_Details_Indicator_No_Border
              details={details}
              sliceData={sliceData}
            />
          ) : (
            <Click_To_Copy_Text_Component
              title={item?.label || ''}
              subtitle={sliceData(item?.description)}
              onPress={() => {}}
              txIdWrapperTitle={styles.titleStyle}
              txIdWrapperContentTitle={styles.subtitleStyle}
              txIdWrapperStyle={styles.txIdWrapperStyle}
            />
          )}
        </Fragment>
      ))}
    </View>
  );
};

export default Receipt_Data;

const styles = ScaledSheet.create({
  container: {
    gap: 16,

    paddingVertical: 15,
    paddingBottom: 18,
  },

  rowContainer: { marginVertical: '0@ms' },

  titleStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  subtitleStyle: {
    fontSize: SIZES.small,
    textTransform: 'capitalize',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  subtitleStyleTime: {
    fontSize: SIZES.small,
    textTransform: 'uppercase',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  txIdWrapperStyle: { marginVertical: 0 },
});
