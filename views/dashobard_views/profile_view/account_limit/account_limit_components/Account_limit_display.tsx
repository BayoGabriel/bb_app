import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { account_limit_display_type } from '@/types/dashboard_types/profile_dashboard_view_types';
import format_currency from '@/utils/format_currency';
import React from 'react';
import { View } from 'react-native';
import Current_Usage from './Current_Usage';
import Limit_Row from './Limit_Row';
import Tier_Header from './Tier_Header';

const Account_limit_display = ({
  tier,
  currentTierDetails,
  userTier,
  accountInfo,
}: account_limit_display_type) => {
  const isCompleted = tier <= userTier;

  return (
    <View
      style={{
        backgroundColor: COLORS.white,
        paddingVertical: SIZES.small,
        paddingHorizontal: SIZES.xLarge,
        marginTop: 6,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: COLORS.VisionSubColor,
        gap: 20,
      }}
    >
      <Tier_Header tier={tier} completed={isCompleted} />

      <View style={{ gap: 24, paddingBottom: 20, marginTop: 20 }}>
        <App_Text
          title="Tier Limits"
          style={{
            fontSize: SIZES.medium,
            color: COLORS.greyBlue,
            fontWeight: '600',
          }}
        />

        <View style={{ gap: 14 }}>
          <Limit_Row
            label="Daily Transaction Limit"
            value={
              currentTierDetails
                ? format_currency(
                    currentTierDetails.maximumDailyLimit.toString()
                  )
                : '₦ 0.00'
            }
            limit_title_style={{
              fontSize: SIZES.small,
              color: COLORS.steelBlue,
              fontWeight: '400',
            }}
            limit_description_style={{
              fontSize: SIZES.medium,
              color: COLORS.coolGray,
              fontWeight: '500',
            }}
          />

          <Limit_Row
            label="Maximum Transfer"
            value={
              currentTierDetails
                ? format_currency(currentTierDetails.maximumTransfer.toString())
                : '₦ 0.00'
            }
            limit_title_style={{
              fontSize: SIZES.small,
              color: COLORS.steelBlue,
              fontWeight: '400',
            }}
            limit_description_style={{
              fontSize: SIZES.medium,
              color: COLORS.coolGray,
              fontWeight: '500',
            }}
          />

          <Limit_Row
            label="Maximum Deposit"
            value={
              currentTierDetails
                ? format_currency(currentTierDetails.maximumDeposit.toString())
                : '₦ 0.00'
            }
            limit_title_style={{
              fontSize: SIZES.small,
              color: COLORS.steelBlue,
              fontWeight: '400',
            }}
            limit_description_style={{
              fontSize: SIZES.medium,
              color: COLORS.coolGray,
              fontWeight: '500',
            }}
          />

          <Limit_Row
            label="Maximum Balance"
            value={
              currentTierDetails
                ? currentTierDetails.maximumBalanceDisplay === 'unlimited'
                  ? 'Unlimited'
                  : format_currency(
                      currentTierDetails.maximumBalance.toString()
                    )
                : '₦ 0.00'
            }
            limit_title_style={{
              fontSize: SIZES.small,
              color: COLORS.steelBlue,
              fontWeight: '400',
            }}
            limit_description_style={{
              fontSize: SIZES.medium,
              color: COLORS.coolGray,
              fontWeight: '500',
            }}
          />
        </View>

        {tier === userTier && accountInfo && (
          <Current_Usage
            spentToday={accountInfo.spentToday}
            unSpentToday={accountInfo.unSpentToday}
          />
        )}
      </View>
    </View>
  );
};

export default Account_limit_display;
