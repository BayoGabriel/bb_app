import { bulk_payment_adding_group_model } from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_adding_group_model';
import bulk_payment_group_model from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_group_model';
import Single_Row_Loader from '@/components/widget/Single_Row_Loader';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import React, { Fragment, useState } from 'react';
import { FlatList, View } from 'react-native';
import Single_Payment_Group from './Single_Payment_Group';

const Bulk_Payment_Group_View_Group_Data = () => {
  const [dataLoading, setDataLoading] = useState(false);

  const {
    openDeleteModal,
    set_get_group_id,
    openEditModal,
    handle_select_group,
    handle_bulk_transfer,
  } = bulk_payment_group_model();

  const { group_data, group_loader } = bulk_payment_adding_group_model();

  return (
    <Fragment>
      <View style={bulk_transfer_styles.dataInnerContainerStyle}>
        {group_loader ? (
          <FlatList
            data={[0, 0, 0, 0, 0, 1, 2, 3, 4]}
            keyExtractor={(_: any, index: any) => index.toString()}
            style={bulk_transfer_styles.loadingStyle}
            renderItem={() => <Single_Row_Loader />}
          />
        ) : (
          <>
            <FlatList
              data={group_data && group_data}
              style={{ flexDirection: 'column', gap: 10 }}
              contentContainerStyle={{ paddingBottom: 180 }}
              keyExtractor={(_: any, index: any) => index.toString()}
              extraData={group_data}
              renderItem={({ item }) => (
                <Single_Payment_Group
                  title={item?.groupName}
                  amount={`${item.accounts.reduce(
                    (acc: number, account: any) => acc + account.amount,
                    0,
                  )}`}
                  beneficiaries={item.accounts.length}
                  loading={dataLoading}
                  openDeleteModal={() => {
                    set_get_group_id({ id: item?._id });

                    openDeleteModal();
                  }}
                  openEditModal={async () => {
                    await handle_select_group(item.accounts, item?._id);

                    openEditModal();
                  }}
                  handleOpenOfficeSalary={() => handle_bulk_transfer(item)}
                />
              )}
            />
          </>
        )}
      </View>
    </Fragment>
  );
};

export default Bulk_Payment_Group_View_Group_Data;
