import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { account_limit_main_types } from '@/types/dashboard_types/profile_dashboard_view_types';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import Account_Tiers_Btn from './Account_Tiers_Btn';
import Account_limit_display from './Account_limit_display';

const Account_Limit_Main = ({
  tiers,
  tier,
  setTier,
  currentTierDetails,
  userTier,
  accountInfo,
  isLoading,
}: account_limit_main_types) => {
  return (
    <View style={scan_to_pay_styles.mainContainer}>
      <App_Text
        title="Account Tiers"
        style={{
          fontWeight: '700',
          fontSize: SIZES.large,
          marginTop: 20,
          color: COLORS.midnightBlue,
        }}
      />

      <Account_Tiers_Btn tiers={tiers} tier={tier} setTier={setTier} />

      {isLoading ? (
        <View
          style={{
            backgroundColor: COLORS.white,
            paddingVertical: 40,
            paddingHorizontal: SIZES.xLarge,
            marginTop: 6,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: COLORS.VisionSubColor,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ActivityIndicator size="large" color={COLORS.freeColor} />
          <App_Text
            title="Loading tier information..."
            style={{
              fontSize: SIZES.miniSmall,
              color: COLORS.lightBlackOpaces,
              marginTop: 10,
            }}
          />
        </View>
      ) : (
        <Account_limit_display
          tier={tier}
          currentTierDetails={currentTierDetails}
          userTier={userTier}
          accountInfo={accountInfo}
        />
      )}
    </View>
  );
};

export default Account_Limit_Main;
