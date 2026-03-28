import add_user_management_model from '@/api/models/dashboard_model/business_management/add_user_management_model';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { roles_options } from '@/constants/data/dashboard_data/role_options';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { add_user_management_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/user_management_styles';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Add_User_Action_Buttons from './add_user_components/Add_User_Action_Buttons';
import Invite_User_Inputs from './add_user_components/Invite_User_Inputs';
import Radio_Button from './add_user_components/Radio_Button';

const Add_User_View = () => {
  const { handle_form_submit, control, formState, selected, setSelected } =
    add_user_management_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Add Users"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles?.app_bar_main_adv_others_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={add_user_management_styles.mainContainer}>
            <Text_And_Loading_Text
              firstText="Add Users and Assign Roles"
              secondText={
                'Invite users to your business and assign their roles and permissions'
              }
              firstTextStyle={add_user_management_styles.firstTextStyle}
              secondTextStyle={add_user_management_styles.secondTextStyle}
              containerStyle={add_user_management_styles.textContainer}
            />

            <Invite_User_Inputs control={control} />

            <View style={add_user_management_styles.rolesContainer}>
              <App_Text
                title="Assign Roles and Permissions"
                style={add_user_management_styles.rolesTitle}
              />

              <View style={{ gap: 16 }}>
                {roles_options.map((opt) => (
                  <Radio_Button
                    key={opt.id}
                    title={opt.title}
                    description={opt.description}
                    selected={selected === opt.id}
                    onPress={() => setSelected(opt.id)}
                  />
                ))}
              </View>
            </View>
          </View>
        }
        LowerContent={
          <Add_User_Action_Buttons
            onCancelOrDone={() => {}}
            onRegenerate={handle_form_submit}
            status=""
            disable_cancel={false}
            disable_send={!formState?.isValid || !selected}
          />
        }
      />
    </Fragment>
  );
};

export default Add_User_View;
