import profile_business_address_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_business_address_verification_model';
import React, { Fragment } from 'react';
import Profile_Business_Address_Step_Screen from './profile_business_address_verification_view_component/Profile_Business_Address_Step_Screen';

const Profile_Business_Address_Verification_View_Screen = () => {
  const {
    formState,
    control,
    openDetails,
    handleFormSubmit,
    handleShowDetails,
    handleHideDetails,
    handleBusinessDetails,
    companyRegDate,
    companyName,
    companyRegNo,
    companyRegType,
    companyPhoneNumber,
    companyEmail,
    companyCategory,
    street,
    city,
    state,
    postalCode,
  } = profile_business_address_verification_model();

  const sections = [
    {
      title: 'Business Details',
      headers: [
        'Business Name',
        'Business Type',
        'Business Category',
        'Business Reg. Number',
        'Business Phone Number',
        'Business Email',
        'Business Reg Date',
      ],
      values: [
        companyName,
        companyRegType,
        companyCategory,
        companyRegNo,
        companyPhoneNumber,
        companyEmail,
        companyRegDate,
      ],
      onEdit: handleBusinessDetails,
    },
    {
      title: 'Business Address',
      headers: [
        'Business Street Name',
        'Business City',
        'Business State',
        'Business Postal Code',
      ],
      values: [street, city, state, postalCode],
      onEdit: handleHideDetails,
    },
  ];

  return (
    <Fragment>
      <Profile_Business_Address_Step_Screen
        isDetailsOpen={openDetails}
        disableButton={!formState?.isValid}
        onContinueToDetails={handleShowDetails}
        onContinue={handleFormSubmit}
        onCancel={handleHideDetails}
        control={control}
        sections={sections}
      />
    </Fragment>
  );
};

export default Profile_Business_Address_Verification_View_Screen;
