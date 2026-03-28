import { COLORS } from '@/constants/Colors';
import { account_tire_display_styles } from '@/styles/components_styles/widget_styles/account_tire_display_styles';
import { account_tier_display_type } from '@/types/components_types/widget_type';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { View } from 'react-native';

// Define the AccountTierDisplay component
const Account_Tier_Display = ({
  progress_counter,
}: account_tier_display_type) => {
  const getProgressWidth = () => {
    switch (progress_counter) {
      case 1:
        return account_tire_display_styles.startingPoint;
      case 2:
        return account_tire_display_styles.halfPoint;
      case 3:
        return account_tire_display_styles.endingPoint;
      default:
        return account_tire_display_styles.beginningPoint;
    }
  };

  return (
    <View style={account_tire_display_styles.container}>
      {/* Progress bar */}
      <View style={account_tire_display_styles.progress_container}>
        {/* Normal state progress bar */}
        <View style={account_tire_display_styles.progress_state_normal} />

        {/* Dynamic progress state based on progress counter */}
        <View
          style={[
            account_tire_display_styles.progress_state,
            getProgressWidth(),
          ]}
        />

        {/* Tier 1 Indicator */}
        <View
          style={[
            account_tire_display_styles.circleWrapper,
            progress_counter === 1 && account_tire_display_styles.current,
          ]}
        >
          {progress_counter === 1 && (
            <FontAwesome name={'check'} size={12} color={COLORS.white} />
          )}
        </View>

        {/* Tier 2 Indicator */}
        {/* <View
          style={[
            account_tire_display_styles.circleWrapper,
            progress_counter === 2 && account_tire_display_styles.current,
          ]}
        >
          {progress_counter === 2 && (
            <FontAwesome name={'check'} size={12} color={COLORS.white} />
          )}
        </View> */}

        {/* Tier 3 Indicator */}
        <View
          style={[
            account_tire_display_styles.circleWrapper,
            progress_counter === 3 && account_tire_display_styles.current,
          ]}
        >
          {progress_counter === 3 && (
            <FontAwesome name={'check'} size={12} color={COLORS.white} />
          )}
        </View>
      </View>
    </View>
  );
};

export default Account_Tier_Display;
