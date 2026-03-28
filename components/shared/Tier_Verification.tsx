import { COLORS } from '@/constants/Colors';
import { verification_tier_styles } from '@/styles/components_styles/widget_styles/verification_tier_styles';
import { tier_verification_type } from '@/types/components_types/shared_types';
import { Feather } from '@expo/vector-icons';
import React, { memo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Banner_With_Icon from '../ui/Banner_With_Icon';
import App_Text from '../ui/Text';
import Tier_Increamental_Level, {
  Tier_Two_Increamental_Level,
} from '../widget/Tier_Increamental_Level';

/*
  TierVerification component represents a verification section with an upgrade option.
  - componentFooter: Indicates whether to display the component footer
  - verificationTitle: Title for the verification section
  - upgradeTitle: Title for the upgrade section
  - onpress: Function to be called on TouchableOpacity press
*/
const Tier_Verification: React.FC<tier_verification_type> = ({
  componentFooter = false,
  verificationTitle,
  upgradeTitle,
  onpress,
  hasVerifyButton = true,
  progress_counter = 0,
}) => {
  return (
    <View style={verification_tier_styles.container}>
      <View style={verification_tier_styles.verificationWrapper}>
        <App_Text
          title={verificationTitle}
          style={verification_tier_styles.verificationText}
        />

        {hasVerifyButton && (
          <TouchableOpacity
            style={verification_tier_styles.upgraderWrapper}
            onPress={onpress}
          >
            <App_Text
              title={upgradeTitle}
              style={verification_tier_styles.upgraderText}
            />

            <View style={verification_tier_styles.upgraderIconWrapper}>
              <Feather
                name={'chevron-right'}
                size={20}
                color={COLORS.Primary}
              />
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* <Tier_Increamental_Level progress_counter={progress_counter} /> */}

      <Tier_Two_Increamental_Level progress_counter={progress_counter} />

      {componentFooter && (
        <Banner_With_Icon
          // leadingIcon
          title="Verify Your Account for Enhanced Benefits"
          titleStyle={verification_tier_styles.titleStyle}
          // image={IMAGES.verifyStar}
          container={verification_tier_styles.BannerWithIconContainerStyle}
        />
      )}
    </View>
  );
};

export default memo(Tier_Verification);

export const Tier_Business_Verification: React.FC<tier_verification_type> = ({
  componentFooter = false,
  verificationTitle,
  upgradeTitle,
  onpress,
  hasVerifyButton = true,
  progress_counter = 0,
}) => {
  return (
    <View style={verification_tier_styles.container}>
      <View style={verification_tier_styles.verificationWrapper}>
        <App_Text
          title={verificationTitle}
          style={verification_tier_styles.verificationText}
        />

        {hasVerifyButton && (
          <TouchableOpacity
            style={verification_tier_styles.upgraderWrapper}
            onPress={onpress}
          >
            <App_Text
              title={upgradeTitle}
              style={verification_tier_styles.upgraderText}
            />

            <View style={verification_tier_styles.upgraderIconWrapper}>
              <Feather
                name={'chevron-right'}
                size={20}
                color={COLORS.Primary}
              />
            </View>
          </TouchableOpacity>
        )}
      </View>

      <Tier_Increamental_Level progress_counter={progress_counter} />

      {componentFooter && (
        <Banner_With_Icon
          // leadingIcon
          title="Verify Your Account for Enhanced Benefits"
          titleStyle={verification_tier_styles.titleStyle}
          // image={IMAGES.verifyStar}
          container={verification_tier_styles.BannerWithIconContainerStyle}
        />
      )}
    </View>
  );
};
