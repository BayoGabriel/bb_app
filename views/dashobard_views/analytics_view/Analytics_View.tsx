import analytic_model from '@/api/models/dashboard_model/analytics_models/analytic_model';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import Empty_Container from '@/components/widget/Empty_Container';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { get_image_uri } from '@/utils/get_image_uri';
import React, { Fragment } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import Account_Details from './analytics_view_components/Account_Details';
import Summary_Metrics from './analytics_view_components/Summary_Metrics';
import Visual_Insights from './analytics_view_components/Visual_Insights';

const Analytics_View = () => {
  const { height } = useWindowDimensions();

  const { analytic_data, analytic_loading, account, company } =
    analytic_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Analytics"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View>
            <Account_Details
              setModalCurrency={() => {}}
              handlePress={() => {}}
              src={get_image_uri(company?.companyLogoUrl)}
              image={company?.companyLogoUrl}
              name={
                account?.accountName
                  ? `${account?.accountName?.slice(0, 20)}...`
                  : ''
              }
              account_number={account?.accountNumber || ''}
              amount={account?.balance?.available}
              icon={false}
            />

            <View style={{ height: height * 0.9 }}>
              <ScrollView style={scan_to_pay_styles.mainContainer}>
                <View style={{ paddingBottom: 50 }}>
                  {analytic_loading ? (
                    <List_Skeleton_Loader count={6} height={100} />
                  ) : !Array.isArray(analytic_data) ? (
                    <Empty_Container title="analytics not found." />
                  ) : (
                    analytic_data?.map((item: any, key: any) => (
                      <Summary_Metrics
                        key={key}
                        title={
                          item?.collectionMethod === 'all'
                            ? 'Summary Metrics'
                            : item?.collectionMethod
                        }
                        pending={item?.pendings ?? 0}
                        total_inflow={item?.credits ?? 0}
                        total_outflow={item?.debits ?? 0}
                        net_balance={item?.netBalance ?? 0}
                      />
                    ))
                  )}

                  {/* <Overview_Payment
                  title="Bank Transfer"
                  total_inflow={500000}
                  total_outflow={300000}
                  net
                />
                <Overview_Payment
                  title="Scan and Pay"
                  total_inflow={500000}
                  total_outflow={300000}
                  net
                />
                <Overview_Payment
                  title="Cardless Payment"
                  total_inflow={500000}
                  total_outflow={300000}
                  net
                />
                <Overview_Payment
                  title="POS Payment"
                  total_inflow={500000}
                  total_outflow={300000}
                /> */}

                  {!analytic_loading && (
                    <>
                      {Array.isArray(analytic_data) && (
                        <Visual_Insights
                          outflow={
                            analytic_data?.find(
                              (item: any) => item?.collectionMethod === 'all',
                            )?.debits || 10
                          }
                          inflow={
                            analytic_data?.find(
                              (item: any) => item?.collectionMethod === 'all',
                            )?.credits || 10
                          }
                        />
                      )}
                    </>
                  )}
                </View>
              </ScrollView>
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Analytics_View;
