import { Right_Arrow } from '@/assets';
import { current_tire_styles } from '@/styles/components_styles/widget_styles/current_tire_styles';
import { current_tier_props } from '@/types/components_types/widget_type';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Current_Tier = ({ on_verification, tier }: current_tier_props) => {
  console.log(tier, 'tier-___tier');
  return (
    <>
      <View style={current_tire_styles.container}>
        <View style={current_tire_styles.textContainer}>
          <View style={current_tire_styles.currentTierTextContainer}>
            <App_Text
              title="You are currently on "
              style={current_tire_styles.currentTierText}
            />

            <App_Text
              title={`Tier ${tier}`}
              style={current_tire_styles.tierText}
            />
          </View>

          {tier < 2 && (
            <App_Text
              title="Unlock more with Boldswitch!"
              style={current_tire_styles.unlockText}
            />
          )}
        </View>
        <View>
          {tier < 1 && (
            <TouchableOpacity
              onPress={on_verification}
              style={current_tire_styles.upgradeButton}
            >
              <App_Text
                title={`${tier === 0 ? 'Verify' : 'Verified'}`}
                style={current_tire_styles.upgradeTextButton}
              />
              {/* <AntDesign name="arrow-right" size={16} color={COLORS.Primary} /> */}
              <View style={{ width: 16, height: 16 }}>
                <Right_Arrow />
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

export default Current_Tier;
