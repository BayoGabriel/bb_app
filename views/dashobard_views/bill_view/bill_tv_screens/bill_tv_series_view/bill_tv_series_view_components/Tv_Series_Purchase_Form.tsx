import Phone_Number_Input_With_Contacts from '@/components/shared/Phone_Number_Input_With_Contacts';
import Skeleton from '@/components/shared/Skeleton';
import App_Button from '@/components/ui/buttons/Button';
import Select_Item from '@/components/ui/labels/Select_Item';
import { Tv_Icon_Loader } from '@/components/ui/TvIconLoader';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import { tv_purchase_form_props } from '@/types/dashboard_types/bills_view_types';
import Beneficiary_And_Component from '@/views/dashobard_views/send_money_view/send_to_other_banks_view/send_to_other_banks_view_components/Beneficiary_And_Component';
import React from 'react';
import { View } from 'react-native';

const Tv_Series_Purchase_Form = ({
  card_number,
  handleInput,
  selected_tv,
  tvDataRef,
  onFocus,
  isLoading,
  onBlur,
  loaderDataState,
  handleSubmit,
  show_label,
  set_remove_beneficiary,
  benficiaryRemoveRef,
  beneficiary_list,
  beneficiary_list_loader,
  handle_router_beneficiry_to_transfer,
}: tv_purchase_form_props) => {
  return (
    <View
      style={[
        global_styles.width,
        bills_airtime_first_screen_styles.containerState,
      ]}
    >
      <View style={{ gap: 36 }}>
        <View style={{ gap: 24 }}>
          {isLoading ? (
            <Skeleton width={'100%'} height={80} />
          ) : (
            <Select_Item
              label={''}
              Icon={
                <Tv_Icon_Loader
                  intialValue={selected_tv?.image_state?.toLowerCase()}
                />
              }
              value={selected_tv?.title}
              placeholder={'Select Provider'}
              logo={
                selected_tv?.title
                  ? selected_tv?.title?.toUpperCase()?.split('-')[0]
                  : ''
              }
              image_type={true}
              setShowModal={() => {
                tvDataRef.current?.expand();
              }}
            />
          )}

          <Phone_Number_Input_With_Contacts
            value={card_number}
            label="Smart Card number"
            placeholder="Smart Card number"
            onChange={handleInput}
            onFocus={onFocus}
            onBlur={onBlur}
            disabled={isLoading}
            isLeading={false}
            showLabel={show_label}
            image={selected_tv?.image_state}
            showActionButton={false}
          />
        </View>

        {/* Continue Button */}
        <View style={{}}>
          <App_Button
            title="Continue"
            disable={
              loaderDataState ||
              !selected_tv?.title ||
              !card_number ||
              card_number.length < 5
            }
            onPress={handleSubmit}
          />
        </View>
      </View>

      <Beneficiary_And_Component
        recent_transaction={false}
        beneficiary_data={beneficiary_list?.slice(0, 3)}
        benficiaryRemoveRef={benficiaryRemoveRef}
        set_remove_beneficiary={set_remove_beneficiary}
        beneficiary_list_loader={beneficiary_list_loader}
        path={'bill'}
        onPress={handle_router_beneficiry_to_transfer}
      />
    </View>
  );
};

export default Tv_Series_Purchase_Form;
