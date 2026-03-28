import { Copy_Card } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { business_account_highlighte_value_card_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Pressable, View } from 'react-native';

const Business_Account_Highlighted_Value_Card: React.FC<
  business_account_highlighte_value_card_props
> = ({ label, value, actionText = 'Action', onActionPress }) => {
  return (
    <View style={{ gap: 12 }}>
      <App_Text
        title={label}
        style={{
          fontWeight: '400',
          fontSize: SIZES.small,
          color: COLORS.greyBlue,
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            borderRadius: 24,
            paddingVertical: 4.6,
            paddingHorizontal: 12,
            backgroundColor: COLORS.primaryBlack,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <App_Text
            title={value || '-'}
            style={{
              color: COLORS.white,
              fontSize: SIZES.medium,
              fontWeight: '700',
            }}
          />
        </View>

        {onActionPress && (
          <Pressable
            style={{
              backgroundColor: COLORS.lightCancelBg,
              borderRadius: 32,
              paddingVertical: 4,
              paddingHorizontal: 12,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}
            onPress={onActionPress}
          >
            <App_Text
              title={actionText}
              style={{
                color: COLORS.RareBlue,
                fontSize: SIZES.small,
              }}
            />

            <View style={{ width: 32, height: 24 }}>
              <Copy_Card />
            </View>
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default Business_Account_Highlighted_Value_Card;
