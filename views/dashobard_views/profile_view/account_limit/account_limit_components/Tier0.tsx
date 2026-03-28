import { Gold_Tier0 } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { Image, View } from 'react-native';

const Tier0 = ({ completed }: { completed: boolean }) => (
  <View
    style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 6 }}
  >
    <View style={{ gap: 10 }}>
      <App_Text
        title="Basic Signup"
        style={{
          fontSize: SIZES.xmedium,
          fontWeight: '600',
          color: COLORS.midnightBlue,
        }}
      />
      <App_Text
        title={completed ? 'Tier 0 Completed' : 'Tier 0 Pending'}
        style={{
          fontSize: SIZES.miniSmall,
          fontWeight: '500',
          color: completed ? COLORS.turquoiseGreen : COLORS.lightBlackOpaces,
        }}
      />
    </View>
    <Image source={Gold_Tier0} width={30} height={30} />
  </View>
);

export default Tier0;
