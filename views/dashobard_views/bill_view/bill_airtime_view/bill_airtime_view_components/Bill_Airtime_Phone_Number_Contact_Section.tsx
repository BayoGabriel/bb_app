import Phone_Number_Input_With_Contacts from '@/components/shared/Phone_Number_Input_With_Contacts';
import App_Button from '@/components/ui/buttons/Button';
import { bills_airtime_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_first_screen_styles';
import global_styles from '@/styles/general_styles/global_style';
import { bill_airtime_phone_number_contact_section_props } from '@/types/dashboard_types/bills_view_types';
import React, { Fragment } from 'react';
import { useWindowDimensions, View } from 'react-native';

const Bill_Airtime_Phone_Number_Contact_Section = ({
  networkRef,
  selected_network,
  airtime_loader,
  getContacts,
  phone_number,
  handleInput,
  onFocus,
  onBlur,
  show_label,
  handle_route,
  contactModalRef,
}: bill_airtime_phone_number_contact_section_props) => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <View
        style={[
          bills_airtime_first_screen_styles.topBottomContainer,
          { height: height * 0.8 },
        ]}
      >
        <View
          style={[
            global_styles.width,
            bills_airtime_first_screen_styles.topContainerStyle,
          ]}
        >
          <Phone_Number_Input_With_Contacts
            value={phone_number}
            label="Phone Number"
            placeholder="Phone Number"
            showLabel={show_label}
            maxLength={11}
            onChange={handleInput}
            onFocus={onFocus}
            onBlur={onBlur}
            disabled={airtime_loader}
            isLeading={true}
            selectItemPlaceholder={
              selected_network === 'Unknown Network'
                ? 'No Network'
                : selected_network?.title
                ? `${selected_network.title.toUpperCase().slice(0, 7)}${
                    selected_network.title.length > 7 ? '...' : ''
                  }`
                : 'Select'
            }
            image={selected_network?.image_state}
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

          <App_Button
            title="Continue"
            disable={airtime_loader || selected_network?.constructor !== Object}
            loading={airtime_loader}
            onPress={handle_route}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Bill_Airtime_Phone_Number_Contact_Section;
