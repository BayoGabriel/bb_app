import pending_payment_model from '@/api/models/dashboard_model/collect_payment_model/pending_payment_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import App_Text from '@/components/ui/Text';
import Empty_Container from '@/components/widget/Empty_Container';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import global_styles from '@/styles/general_styles/global_style';
import React, { Fragment } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Pending_Payment_Card from './pending_payment_components/Pending_Payment_Card';

const Pending_Payment_View = () => {
  const {
    pending_payment_data,
    pending_payment_loader,
    on_route_to_details,
    default_company,
  } = pending_payment_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Pending Payment"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View>
            <View
              style={[
                global_styles.marginBottom20,
                {
                  backgroundColor: COLORS.white,
                  paddingVertical: 20,
                  paddingHorizontal: 20,
                },
              ]}
            >
              <App_Text
                title={`View and manage all ongoing or pending payment collections.`}
                style={bulk_transfer_styles.topTitleStyle}
              />
            </View>
            <View
              style={[
                scan_to_pay_styles.mainContainer,
                { marginTop: 5, gap: 15 },
              ]}
            >
              {pending_payment_loader ? (
                <List_Skeleton_Loader count={5} height={100} />
              ) : (
                <FlatList
                  data={pending_payment_data}
                  keyExtractor={(item, index) => index?.toString()}
                  renderItem={({ item, index }) => (
                    <TouchableOpacity
                      onPress={() => on_route_to_details(item)}
                      key={index}
                    >
                      <Pending_Payment_Card
                        data={item}
                        default_company={default_company}
                      />
                    </TouchableOpacity>
                  )}
                  ListEmptyComponent={() => (
                    <Empty_Container
                      title={'No beneficiaries have been saved'}
                    />
                  )}
                />
              )}
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Pending_Payment_View;
