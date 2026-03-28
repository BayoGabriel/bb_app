import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import get_total_notification_count_model from '@/api/models/dashboard_model/notification_models/get_total_notification_count_model';
import { Profile_Icon } from '@/assets/svgs/Profile_Icon';
import { SIZES } from '@/constants/font_size';
import { overview_index_styles } from '@/styles/dashboard_styles/OverviewIndexStyles';
import { tab_template_style } from '@/styles/dashboard_styles/template_styles';
import { children_node } from '@/types/general_types/general_type';
import { router } from 'expo-router';
import React, { memo } from 'react';
import {
  RefreshControl,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import App_Bar from '../components/shared/App_Bar';

const Overview_Wrapper = ({ children }: children_node) => {
  const { height } = useWindowDimensions();

  const { userData, refreshing, onRefresh } = dashboard_overview_model();

  const { notifications_unread_count } = get_total_notification_count_model();

  return (
    <>
      <View style={overview_index_styles.container}>
        <View style={[tab_template_style.container]}>
          {/* <StatusBar style="auto" /> */}
          <App_Bar
            prifile_with_image={true}
            ProfileIcon={Profile_Icon}
            onPressable={() => {
              // router.push('/home/Overview');
            }}
            titleAdditional={`Welcome${
              userData?.firstName
                ? `, ${userData?.firstName?.slice(0, 12)}${
                    userData?.firstName?.length > 11 ? '...' : ''
                  }`
                : ''
            }!`}
            trailingOnPress={() => {
              router.push('/dashboard/messages');
            }}
            Badge={true}
            counter={notifications_unread_count}
            titleStyle={{ fontSize: SIZES.medium }}
          />

          <>
            <ScrollView
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              showsVerticalScrollIndicator={false}
            >
              <View style={overview_index_styles.mainContainer}>
                {children}
                <View
                  style={[
                    overview_index_styles.belowCardSections,
                    { gap: height <= 667 ? 15 : 30 },
                  ]}
                >
                  {/* <No_Beneficiaries
                      toDoMenu={to_do_menu}
                      title={'Recent Transactions'}
                    /> */}
                </View>
              </View>
            </ScrollView>
          </>
        </View>
      </View>
    </>
  );
};

export default memo(Overview_Wrapper);
