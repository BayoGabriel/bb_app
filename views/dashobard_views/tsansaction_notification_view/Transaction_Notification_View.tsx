import {
  ActivityIndicator,
  RefreshControl,
  useWindowDimensions,
  View,
} from 'react-native';

import notification_model from '@/api/models/dashboard_model/notification_models/notification_model';
import { CIRCLEBOLDLOGO } from '@/assets';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import { Progress_Bar_Loader } from '@/components/loaders/Progress_Bar_Loader';
import Animation from '@/components/widget/Animation';
import Empty_Container from '@/components/widget/Empty_Container';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { transaction_notification_styles } from '@/styles/dashboard_styles/notification_styles/transaction_notification_style';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import { FlashList } from '@shopify/flash-list';
import moment from 'moment';
import { Fragment } from 'react';
import Notify_Card from '../announcement_view/announcement_view_components/Notify_Card';

const Transaction_Notification_View = () => {
  const { height } = useWindowDimensions();

  const {
    notifications,
    notification_isLoading,
    loaderState,
    RefereshPullTransactionHistory,
    refList,

    viewTransaction,

    refresh,

    loadmore,

    sliceText,

    LoadMoreTransactions,

    handle_read_item,

    loaderMessage,
  } = notification_model('transaction');

  return (
    <Fragment>
      <Body_Container
        navTitle="Transactions"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={[send_money_style.bodyContainer, { flex: 1 }]}
        contentStyleWrapper={send_money_style.bodyContentAdvWrapper}
        children={
          <View style={{ height }}>
            {loaderState && <Progress_Bar_Loader />}

            {notification_isLoading ? (
              <List_Skeleton_Loader count={5} height={100} />
            ) : notifications?.length <= 0 ? (
              <Empty_Container title={'Empty History'} />
            ) : (
              <FlashList
                ref={refList}
                data={notifications && notifications}
                // style={transaction_notification_styles.flatContainer}
                keyExtractor={(key: any, index) => index?.toString()}
                contentContainerStyle={
                  transaction_notification_styles.flatInnerContainer
                }
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refresh}
                    onRefresh={RefereshPullTransactionHistory}
                    colors={[COLORS.Primary]}
                  />
                }
                extraData={viewTransaction}
                // estimatedItemSize={50}
                onEndReachedThreshold={0.2}
                onEndReached={LoadMoreTransactions}
                renderItem={({ item }: any) => (
                  <Animation
                    Component={
                      <View style={{ marginBottom: 15 }}>
                        <Notify_Card
                          image={item?.unRead ? CIRCLEBOLDLOGO : CIRCLEBOLDLOGO}
                          read={item?.unRead}
                          title={item.title}
                          subTitle={
                            loaderMessage === item?._id
                              ? item?.text
                              : sliceText(item.text)
                          }
                          date={moment(item?.timeStamp).format(
                            'MMM DD, HH:mm A'
                          )}
                          onPress={() => handle_read_item(item)}
                          viewState={
                            loaderMessage === item?._id ? 'Close' : 'View'
                          }
                        />
                      </View>
                    }
                  />
                )}
                ListFooterComponent={
                  loadmore ? (
                    <ActivityIndicator color={COLORS.Primary} />
                  ) : (
                    <View
                      style={
                        transaction_notification_styles.dataContainerFooterStyle
                      }
                    ></View>
                  )
                }
              />
            )}
          </View>
        }
      />
    </Fragment>
  );
};

export default Transaction_Notification_View;
