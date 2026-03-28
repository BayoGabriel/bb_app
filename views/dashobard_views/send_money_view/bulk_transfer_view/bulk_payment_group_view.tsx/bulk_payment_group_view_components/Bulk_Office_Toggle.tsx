import App_Toggle from '@/components/widget/App_Toggle';
import { bulk_office_toggle_props } from '@/types/components_types/widget_type';
import React from 'react';
import { Text, View } from 'react-native';

const Bulk_Office_Toggle = ({
  handle_toggle,
  bulkTo,
}: bulk_office_toggle_props) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <App_Toggle
          toggle={bulkTo}
          // updateToggle={() => {
          //   setBulkTo((pre: boolean) => !pre);
          // }}
          updateToggle={handle_toggle}
        />
        <Text
          style={{
            fontSize: 12,
          }}
        >
          BoldSwitch Account
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <App_Toggle toggle={!bulkTo} updateToggle={handle_toggle} />
        <Text
          style={{
            fontSize: 12,
          }}
        >
          Local Banks
        </Text>
      </View>
    </View>
  );
};

export default Bulk_Office_Toggle;
