import profile_first_business_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_first_business_verification_models';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import App_Select_Business_Type from '@/components/modals/App_Select_Business_Type';
import Custom_Date_Modal from '@/components/modals/Custom_Date_Modal';
import {
  business_category,
  business_types,
  owner_ship_status,
} from '@/constants/data/dashboard_data/business_setup_datas';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment } from 'react';

const Profile_First_Business_Verification_View_Modal = ({
  children,
}: children_Props) => {
  const {
    status,
    setStatus,
    loaderRef,
    errorModalRef,
    businessTypeModalRef,
    businessCategoryModalRef,
    ownShareModalRef,
    businessRegDateModalRef,
    updateCompanyType,
    updateCompanyOwnerShip,
    updateCompanyCategory,
    updateCompanyRegDate,
    set_owner_status_indicator,
  } = profile_first_business_verification_model();

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'verify Bvn...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <App_Select_Business_Type
        ref={businessTypeModalRef}
        title={'Select Business Type'}
        size={['40%']}
        data={business_types}
        handlePress={(data: any) => {
          updateCompanyType(data);

          businessTypeModalRef.current?.close();
        }}
      />

      <App_Select_Business_Type
        ref={ownShareModalRef}
        title={'Select Ownership Status'}
        data={owner_ship_status}
        size={['25%']}
        handlePress={(data: any) => {
          updateCompanyOwnerShip(data);

          if (data?.value?.toLowerCase() === 'yes, i own at least 10%') {
            set_owner_status_indicator(false);
          } else {
            set_owner_status_indicator(true);
          }

          ownShareModalRef.current?.close();
        }}
      />

      <App_Select_Business_Type
        ref={businessCategoryModalRef}
        hasSearch={true}
        title={'Select Business Category'}
        data={business_category}
        size={['80%']}
        handlePress={(data: any) => {
          updateCompanyCategory(data);

          businessCategoryModalRef.current?.close();
        }}
      />

      <Custom_Date_Modal
        ref={businessRegDateModalRef}
        title={'Select Date'}
        businessRegDateModalRef={businessRegDateModalRef}
        ClearTimer={async () => {}}
        OnPress={async (dateOne: any, normalDateOne: any) => {
          //   console.log(dateOne, normalDateOne, 'normalDateOne');
          updateCompanyRegDate(normalDateOne);

          businessRegDateModalRef.current?.close();
        }}
      />
    </Fragment>
  );
};

export default Profile_First_Business_Verification_View_Modal;
