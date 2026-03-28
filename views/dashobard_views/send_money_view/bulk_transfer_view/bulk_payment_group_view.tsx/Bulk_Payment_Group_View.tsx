import { bulk_payment_adding_group_model } from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_adding_group_model';
import bulk_payment_group_model from '@/api/models/dashboard_model/send_money_model/bulk_transfer/bulk_payment_group_model';
import { Big_Plus_Icon } from '@/assets';
import Single_Row_Loader from '@/components/widget/Single_Row_Loader';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Bulk_Payment_Group_Body from './bulk_payment_group_view_components/Bulk_Payment_Group_Body';
import Bulk_Payment_Group_View_Add_Group_Component from './bulk_payment_group_view_components/Bulk_Payment_Group_View_Add_Group_Component';
import Bulk_Payment_Group_View_Group_Data from './bulk_payment_group_view_components/Bulk_Payment_Group_View_Group_Data';

const Bulk_Payment_Group_View = () => {
  const { handleOpenAddGroup } = bulk_payment_group_model();

  const { group_data, group_loader } = bulk_payment_adding_group_model();

  return (
    <>
      <Body_Container
        navTitle="Payment Group"
        MainContainer={bulk_transfer_styles.bodyContainer}
        contentStyleWrapper={bulk_transfer_styles.bodyContentWrapper}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        scroll={false}
        children={
          <View style={bulk_transfer_styles.maiinContainer}>
            <TouchableOpacity
              style={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                position: 'absolute',
                bottom: 0,
                right: 20,
                zIndex: 10,
              }}
              onPress={handleOpenAddGroup}
            >
              <Big_Plus_Icon />
            </TouchableOpacity>
            <Bulk_Payment_Group_Body />

            {group_loader ? (
              <FlatList
                data={[0, 0, 0, 0, 0, 1, 2, 3, 4]}
                keyExtractor={(_: any, index: any) => index.toString()}
                style={bulk_transfer_styles.loadingStyle}
                contentContainerStyle={bulk_transfer_styles.loadingStyle}
                renderItem={() => <Single_Row_Loader height={150} />}
              />
            ) : !group_data || group_data?.length === 0 ? (
              <Bulk_Payment_Group_View_Add_Group_Component />
            ) : (
              <>
                <View
                  // showsVerticalScrollIndicator={false}
                  style={[bulk_transfer_styles.dataContainerStyle]}
                >
                  <Bulk_Payment_Group_View_Group_Data />
                </View>
              </>
            )}
          </View>
        }
      />
    </>
  );
};

export default Bulk_Payment_Group_View;
