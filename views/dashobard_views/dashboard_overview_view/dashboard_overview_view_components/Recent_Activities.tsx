import { Credit_Icon, Debit_Icon, Right_Arrow } from '@/assets';
import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import App_Text from '@/components/ui/Text';
import Empty_Container from '@/components/widget/Empty_Container';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { transaction_title_details } from '@/helper_functions/dashboard_helper_function/dashboard_transaction_helper_function/transaction_list_helper_function';
import { recent_activity_type } from '@/types/components_types/widget_type';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  useWindowDimensions,
  View,
} from 'react-native';
import TransactionIconState from '../../transactions_history/transaction_details/transaction_detail_components/Transaction_State_Image';
import Transaction_History_Card from '../../transactions_history/transaction_history_components/Transaction_History_Card';

const Recent_Activities = ({
  data,
  preview = false,
  loading,
  loadmore,
  refList,
  refresh,
  referesh_pull_transactionH_history,
  Load_more_transactions,
}: recent_activity_type) => {
  const { height } = useWindowDimensions();

  const displayData = preview ? data?.slice(0, 3) : data;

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
                    pathname: '/dashboard/transactions/Details',
                    params: { transaction_details: JSON.stringify(item) },
                  })
                }
                title={
                  transaction_title_details(item)?.length > 20
                    ? `${transaction_title_details(item)?.slice(0, 20)}...`
                    : transaction_title_details(item)
                }
                date={new Date(item?.timeStamp).toLocaleString()}
                amount={item?.amount}
                status={item?.status}
                image={<TransactionIconState item={item} />}
                symbol="₦"
                entry={item?.entry}
                containerStyle={
                  !preview ? { backgroundColor: COLORS.Secondary } : undefined
                }
                entryState={item?.entry === 'CREDIT' ? '+' : '-'}
                imageTransaction={
                  item?.entry === 'CREDIT' ? <Credit_Icon /> : <Debit_Icon />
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

      {preview && (
        <Pressable
          onPress={() => router.push('/dashboard/transactions')}
          style={{
            flexDirection: 'row',
            gap: 4,
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            marginBottom: 100,
          }}
        >
          <App_Text
            title="View More"
            style={{ fontSize: SIZES.small, color: COLORS.primaryBlack }}
          />
          <View
            style={{
              height: SIZES.large,
              width: SIZES.large,
              backgroundColor: COLORS.buttonFaintBGColor,
              borderRadius: 9999,
              padding: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Right_Arrow />
          </View>
        </Pressable>
      )}
    </View>
  );
};

export default Recent_Activities;
