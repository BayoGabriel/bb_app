import Phone_Number_Input_With_Contacts from '@/components/shared/Phone_Number_Input_With_Contacts';
import Skeleton from '@/components/shared/Skeleton';
import App_Button from '@/components/ui/buttons/Button';
import Select_Item from '@/components/ui/labels/Select_Item';
import { Network_Loader_Icons } from '@/components/ui/Network_Icon_Loader';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import { data_purchase_form_props } from '@/types/dashboard_types/bills_view_types';
import React from 'react';
import { View } from 'react-native';

const Data_Purchase_Form: React.FC<data_purchase_form_props> = ({
  phone_number,
  handleInput,
  onFocus,
  onBlur,
  isLoading,
  selectedNetwork,
  showLabel,
  maxLength = 11,
  getContacts,
  contactModalRef,
  loaderDataState,
  selectedNetworkData,
  networkRef,
  networkDataRef,
  handleSubmit,
}) => {
  return (
    <View
      style={[
        global_styles.width,
        bills_airtime_first_screen_styles.topContainerStyle,
      ]}
    >
      {/* Phone Input */}
      <Phone_Number_Input_With_Contacts
        value={phone_number}
        label="Phone Number"
        placeholder="Phone Number"
        onChange={handleInput}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={isLoading}
        showLabel={showLabel}
        maxLength={maxLength}
        isLeading={true}
        selectItemPlaceholder={
          selectedNetwork === 'Unknown Network'
            ? 'No Network'
            : selectedNetwork?.title
            ? `${selectedNetwork.title.toUpperCase().slice(0, 7)}${
                selectedNetwork.title.length > 7 ? '...' : ''
              }`
            : 'Select'
        }
        image={selectedNetwork?.image_state}
        onSelectPress={() => networkRef?.current?.expand()}
        showActionButton={true}
        actionButtonLabel="Contacts"
        onActionPress={async () => {
          await getContacts?.();

          setTimeout(() => {
            contactModalRef.current.expand();
          }, 400);
        }}
      />

      {/* Plan Selector */}
      {!loaderDataState ? (
        <Select_Item
          label={'Select Plan'}
          value={selectedNetworkData?.title}
          placeholder={'Select Data plan'}
          logo={
            selectedNetworkData?.title
              ? selectedNetwork?.title?.toUpperCase()?.split('-')[0]
              : ''
          }
          Icon={
            <Network_Loader_Icons
              intialValue={selectedNetworkData?.image_state?.toLowerCase()}
            />
          }
          image_type={true}
          setShowModal={() => {
            networkDataRef.current?.expand();
          }}
        />
      ) : (
        <Skeleton width={'100%'} height={80} />
      )}

      {/* Continue Button */}
      <View style={{ marginTop: 40 }}>
        <App_Button
          title="Continue"
          disable={loaderDataState || !selectedNetworkData?.title}
          onPress={handleSubmit}
        />
      </View>
    </View>
  );
};

export default Data_Purchase_Form;
