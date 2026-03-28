import Owner_Verification from '@/components/shared/Owner_Verification';
import { Tier_Business_Verification } from '@/components/shared/Tier_Verification';
import { business_verification_map } from '@/constants/data/dashboard_data/profile_data';
import { app_screen_context_data } from '@/contexts/context';
import { owner_and_business_verification_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import Create_Business_Card from '@/views/dashobard_views/dashboard_overview_view/dashboard_overview_view_components/Create_Business_Card';
import React, { memo } from 'react';
import { View } from 'react-native';

const Profile_Owner_And_Business_Verification = ({
  verifyState,
  businessVerifyState,
}: owner_and_business_verification_props) => {
  const { userData, company } = app_screen_context_data();

  return (
    <View style={{ gap: 27 }}>
      <Tier_Business_Verification
        hasVerifyButton={false}
        componentFooter={false}
        verificationTitle={
          'Complete business verification to fully verify your account'
        }
        upgradeTitle={'Verify Now'}
        progress_counter={
          company?.verificationStatus === 'verified'
            ? 3
            : userData?.isVerified
              ? 2
              : 1
        }
      />

      <View style={{ gap: 16, marginHorizontal: 20 }}>
        <Owner_Verification
          verifyState={verifyState}
          excludeKeys={['']}
          verificationMap={business_verification_map}
          title="Business Verification"
        />

        {/* <Owner_Verification
          verifyState={businessVerifyState?.verifications}
          excludeKeys={['']}
          verificationMap={business_verification_map}
          title="Business Verification"
        /> */}

        {company?.verificationStatus === 'verified' && (
          <Create_Business_Card
            title="Create a Business"
            description="Set up your business on Boldswitch to start managing payments, cards, and your team."
            route={
              '/dashboard/profile/profile_verification/profile_business_verification'
            }
            button_title="Click to Create a Business"
          />
        )}
      </View>
    </View>
  );
};

export default memo(Profile_Owner_And_Business_Verification);
