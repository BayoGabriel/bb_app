import { Credit_Icon, Debit_Icon } from '@/assets';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import Empty_Container from '@/components/widget/Empty_Container';
import { COLORS } from '@/constants/Colors';
import { pos_transaction_title_details } from '@/helper_functions/dashboard_helper_function/dashboard_transaction_helper_function/transaction_list_helper_function';
import { recent_activity_type } from '@/types/components_types/widget_type';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  useWindowDimensions,
  View,
} from 'react-native';
import { Pos_Transaction_Icon_State } from '../transaction_details/transaction_detail_components/Transaction_State_Image';
import Transaction_History_Card from './Transaction_History_Card';

const Pos_Recent_Activities = ({
  data,
  preview = false,
  loading,
  loadmore,
  refList,
  refresh,
  referesh_pull_transactionH_history,
  Load_more_transactions,
  default_company,
}: recent_activity_type) => {
  const { height } = useWindowDimensions();

  const displayData = data;

  return (
    <View style={{ height: height * 0.68 }}>
      {loading ? (
        <List_Skeleton_Loader count={8} height={90} />
      ) : (
        <FlashList
          ref={refList}
          data={displayData && displayData}
          keyExtractor={(key: any, index) => index?.toString()}
          contentContainerStyle={{
            paddingBottom: preview ? 0 : 50,
            gap: 20,
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refresh}
              onRefresh={referesh_pull_transactionH_history}
              colors={[COLORS.Primary]}
            />
          }
          extraData={displayData}
          // estimatedItemSize={50}
          onEndReachedThreshold={0}
          onEndReached={Load_more_transactions}
          renderItem={({ item, index }: any) => (
            <View style={{ marginBottom: 20 }}>
              <Transaction_History_Card
                key={index}
                onPress={() =>
                  router.push({
                    pathname: '/dashboard/payment_collection/Scan_And_Pay',
                    params: { payment_data: JSON.stringify(item) },
                  })
                }
                title={
                  pos_transaction_title_details(item)?.length > 20
                    ? `${pos_transaction_title_details(item)?.slice(0, 20)}...`
                    : pos_transaction_title_details(item)
                }
                date={new Date(item?.created_at).toLocaleString()}
                amount={item?.amount}
                status={item?.status}
                image={
                  <Pos_Transaction_Icon_State
                    item={item}
                    default_company={default_company}
                  />
                }
                symbol="₦"
                entry={item?.collectionMethod?.toUpperCase()}
                containerStyle={
                  !preview ? { backgroundColor: COLORS.Secondary } : undefined
                }
                entryState={
                  item?.status === 'cancelled' || item?.status === 'failed'
                    ? '-'
                    : item?.status === 'pending' ||
                        item?.status === 'processing'
                      ? ''
                      : '+'
                }
                imageTransaction={
                  item?.status === 'cancelled' || item?.status === 'failed' ? (
                    <Debit_Icon />
                  ) : (
                    <Credit_Icon />
                  )
                }
                imageTransaction_function={
                  item?.status === 'pending' || item?.status === 'processing'
                    ? false
                    : true
                }
              />
            </View>
          )}
          ListFooterComponent={
            loadmore ? (
              <ActivityIndicator color={COLORS.Primary} />
            ) : (
              <View></View>
            )
          }
          ListEmptyComponent={() => (
            <Empty_Container title={'No data found.'} />
          )}
        />
      )}
    </View>
  );
};

export default Pos_Recent_Activities;
