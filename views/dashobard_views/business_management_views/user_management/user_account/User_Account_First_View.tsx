import update_user_level_model from '@/api/models/dashboard_model/business_management/update_user_level_model';
import { User_Icon } from '@/assets';
import Cancel_Circle from '@/assets/svgs/Cancel_Circle';
import App_Button from '@/components/ui/buttons/Button';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { roles_options } from '@/constants/data/dashboard_data/role_options';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { user_profile_styles } from '@/styles/dashboard_styles/business_management_styles/user_profile_style';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import React, { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Radio_Button from '../add_user_views/add_user_components/Radio_Button';

const User_Account_First_View = () => {
  const {
    handleOpenBlockUserModal,
    selected,
    setSelected,
    handleOpenChangeRoleModal,
    select_company_user,
  } = update_user_level_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="User's Account"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View>
            <View style={user_account_styles.topProfile}>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
              >
                <View style={user_profile_styles.icon}>
                  <User_Icon />
                </View>

                <Text_And_Loading_Text
                  firstText={'098765432'}
                  secondText={'Manager'}
                  firstTextStyle={user_account_styles.businessTextFirstName}
                  secondTextStyle={user_account_styles.businessTextSecondName}
                />
              </View>

              <Pressable
                style={{
                  paddingHorizontal: SIZES.xSmall,
                  backgroundColor: COLORS.pureParlColor,
                  alignSelf: 'flex-start',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingVertical: SIZES.xSmall,
                  borderRadius: SIZES.majorSmall,
                }}
                onPress={handleOpenBlockUserModal}
              >
                <View style={{ width: 24, height: 24 }}>
                  <Cancel_Circle />
                </View>
                <App_Text
                  title={
                    select_company_user?.status?.toLowerCase() === 'pending'
                      ? 'Activate User'
                      : select_company_user?.status?.toLowerCase() === 'active'
                      ? 'Block User'
                      : 'Activate User'
                  }
                  style={{
                    color: COLORS.perlRed,
                    fontSize: SIZES.small,
                    fontWeight: 'normal',
                    // width: "auto",
                  }}
                />
              </Pressable>
            </View>

            <View style={scan_to_pay_styles.mainContainer}>
              <View style={user_management_styles.rolesContainer}>
                <App_Text
                  title="Edit Roles and Permissions"
                  style={user_management_styles.rolesTitle}
                />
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
          <View style={{ paddingHorizontal: 20 }}>
            <App_Button
              title="Save Changes"
              onPress={handleOpenChangeRoleModal}
            />
          </View>
        }
      />
    </Fragment>
  );
};

export default User_Account_First_View;

export const business_management_styles = StyleSheet.create({});

const user_account_styles = StyleSheet.create({
  topProfile: {
    backgroundColor: COLORS.white,
    marginTop: SIZES.large,
    flex: 1,
    gap: SIZES.large,
    paddingVertical: SIZES.lmxLarge,
    paddingHorizontal: SIZES.xxLarge,
    marginBottom: SIZES.lxLarge,
  },

  profilePicText: { color: COLORS.RareBlue, fontSize: SIZES.xxLarge },

  businessTextFirstName: {
    color: COLORS.midnightBlue,
    fontSize: SIZES.medium,
    fontWeight: '500',
  },

  businessTextSecondName: {
    color: COLORS.steelBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },
});

export const user_management_styles = StyleSheet.create({
  btn: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: COLORS.primaryBlack,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  mainContainer: {
    width: '100%',
    marginHorizontal: 'auto',
    flexDirection: 'column',
    gap: SIZES.xSmall,
  },
  textContainer: {
    padding: SIZES.medium,
    gap: SIZES.nutralSize,
    backgroundColor: COLORS.white,
    width: '100%',
    marginHorizontal: 'auto',
  },
  firstTextStyle: {
    fontSize: SIZES.large,
    fontWeight: 600,
    color: COLORS.primaryBlack,
  },
  secondTextStyle: {
    color: COLORS.grey,
    fontSize: SIZES.medium,
    fontWeight: 400,
  },
  rolesContainer: {
    flexDirection: 'column',
    gap: 20,
    padding: SIZES.miniSmall,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.small,
    borderWidth: 1,
    borderColor: COLORS.snowWhite,
    marginHorizontal: SIZES.small,
  },
  rolesTitle: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.midnightBlue,
  },
});
