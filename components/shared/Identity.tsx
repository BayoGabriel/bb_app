import { indentity_styles } from '@/styles/components_styles/widget_styles/indentity_styles';
import { identity_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Account_Tier_Display from '../widget/Account_Tier_Display';
import Current_Tier from '../widget/Current_Tier';
import Profile_Image_Details from '../widget/Profile_Details';
import Profile_Image from '../widget/Profile_Image';

const Identity: React.FC<identity_type> = ({
  text,
  sub_text,
  containerStyle,
  profileImageStyle,
  detailsStyles,
  headerTextStyle,
  subContentStyle,
  numberStyle,
  imageUrl,
  loading,
  setLoading,
  imageStyleWrapper,
  on_verification,
  tier,
  tier_value,
}) => {
  console.log(tier_value, 'tier_value');
  return (
    <Fragment>
      <View style={indentity_styles.main_container}>
        <View style={[indentity_styles.container, containerStyle]}>
          <Profile_Image
            imageUrl={imageUrl}
            loading={loading}
            imageStyleWrapper={imageStyleWrapper}
            profileImageStyle={profileImageStyle}
          />

          <View style={{ flexGrow: 1, gap: 14 }}>
            <Profile_Image_Details
              text={text}
              sub_text={sub_text}
              detailsStyles={detailsStyles}
              headerTextStyle={headerTextStyle}
              subContentStyle={subContentStyle}
              numberStyle={numberStyle}
            />

            <Account_Tier_Display progress_counter={tier} />
          </View>
        </View>

        {tier_value < 1 && (
          <Current_Tier on_verification={on_verification} tier={tier_value} />
        )}
      </View>
    </Fragment>
  );
};

export default Identity;
