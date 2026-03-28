import profile_first_business_verification_model from '@/api/models/dashboard_model/profile_model/profile_business_verification_models/profile_first_business_verification_models';
import Profile_Description_Wrapper from '@/layouts/Profile_Description_Text_Component';
import React, { Fragment } from 'react';
import Profile_Business_Profile_Form from './profile_first_business_verification_view_components/Profile_Business_Profile_Form';

const Profile_First_Business_Verification_View_Screen = () => {
  const {
    control,
    businessTypeModalRef,
    ownShareModalRef,
    businessCategoryModalRef,
    businessRegDateModalRef,
    updateBusinessCategory,
    updateBusinessType,
    updateBusinessOwnership,
    updateBusinessRegDate,
    handleForm,
    formState,
    owner_status_indicator,
  } = profile_first_business_verification_model();

  const isDisabled =
    !formState.isValid ||
    !Boolean(updateBusinessCategory) ||
    !Boolean(updateBusinessType) ||
    (updateBusinessType !== 'Sole Proprietorship' &&
      !Boolean(updateBusinessOwnership)) ||
    !Boolean(updateBusinessRegDate) ||
    owner_status_indicator;

  return (
    <Fragment>
      <Profile_Description_Wrapper
        navTitle="Setup business profile"
        disable={isDisabled}
        buttonTitle={'Continue'}
        title="Business Type & Basic Details"
        content="Tell us about your business"
        onPress={handleForm}
        children={
          <Profile_Business_Profile_Form
            control={control}
            businessTypeModalRef={businessTypeModalRef}
            ownShareModalRef={ownShareModalRef}
            businessCategoryModalRef={businessCategoryModalRef}
            updateBusinessType={updateBusinessType}
            updateBusinessOwnership={updateBusinessOwnership}
            updateBusinessCategory={updateBusinessCategory}
            businessRegDateModalRef={businessRegDateModalRef}
            updateBusinessRegDate={updateBusinessRegDate}
          />
        }
      />
    </Fragment>
  );
};

export default Profile_First_Business_Verification_View_Screen;
