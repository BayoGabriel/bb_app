import owner_model from '@/api/models/dashboard_model/profile_model/owners_model';
import { Profile_Eclipse } from '@/assets';
import App_Text from '@/components/ui/Text';
import Profile_Initial_Avatar from '@/components/widget/Profile_Initial_Avatar';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { manage_business_major_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/business_details_major_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { router } from 'expo-router';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import Action_Link_Card from '../../payment_collection/scan_to_pay_view/scan_to_pay_view_components/Link_To_Face_Pay';

const Owner_Profile_View = () => {
  const { userData, default_company, account } = owner_model();

  console.log(default_company, 'userDatas____userDat_default_company');

  return (
    <Fragment>
      <Body_Container
        navTitle="Owner Profile"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View style={scan_to_pay_styles.mainContainer}>
            <App_Text
              title="Owner Details"
              style={{
                fontWeight: '600',
                fontSize: SIZES.xmedium,
                color: COLORS.midnightBlue,
                marginTop: 20,
              }}
            />
            <View
              style={{
                backgroundColor: COLORS.white,
                paddingVertical: SIZES.xLarge,
                paddingHorizontal: SIZES.xLarge,
                marginTop: 6,
                borderWidth: 1,
                borderRadius: SIZES.small,
                borderColor: COLORS.VisionSubColor,
                gap: 6,
              }}
            >
              <View
                style={{
                  marginTop: SIZES.large,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <View style={{ gap: 6 }}>
                  <App_Text
                    title="Owner Name"
                    style={{ fontWeight: 'normal', fontSize: SIZES.small }}
                  />
                  <App_Text
                    title={
                      userData?.firstName
                        ? `${userData?.firstName} ${userData?.lastName}`
                        : '...'
                    }
                    style={{ fontWeight: '600', fontSize: SIZES.xminiSmall }}
                  />
                </View>
                {/* <Pressable style={{ width: 60, height: 60 }}>
                  <Profile1_Icon />
                </Pressable> */}
                <Profile_Initial_Avatar
                  value={userData?.firstName}
                  onPress={() => {}}
                  avatarStyle={manage_business_major_styles.topAdvProfile}
                  textStyle={manage_business_major_styles.profilePicText}
                  subtitleStyle={manage_business_major_styles.profile_pic_text}
                />
              </View>
              <View
                style={{
                  marginTop: SIZES.large,
                  gap: 6,
                }}
              >
                <App_Text
                  title="Owner Phone Number"
                  style={{ fontWeight: 'normal', fontSize: SIZES.small }}
                />
                <App_Text
                  title={
                    userData?.phoneNumber ? `${userData?.phoneNumber}` : '...'
                  }
                  style={{ fontWeight: '600', fontSize: SIZES.xminiSmall }}
                />
              </View>
              <View
                style={{
                  marginTop: SIZES.large,
                  gap: 1,
                }}
              >
                <App_Text
                  title="Owner Email Address"
                  style={{ fontWeight: 'normal', fontSize: SIZES.small }}
                />
                <App_Text
                  title={userData?.email ? `${userData?.email}` : '...'}
                  style={{ fontWeight: '600', fontSize: SIZES.xminiSmall }}
                />
              </View>
              {/* <View
                style={{
                  marginTop: SIZES.large,
                  gap: 1,
                }}
              >
                <App_Text
                  title="Owner Phone Number"
                  style={{ fontWeight: 'normal', fontSize: SIZES.small }}
                />
                <App_Text
                  title="......"
                  style={{ fontWeight: '600', fontSize: SIZES.xminiSmall }}
                />
              </View> */}
            </View>

            {account &&
              default_company?.accessLevel?.toLowerCase() !== 'employee' && (
                <Action_Link_Card
                  firstText={'Other Business Owners'}
                  secondText={'See details of other owners.'}
                  icon={
                    <View style={{ width: 24, height: 24 }}>
                      <Profile_Eclipse />
                    </View>
                  }
                  onPress={() => {
                    router.push({
                      pathname: '/dashboard/profile/business_management',
                      //   params: { companyID: companyData?._id },
                    });
                  }}
                />
              )}
          </View>
        }
      />
    </Fragment>
  );
};

export default Owner_Profile_View;
