import { Gold_Tier1 } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { Image, View } from 'react-native';

const Tier1 = ({ completed }: { completed: boolean }) => {
  return (
    <View
      style={{ gap: 6, flexDirection: 'row', justifyContent: 'space-between' }}
    >
      <View style={{ gap: 10 }}>
        <App_Text
          title="Owner Verification"
          style={{
            fontSize: SIZES.xmedium,
            fontWeight: '600',
            color: COLORS.midnightBlue,
          }}
        />
        <App_Text
          title={completed ? 'Tier 1 Completed' : 'Tier 1 Unverified'}
          style={{
            fontSize: SIZES.miniSmall,
            fontWeight: '500',
            color: completed ? COLORS.turquoiseGreen : COLORS.lightBlackOpaces,
          }}
        />
      </View>
      <Image source={Gold_Tier1} width={30} height={30} />
    </View>
  );
};

export default Tier1;
