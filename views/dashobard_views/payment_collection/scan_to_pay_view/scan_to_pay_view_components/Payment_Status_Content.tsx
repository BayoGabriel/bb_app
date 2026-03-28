import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { payment_status_content_data } from '@/constants/data/dashboard_data/payment_status_content_data';
import { SIZES } from '@/constants/font_size';
import { payment_status_content_type } from '@/types/components_types/ui_types';
import React from 'react';
import { View } from 'react-native';

const Payment_Status_Content = ({
  status,
  time,
}: payment_status_content_type) => {
  const content = payment_status_content_data(status, time);
  if (!content) return null;

  return (
    <>
      <View
        style={{
          width: SIZES.xlmxxmLarge,
          height: SIZES.xlmxxmLarge,
          marginRight: SIZES.small,
        }}
      >
        {content?.icon}
      </View>
      <View style={{ gap: 4 }}>
        <App_Text
          title={content?.title}
          style={{
            fontSize: SIZES.miniSmall,
            fontWeight: 500,
            color: content?.color,
          }}
        />
        <View style={{ flexDirection: 'row', gap: 2 }}>
          <App_Text
            title={content?.subtitle}
            style={{
              fontSize: SIZES.small,
              color: COLORS.greyBlue,
              fontWeight: 400,
            }}
          />
          {content?.subtitle1 && (
            <App_Text
              title={content?.subtitle1}
              style={{
                fontSize: SIZES.small,
                color: COLORS.primaryBlack,
                fontWeight: 500,
              }}
            />
          )}
        </View>
      </View>
    </>
  );
};

export default Payment_Status_Content;
