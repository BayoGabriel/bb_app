import { Edit_Svg_Icon } from '@/assets/svgs/Edit_Svg_Icon';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { business_details_card_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { View } from 'react-native';

const Business_Details_Card: React.FC<business_details_card_props> = ({
  category,
  address,
  description,
  onEditPress,
}) => {
  const formattedAddress = address
    ? `${address.street || ''}, ${address.city || ''}, ${address.state || ''} ${
        address.postalCode || ''
      }, ${address.country || ''}`
    : '-';

  return (
    <View
      style={{
        backgroundColor: COLORS.white,
        paddingVertical: 24,
        paddingHorizontal: 24,
        marginTop: 16,
        borderWidth: 1,
        borderRadius: 12,
        borderColor: COLORS.VisionSubColor,
      }}
    >
      {/* Business Category */}
      <View style={{ marginTop: SIZES.large }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ gap: 4 }}>
            <App_Text
              title="Business Category"
              style={{
                fontWeight: '400',
                fontSize: SIZES.small,
                color: COLORS.lightBlack,
              }}
            />
            <App_Text
              title={category || '-'}
              style={{
                fontWeight: '500',
                fontSize: SIZES.miniSmall,
                color: COLORS.greyBlue,
              }}
            />
          </View>

          {onEditPress && (
            <View style={{ width: 24, height: 24 }} onTouchEnd={onEditPress}>
              <Edit_Svg_Icon />
            </View>
          )}
        </View>
      </View>

      {/* Business Address */}
      <View style={{ marginTop: 20, gap: 4 }}>
        <App_Text
          title="Business Address"
          style={{
            fontWeight: '400',
            fontSize: SIZES.small,
            color: COLORS.lightBlack,
          }}
        />
        <App_Text
          title={formattedAddress}
          style={{
            fontWeight: '500',
            fontSize: SIZES.miniSmall,
            color: COLORS.greyBlue,
          }}
        />
      </View>

      {/* Business Description */}
      <View style={{ marginTop: 20, gap: 4 }}>
        <App_Text
          title="Business Description"
          style={{
            fontWeight: '400',
            fontSize: SIZES.small,
            color: COLORS.lightBlack,
          }}
        />

        <App_Text
          title={description || '-'}
          style={{
            fontWeight: '500',
            fontSize: SIZES.miniSmall,
            color: COLORS.greyBlue,
          }}
        />
      </View>
    </View>
  );
};

export default Business_Details_Card;
