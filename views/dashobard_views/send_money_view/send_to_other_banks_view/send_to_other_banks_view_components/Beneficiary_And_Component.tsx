import List_Skeleton_Loader from '@/components/loaders/List_Skeleton_Loader';
import App_Text from '@/components/ui/Text';
import Beneficiaries from '@/components/widget/Beneficiaries';
import Recent_Contact from '@/components/widget/Recent_Contact';
import View_More_Button from '@/components/widget/View_More_Component';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import { beneficiary_and_component_props } from '@/types/dashboard_types/bank_type';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

const Beneficiary_And_Component = ({
  storageName,
  beneficiary_data,
  benficiaryRemoveRef,
  set_remove_beneficiary,
  beneficiary_list_loader,
  recent_transaction = true,
  onPress,
  path,
}: beneficiary_and_component_props) => {
  return (
    <View style={send_money_style.topContainer}>
      <View style={[global_styles.width, { gap: 20 }]}>
        {recent_transaction && (
          <View style={global_styles.marginBottom20}>
            <View
              style={[
                global_styles.rowSpaceBetween,
                global_styles.width,
                global_styles.spacingBottom,
              ]}
            >
              <App_Text
                title={'Recently'}
                style={send_money_style.recentStyle}
              />
            </View>
            <View style={global_styles.rowSpaceBetween}>
              <Recent_Contact storageName={storageName} />
            </View>
          </View>
        )}

        <View>
          <View style={{ gap: 10 }}>
            <App_Text
              title={'Beneficiaries'}
              style={send_money_style.recentStyle}
            />

            {beneficiary_list_loader ? (
              <List_Skeleton_Loader count={3} height={70} />
            ) : (
              <Beneficiaries
                beneficiaryData={beneficiary_data}
                isLoading={false}
                onPressMethod={(item: any) => {
                  set_remove_beneficiary(item);

                  benficiaryRemoveRef.current?.expand();
                }}
                onPress={onPress}
              />
            )}
          </View>

          {!beneficiary_list_loader && (
            <View style={{ marginTop: 20 }}>
              <View_More_Button
                title={'View More'}
                onPress={() => {
                  router.push({
                    pathname: '/dashboard/beneficiary',
                    params: { path },
                  });
                }}
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default Beneficiary_And_Component;
