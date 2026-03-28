import App_Text from '@/components/ui/Text';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import global_styles from '@/styles/general_styles/global_style';
import { bulk_transfer_header_props } from '@/types/dashboard_types/bank_type';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const Bulk_Transfer_Header: React.FC<bulk_transfer_header_props> = ({
  title,
  listTitle = 'Payment Group List',
  hasBulkItems = false,
  onClearAll,
  containerStyle,
}) => {
  return (
    <View style={[bulk_transfer_styles.topContainer, containerStyle]}>
      <View style={global_styles.marginBottom20}>
        <App_Text title={title} style={bulk_transfer_styles.topTitleStyle} />
      </View>

      <View style={bulk_transfer_styles.topButtonsContainer}>
        <App_Text title={listTitle} style={bulk_transfer_styles.buttonTitle} />

        {hasBulkItems && (
          <TouchableOpacity
            onPress={onClearAll}
            style={bulk_transfer_styles.clearAll}
          >
            <App_Text
              title="Clear All"
              style={bulk_transfer_styles.clearAllText}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Bulk_Transfer_Header;
