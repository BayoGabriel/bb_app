import handle_delete_user_model from '@/api/models/dashboard_model/business_management/handle_delete_user_model';
import user_management_model from '@/api/models/dashboard_model/business_management/user_management_model';
import { Trash_Icon } from '@/assets';
import UserIcon2 from '@/assets/svgs/User_Icon2';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Delete_Reusable_Modal from '@/components/modals/Delete_Reusable_Modal';
import Manage_User_Screen_Modal from '@/components/screen_modals/Manage_User_Modal';
import { COLORS } from '@/constants/Colors';
import { children_Props } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { Fragment } from 'react';

const User_Management_Modal = ({ children }: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    manageUserRef,
    companyData,
    account,
    select_company_user,
    blockUserRef,
  } = user_management_model();

  const { handle_summit_access_level } = handle_delete_user_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'Generating...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Delete_Reusable_Modal
        ref={blockUserRef}
        onPress={handle_summit_access_level}
        closeDeleteModal={() => blockUserRef?.current?.close()}
        color={COLORS.pureParlColor}
        title={'Delete Group'}
        sub_title={`Are you sure  you want to remove this account from group?`}
        size="35%"
        titleColor={COLORS.perlRed}
        secondText={'Delete User'}
      />

      <Manage_User_Screen_Modal
        modalRef={manageUserRef}
        onDismiss={() => {}}
        title="More Details"
        actions={[
          {
            label: 'View/Edit User’s Account',
            icon: <UserIcon2 />,
            onPress: () => {
              router.push({
                pathname:
                  '/dashboard/profile/business_management/user_management/User_Account',
                params: {
                  company_users: JSON.stringify({
                    companyData,
                    account,
                    select_company_user,
                  }),
                },
              });

              manageUserRef.current?.close();
            },
            color: COLORS.midnightBlue,
          },
          {
            label: 'Remove User',
            icon: <Trash_Icon />,
            onPress: () => {
              manageUserRef?.current?.close();

              setTimeout(() => {
                blockUserRef?.current?.expand();
              }, 50);
            },
            color: COLORS.perlRed,
          },
        ]}
      />
    </Fragment>
  );
};

export default User_Management_Modal;
