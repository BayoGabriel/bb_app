import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { model_text_details_type } from '@/types/dashboard_types/transaction_view_types';
import React from 'react';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

const Model_Text_Details = ({
  label,
  title,
  subTitle,
  description,
}: model_text_details_type) => {
  const sliceData = (value: string) => {
    if (value?.length > 13) {
      const data = `${value?.slice(0, 13)}...`;

      return data;
    }

    return value;
  };
  return (
    <View style={styles.recipientItem}>
      <App_Text title={label} style={styles.recipientItemText} />

      <View style={styles.recipientItemContainer}>
        {title && (
          <App_Text title={title} style={styles.recipientItemContainerText} />
        )}

        <View style={styles.recipientItemContainerDetails}>
          {subTitle && (
            <View style={styles.recipientItemContainerDetailsTextOneWrapper}>
              <App_Text
                title={sliceData(`${subTitle}`)}
                style={styles.recipientItemContainerDetailsTextOne}
              />
            </View>
          )}

          {description && (
            <View style={styles.recipientItemContainerDetailsTextTwoWrapper}>
              <App_Text
                title={description}
                style={styles.recipientItemContainerDetailsTextTwo}
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default Model_Text_Details;

const styles = ScaledSheet.create({
  recipientItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '99%',
  },

  recipientItemText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: '16.94@s',
    color: COLORS.lightBlack,
  },

  recipientItemContainer: {
    alignItems: 'flex-end',
    gap: '5@s',
  },

  recipientItemContainerText: {
    fontSize: SIZES.small,
    fontWeight: '700',
    // lineHeight: '16.94@s',
    color: COLORS.lightBlack,
  },

  recipientItemContainerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: '9@s'
  },

  recipientItemContainerDetailsTextOneWrapper: {
    borderRightWidth: 1,
    borderRightColor: COLORS?.tempColor,
    paddingHorizontal: '4@s',
    paddingVertical: '1.5@s',
  },

  recipientItemContainerDetailsTextOne: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.steelBlue,
  },

  recipientItemContainerDetailsTextTwoWrapper: { paddingHorizontal: '4@ms' },

  recipientItemContainerDetailsTextTwo: {
    fontSize: SIZES.small,
    fontWeight: '400',
    // lineHeight: '14.52@s',
    color: COLORS.steelBlue,
  },
});
