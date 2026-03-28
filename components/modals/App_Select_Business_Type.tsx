import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { app_select_business_type_type } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { app_select_business_type_style } from '../../styles/components_styles/modal_styles/app_select_business_type_styles';
import Business_Type_Item_Selection from '../widget/Business_Type_Item_Selection';
import Search_Input_Selection from '../widget/Search_Input_Selection';

const App_Select_Business_Type = forwardRef<
  BottomSheet,
  app_select_business_type_type
>(({ title, handlePress, data, placeHolder, hasSearch = false, size }, ref) => {
  const { width, height } = useWindowDimensions();

  const checker = { width: width, height: height };
  const [filter, setFilter] = useState('');

  const filteredData = data?.filter((item: any) =>
    item.label.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={size || ['40%']}
      backgroundStyle={{
        backgroundColor: COLORS.white,
        borderRadius: 30,
      }}
      enableOverDrag={false}
      enableDynamicSizing={false}
      enablePanDownToClose={false}
      containerStyle={{ margin: 10, borderRadius: 30 }}
      animateOnMount={true}
      backdropComponent={useCallback(
        (props: any) => (
          <BottomSheetBackdrop
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            {...props}
            pressBehavior={'close'}
          />
        ),
        []
      )}
    >
      <BottomSheetView
        style={[app_select_business_type_style.componentStyle, checker]}
      >
        <View style={app_select_business_type_style.ComponentStyleWrapper}>
          <App_Text
            title={title}
            style={app_select_business_type_style.reviewStyle}
          />

          {hasSearch && (
            <Search_Input_Selection
              placeholder="Search..."
              value={filter}
              onChangeText={setFilter}
            />
          )}

          <View style={app_select_business_type_style.firstRow}>
            <BottomSheetFlatList
              data={filteredData || data}
              renderItem={({ item }) => (
                <Business_Type_Item_Selection
                  item={item}
                  onPress={handlePress}
                />
              )}
            />
          </View>
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
});

export default App_Select_Business_Type;
