import Phone_Number_Input_With_Contacts from '@/components/shared/Phone_Number_Input_With_Contacts';
import Skeleton from '@/components/shared/Skeleton';
import App_Button from '@/components/ui/buttons/Button';
import Select_Item from '@/components/ui/labels/Select_Item';
import { Power_Loader_Icons } from '@/components/ui/Power_Icon_Loader';
import Animation from '@/components/widget/Animation';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import { power_purchase_form_props } from '@/types/dashboard_types/bills_view_types';
import Beneficiary_And_Component from '@/views/dashobard_views/send_money_view/send_to_other_banks_view/send_to_other_banks_view_components/Beneficiary_And_Component';
import React from 'react';
import { View } from 'react-native';
import RadioGroup from 'react-native-radio-buttons-group';

const Power_Purchase_Form = ({
  power_number,
  handleInput,
  selected_power,
  powerDataRef,
  onFocus,
  isLoading,
  onBlur,
  loaderDataState,
  handleSubmit,
  show_label,
  setSelectedId,
  selectedId,
  radioButtons,
  set_remove_beneficiary,
  benficiaryRemoveRef,
  beneficiary_list,
  beneficiary_list_loader,
  handle_router_beneficiry_to_transfer,
}: power_purchase_form_props) => {
  console.log(selected_power?.title, power_number, 'selectedId_selectedId');

  return (
    <View
      style={[
        global_styles.width,
        bills_airtime_first_screen_styles.containerState,
      ]}
    >
      <View style={{ gap: 36 }}>
        <View style={{ gap: 24 }}>
          <Animation
            Component={
              <View style={bills_airtime_first_screen_styles.top_Adv_Container}>
                <View style={global_styles.width}>
                  <RadioGroup
                    radioButtons={radioButtons}
                    onPress={setSelectedId}
                    selectedId={selectedId}
                    layout="row"
                    containerStyle={
                      bills_airtime_first_screen_styles.radioButtonContainer
                    }
                    labelStyle={
                      bills_airtime_first_screen_styles.radioButtonLabel
                    }
                  />
                </View>
              </View>
            }
          />

          {isLoading ? (
            <Skeleton width={'100%'} height={80} />
          ) : (
            <Select_Item
              label={''}
              Icon={
                <Power_Loader_Icons
                  intialValue={selected_power?.image_state?.toLowerCase()}
                />
              }
              value={selected_power?.title}
              placeholder={'Select Provider'}
              image_type={true}
              setShowModal={() => {
                powerDataRef.current?.expand();
              }}
            />
          )}

          <Phone_Number_Input_With_Contacts
            value={power_number}
            label="Smart Card number"
            placeholder="Smart Card number"
            onChange={handleInput}
            onFocus={onFocus}
            onBlur={onBlur}
            disabled={isLoading}
            isLeading={false}
            showLabel={show_label}
            image={selected_power?.image_state}
            showActionButton={false}
          />
        </View>

        {/* Continue Button */}
        <View style={{}}>
          <App_Button
            title="Continue"
            disable={
              !selected_power?.title || !power_number || power_number.length < 5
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

export default Power_Purchase_Form;
