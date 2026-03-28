import account_tier_model from '@/api/models/dashboard_model/profile_model/profile_account_tier_model/account_tier_model';
import App_Button from '@/components/ui/buttons/Button';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Account_Limit_Main from './account_limit_components/Account_Limit_Main';
import Account_Limits_Skeleton_Loader from './Account_Limit_Page_Loader';

const Account_Limit_View = () => {
  const {
    tier,
    tiers,
    setTier,
    userTier,
    currentTierDetails,
    accountInfo,
    isLoading,
    tierNumber,
  } = account_tier_model();

  const nextTier = userTier + 1;

  return (
    <Fragment>
      {isLoading ? (
        <Account_Limits_Skeleton_Loader />
      ) : (
        <Body_Container
          navTitle="Account Limits"
          app_bar_main_Styles={[
            bills_first_screen_styles.app_bar_main_Styles,
            bills_first_screen_styles.app_bar_main_adv_Styles,
          ]}
          MainContainer={bills_first_screen_styles.mainContainer_Style}
          children={
            <>
              <Account_Limit_Main
                tiers={tiers}
                tier={tier}
                setTier={setTier}
                currentTierDetails={currentTierDetails}
                userTier={userTier}
                accountInfo={accountInfo}
                isLoading={isLoading}
              />
            </>
          }
          LowerContent={
            <>
              {tierNumber < 2 && !isLoading && (
                <View style={{ marginHorizontal: 20 }}>
                  <App_Button title={`Upgrade to Tier ${nextTier}`} />
                </View>
              )}
            </>
          }
        />
      )}
    </Fragment>
  );
};

export default Account_Limit_View;
