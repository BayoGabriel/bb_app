import update_user_level_model from '@/api/models/dashboard_model/business_management/update_user_level_model';
import user_access_level_model from '@/api/models/dashboard_model/business_management/user_access_level_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const User_Account_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    blockUserRef,
    changeRoleRef,
    handle_summit_update,
    select_company_user,
  } = update_user_level_model();

  const { handle_summit_access_level } = user_access_level_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'processing request...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Delete_Reusable_Modal
        ref={blockUserRef}
        onPress={handle_summit_access_level}
        closeDeleteModal={() => blockUserRef?.current?.close()}
        color={COLORS.pureParlColor}
        title={'Confirm User Block'}
        sub_title={`Are you sure you want to block this user? Blocking this user will temporarily disable their access to the business account. You can unblock them anytime from the user`}
        size="40%"
        titleColor={COLORS.perlRed}
        secondText={
          select_company_user?.status?.toLowerCase() === 'pending'
            ? 'Activate User'
            : select_company_user?.status?.toLowerCase() === 'active'
            ? 'Block User'
            : 'Activate User'
        }
      />

      <Delete_Reusable_Modal
        ref={changeRoleRef}
        onPress={handle_summit_update}
        closeDeleteModal={() => changeRoleRef?.current?.close()}
        color={COLORS.Primary}
        title={'Confirm Role Change'}
        sub_title={`Are you sure you want to change the role for this user? This action will update their permissions on the account.`}
        size="35%"
        info_icon={true}
      />
    </Fragment>
  );
};

export default User_Account_Modal;
