import { use_account_limit_query } from '@/api/services/dashboard_services/profile_services/account_limit_services/account_limit_service';
import { app_screen_context_data } from '@/contexts/context';
import { use_Account_Tier_Context_Modal_Handler } from '@/contexts/dashboard_context/account_limit_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { useMemo } from 'react';

const account_tier_model = () => {
  const { tier, tiers, setTier, userTier, tierNumber } =
    use_Account_Tier_Context_Modal_Handler();

  const { account, companyID } = app_screen_context_data();

  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  console.log(companyID, 'companyID___companyID');

  const { data, isLoading, isError, refetch } = use_account_limit_query(
    setStatus,
    loaderRef,
    errorModalRef,
    companyID,
    account?.accountID,
  );

  const tierData = useMemo(() => {
    if (!data?.tiers) return [];
    return data.tiers;
  }, [data?.tiers]);

  const currentTierDetails = useMemo(() => {
    return tierData.find((t: { tier: any }) => t.tier === tier) || null;
  }, [tierData, tier]);

  const userTierDetails = useMemo(() => {
    return data?.accountTier || null;
  }, [data?.accountTier]);

  const accountInfo = useMemo(() => {
    return data?.account || null;
  }, [data?.account]);

  return useMemo(
    () => ({
      tier,
      tiers,
      setTier,
      userTier,
      tierNumber,
      tierData,
      currentTierDetails,
      userTierDetails,
      accountInfo,
      isLoading,
      isError,
      refetch,
    }),
    [
      tier,
      userTier,
      tierNumber,
      tierData,
      currentTierDetails,
      userTierDetails,
      accountInfo,
      isLoading,
      isError,
    ],
  );
};

export default account_tier_model;
