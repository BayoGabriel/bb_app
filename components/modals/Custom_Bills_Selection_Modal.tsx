import { COLORS } from '@/constants/Colors';
import { custom_bills_selection_modal_styles } from '@/styles/components_styles/modal_styles/custom_bills_selection_modal_styles';
import { custom_bills_selction_modal_interface } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import { forwardRef, Fragment, memo, useCallback } from 'react';
import { Text, View } from 'react-native';
import Cirlce from '../ui/Circle';
import { Network_Loader_Icons } from '../ui/Network_Icon_Loader';
import { Power_Loader_Icons } from '../ui/Power_Icon_Loader';
import App_Text from '../ui/Text';
import { Tv_Icon_Loader } from '../ui/TvIconLoader';

const Custom_Bills_Selction_Modal = forwardRef<
  BottomSheet,
  custom_bills_selction_modal_interface
>(
  (
    {
      title,
      data,
      ComponentStyle,
      onPress,
      HandleItems,
      image = false,
      billsType,
    },
    ref
  ) => {
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={[ComponentStyle]}
        // keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          borderRadius: 30,
        }}
        enableOverDrag={false}
        enablePanDownToClose={false}
        enableHandlePanningGesture={false}
        enableDynamicSizing={false}
        containerStyle={{ margin: 10, borderRadius: 30 }}
        animateOnMount={true}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              onPress={onPress}
              {...props}
            />
          ),
          []
        )}
      >
        <Fragment>
          <BottomSheetView style={custom_bills_selection_modal_styles.firstRow}>
            <App_Text
              title={title}
              style={custom_bills_selection_modal_styles.reviewStyle}
            />

            <View style={custom_bills_selection_modal_styles.contentWrapper}>
              <BottomSheetFlatList
                data={data}
                // estimatedItemSize={100}
                renderItem={({ item }: any) => (
                  <TouchableOpacity
                    onPress={() => HandleItems({ ...item })}
                    style={custom_bills_selection_modal_styles.containerItem}
                  >
                    {!image && (
                      <Fragment>
                        {billsType === 'data' ? (
                          <Network_Loader_Icons
                            intialValue={item?.image_state}
                          />
                        ) : billsType === 'power' ? (
                          <Power_Loader_Icons intialValue={item?.image_state} />
                        ) : billsType === 'reciept' ? (
                          <Cirlce image={item?.image} />
                        ) : (
                          <Tv_Icon_Loader intialValue={item?.image_state} />
                        )}
                      </Fragment>
                    )}

                    <Text style={custom_bills_selection_modal_styles.textStyle}>
                      {item?.title}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </BottomSheetView>
        </Fragment>
      </BottomSheet>
    );
  }
);

export default memo(Custom_Bills_Selction_Modal);
