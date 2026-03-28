import { Plus_Funds } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { edit_payment_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/edit_payment_styles';
import { edit_payment_type } from '@/types/components_types/ui_types';
import Single_Account from '@/views/dashobard_views/send_money_view/bulk_transfer_view/bulk_payment_group_view.tsx/bulk_payment_group_view_components/Single_Account';
import BottomSheet from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { FlatList, View } from 'react-native';
import Icon_And_Text_Button from '../ui/buttons/Icon_And_Text_Button';
import App_Text from '../ui/Text';
import Empty_Container from '../widget/Empty_Container';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Edit_Payment_Group_Modal = forwardRef<BottomSheet, edit_payment_type>(
  (
    {
      data = [],
      control,
      title,
      officeSalaryRef,
      openDeleteModal,
      isEditing,
      handle_select_account_for_edit,
      on_update_account,
      get_account_id,
      onChangeTextAmount,
      edit_amount,
    },
    ref,
  ) => {
    return (
      <Slide_From_Down_Modal
        ref={ref}
        size={['50%']}
        indicator_slide="close"
        enableDynamicSizing={false}
        enableOverDrag={true}
        enablePanDownToClose={true}
        modalStyle={{
          alignSelf: 'center',
          // width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 15,
        }}
      >
        <View style={edit_payment_styles.content}>
          <App_Text title={title} style={edit_payment_styles.title} />
          <View style={edit_payment_styles.line} />

          <View>
            {data?.length <= 0 ? (
              <Empty_Container title={'group is empty'} />
            ) : (
              <FlatList
                data={data && data}
                style={{ flexDirection: 'column', gap: 10, height: '74%' }}
                contentContainerStyle={{}}
                extraData={data}
                renderItem={({ item }) => (
                  <Single_Account
                    bank={
                      item.isBoldAccount
                        ? 'Boldswitch'
                        : item?.bankName || 'Opay'
                    }
                    control={control}
                    number={item.accountNumber}
                    name={item.accountName}
                    amount={item.amount}
                    openDeleteModal={() => openDeleteModal(item)}
                    isEditing={isEditing}
                    id={item?._id}
                    get_account_id={get_account_id}
                    handle_select_account_for_edit={() =>
                      handle_select_account_for_edit(item)
                    }
                    on_update_account={on_update_account}
                    onChangeTextAmount={onChangeTextAmount}
                    edit_amount={edit_amount}
                  />
                )}
              />
            )}
          </View>
          <View style={edit_payment_styles.btnstyle}>
            <Icon_And_Text_Button
              icon={<Plus_Funds />}
              title="Add Pay Group"
              iconSIze={16}
              titleStyle={{ color: COLORS.RareBlue }}
              onPress={officeSalaryRef}
            />
          </View>
        </View>
      </Slide_From_Down_Modal>
    );
  },
);

export default Edit_Payment_Group_Modal;
