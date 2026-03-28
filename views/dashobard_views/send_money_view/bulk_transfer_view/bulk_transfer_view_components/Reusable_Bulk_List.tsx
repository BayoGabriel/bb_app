import { Plus_Funds } from '@/assets';
import Icon_And_Text_Button from '@/components/ui/buttons/Icon_And_Text_Button';
import Single_Row_Loader from '@/components/widget/Single_Row_Loader';
import { COLORS } from '@/constants/Colors';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { reusable_bulk_list_props } from '@/types/dashboard_types/bank_type';
import React from 'react';
import { View } from 'react-native';

/**
 * A reusable scrollable list component for bulk transfers.
 * Supports loading skeletons, dynamic list rendering, and an "Add" button.
 */
const Reusable_Bulk_List = <T extends any>({
  data,
  loading = false,
  renderItem,
  addButtonTitle = 'Add Pay Group',
  onAddPress,
  containerStyle,
  showAddButton = true,
}: reusable_bulk_list_props<T>) => {
  return (
    <View
      // showsVerticalScrollIndicator={false}
      style={[bulk_transfer_styles.dataContainerStyle, containerStyle]}
    >
      <View style={bulk_transfer_styles.dataInnerContainerStyle}>
        {loading ? (
          <View style={bulk_transfer_styles.loadingStyle}>
            {Array.from({ length: 8 }, (_, i) => i).map((_, key) => (
              <Single_Row_Loader key={key} />
            ))}
          </View>
        ) : (
          <View style={{ gap: 15 }}>
            {/* <FlatList
              data={data}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderItem}
              style={{ flexDirection: 'column', gap: 10 }}
            /> */}

            <View style={{ flexDirection: 'column', gap: 10 }}>
              {data?.map((item, index) => renderItem({ item, index }))}
            </View>

            {showAddButton && onAddPress && (
              <Icon_And_Text_Button
                icon={<Plus_Funds />}
                title={addButtonTitle}
                iconSIze={16}
                titleStyle={{ color: COLORS.RareBlue }}
                onPress={onAddPress}
              />
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default Reusable_Bulk_List;
