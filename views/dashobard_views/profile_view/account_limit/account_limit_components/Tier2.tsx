import { Gold_Tier3 } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { Image, View } from 'react-native';

const Tier2 = ({ completed }: { completed: boolean }) => {
  return (
    <View
      style={{ gap: 6, flexDirection: 'row', justifyContent: 'space-between' }}
    >
      <View style={{ gap: 10 }}>
        <App_Text
          title="Business Verification"
          style={{
            fontSize: SIZES.xmedium,
            fontWeight: '600',
            color: COLORS.midnightBlue,
          }}
        />
        <App_Text
          title={completed ? 'Tier 2 Completed' : 'Tier 2 Unverified'}
          style={{
            fontSize: SIZES.miniSmall,
            color: COLORS.turquoiseGreen,
            fontWeight: 'normal',
          }}
        />
      </View>
      <Image source={Gold_Tier3} width={30} height={30} />
    </View>
  );
};

export default Tier2;
