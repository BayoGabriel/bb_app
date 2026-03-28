import Custom_Modal_Selector from '@/components/ui/Custom_Modal_Selector';
import App_Input_Text from '@/components/ui/inputs/App_Input_Text';
import { COLORS } from '@/constants/Colors';
import { business_details_form_props } from '@/types/dashboard_types/profile_dashboard_view_types';
import React, { Fragment } from 'react';

const Profile_Business_Details_Form: React.FC<business_details_form_props> = ({
  updateBusinessType,
  updateBusinessOwnership,
  updateBusinessCategory,
  control,
  ownShareModalRef,
  businessCategoryModalRef,
  businessRegDateModalRef,
  updateBusinessRegDate,
}) => {
  return (
    <Fragment>
      {updateBusinessType.toLowerCase() !== 'sole proprietorship' && (
        <Custom_Modal_Selector
          onPress={() => ownShareModalRef?.current?.expand()}
          topLabel="Do you own at least 10% of this business?"
          title={updateBusinessOwnership || 'Select Answer'}
          menuTitleColor={{
            color:
              updateBusinessOwnership !== ''
                ? COLORS.midnightBlue
                : COLORS.lightBlack,
          }}
        />
      )}

      <Custom_Modal_Selector
        onPress={() => businessCategoryModalRef.current?.expand()}
        topLabel="Business Category"
        title={updateBusinessCategory || 'Select business category'}
        menuTitleColor={{
          color:
            updateBusinessCategory !== ''
              ? COLORS.midnightBlue
              : COLORS.lightBlack,
        }}
      />

      <Custom_Modal_Selector
        onPress={() => businessRegDateModalRef.current?.expand()}
        topLabel="Business Reg Date"
        title={updateBusinessRegDate || 'Select business Reg Date'}
        menuTitleColor={{
          color:
            updateBusinessRegDate !== ''
              ? COLORS.midnightBlue
              : COLORS.lightBlack,
        }}
      />

      <App_Input_Text
        title="Business Reg Number"
        placehoder="Business Reg Number"
        control={control}
        name="companyRegNo"
      />

      <App_Input_Text
        title="Business Email"
        placehoder="Business Email"
        control={control}
        name="companyEmail"
      />

      <App_Input_Text
        title="Business Phone Number"
        keyboardType="numeric"
        placehoder="Business Phone Number"
        maxLength={11}
        control={control}
        name="companyPhoneNumber"
      />
    </Fragment>
  );
};

export default Profile_Business_Details_Form;
