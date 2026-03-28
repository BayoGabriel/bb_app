import { COLORS } from '@/constants/Colors';
import { custom_selection_modal_styles } from '@/styles/components_styles/ui_styles/custom_selection_modal_styles';
import { review_interface } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlashList,
  BottomSheetView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { Text, View } from 'react-native';
import Cirlce from '../ui/Circle';
import App_Text from '../ui/Text';

const Custom_Selction_Modal = forwardRef<BottomSheet, review_interface>(
  (
    {
      ComponentStyle,
      onDismiss,
      title,
      data,
      HandleItems,
      image = false,
      function_icon = false,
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
        enableDynamicSizing={false}
        onClose={onDismiss}
        containerStyle={{ margin: 10, borderRadius: 30 }}
        animateOnMount={true}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
            />
          ),
          []
        )}
        // style={{ backgroundColor: 'transparent' }}
      >
        <BottomSheetView style={custom_selection_modal_styles.ComponentStyle}>
          <>
            <View style={custom_selection_modal_styles.firstRow}>
              <App_Text
                title={title}
                style={custom_selection_modal_styles.reviewStyle}
              />

              <View style={custom_selection_modal_styles.contentWrapper}>
                <BottomSheetFlashList
                  data={data}
                  // estimatedItemSize={100}
                  renderItem={({ item }: any) => {
                    const Function_Icon = item?.image;

                    return (
                      <TouchableOpacity
                        onPress={() => {
                          HandleItems({ ...item });
                        }}
                        style={custom_selection_modal_styles.containerItem}
                      >
                        {!image && (
                          <>
                            {function_icon ? (
                              <View style={{ width: 30, height: 30 }}>
                                <Function_Icon />
                              </View>
                            ) : (
                              <Cirlce image={item?.image} />
                            )}
                          </>
                        )}

                        <Text style={custom_selection_modal_styles.textStyle}>
                          {item?.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </View>
          </>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default Custom_Selction_Modal;
