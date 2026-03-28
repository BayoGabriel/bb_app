import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { account_tiers } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { Pressable, View } from 'react-native';

const Account_Tiers_Btn = ({
  tiers,
  tier,
  setTier,
}: {
  tiers: account_tiers[];
  tier: number;
  setTier: React.Dispatch<React.SetStateAction<account_tiers>>;
}) => {
  return (
    <View
      style={{
        backgroundColor: COLORS.white,
        paddingVertical: SIZES.small,
        paddingHorizontal: SIZES.xLarge,
        marginTop: 6,
        borderWidth: 1,
        borderRadius: 100,
        borderColor: COLORS.VisionSubColor,
        gap: 6,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 15 }}>
        {tiers.map((item, index) => (
          <Pressable
            key={index}
            onPress={() => setTier(item)}
            style={{
              paddingVertical: 4,
              paddingHorizontal: 15,
              borderRadius: 20,
              backgroundColor: item === tier ? COLORS.freeColor : COLORS.white,
            }}
          >
            <App_Text
              title={`Tier ${item}`}
              style={{
                fontSize: SIZES.miniSmall,
                fontWeight: '500',
                color: item === tier ? COLORS.midnightBlue : COLORS.lightBlack,
              }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default Account_Tiers_Btn;
