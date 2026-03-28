import { COLORS } from '@/constants/Colors';
import { manage_business_modal_styles } from '@/styles/components_styles/modal_styles/manage_business_modal_Styles';
import { action_buttons_styles } from '@/styles/dashboard_styles/payment_collection_styles/action_button_styles';
import { manage_business_modal_type } from '@/types/components_types/widget_type';
import { get_image_uri } from '@/utils/get_image_uri';
import { BottomSheetFlatList, BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { View } from 'react-native';
import { Progress_Bar_Loader } from '../loaders/Progress_Bar_Loader';
import Skeleton from '../shared/Skeleton';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';
import Manage_Business_Modal_Single_Item from './Manage_Business_Modal_Single_Item';
import Slide_From_Modal_Down_Modal from './Slide_From_Modal_Down_Modal';

const Manage_Business_Modal = forwardRef<
  BottomSheetModal,
  manage_business_modal_type
>(
  (
    {
      businesses,
      handle_select_company,
      handle_manage_business,
      selected_business,
      default_business,
      loaderState,
    },
    ref,
  ) => {
    return (
      <Slide_From_Modal_Down_Modal
        ref={ref}
        size={['50%']}
        indicator_slide={
          loaderState && String(selected_business?.companyID) ? 'none' : 'close'
        }
        modalStyle={manage_business_modal_styles.modalContainer}
        enableOverDrag={false}
        enableDynamicSizing={false}
      >
        {loaderState && String(selected_business?.companyID) && (
          <Progress_Bar_Loader />
        )}

        <View style={manage_business_modal_styles.wrapper}>
          <App_Text
            title="Businesses"
            style={manage_business_modal_styles.header}
          />

          <View style={manage_business_modal_styles.listContainer}>
            <BottomSheetFlatList
              data={businesses}
              keyExtractor={(_: any, i: any) => i.toString()}
              renderItem={({ item }: any) => (
                <>
                  {loaderState &&
                  String(selected_business?.companyID) ===
                    String(item.companyID) ? (
                    <View style={{ marginBottom: 5 }}>
                      <Skeleton width={'100%'} height={70} />
                    </View>
                  ) : (
                    <Manage_Business_Modal_Single_Item
                      {...item}
                      name={item?.companyName}
                      number={item?.accountNumber}
                      balance={`${item?.balance?.available}`}
                      image={item?.companyLogoUrl}
                      logo={get_image_uri(item?.companyLogoUrl)}
                      isSelected={
                        String(default_business?.companyID) ===
                        String(item.companyID)
                      }
                      onSelect={() => {
                        if (loaderState && String(selected_business?.companyID))
                          return;

                        handle_select_company(item);
                      }}
                      container_style={{ marginBottom: 4 }}
                    />
                  )}
                </>
              )}
            />
          </View>

          <View style={manage_business_modal_styles.buttonWrapper}>
            <App_Button
              style={[
                action_buttons_styles.button,
                manage_business_modal_styles.button,
                !String(selected_business?.companyID) &&
                  manage_business_modal_styles.disabledButton,
              ]}
              titleColor={
                String(selected_business?.companyID)
                  ? COLORS.greyBlue
                  : COLORS.grey
              }
              title="Manage Business"
              backgroundColor={COLORS.buttonFaintBGColor}
              onPress={() => {
                if (loaderState && String(selected_business?.companyID)) return;

                handle_manage_business();
              }}
            />
          </View>
        </View>
      </Slide_From_Modal_Down_Modal>
    );
  },
);

export default Manage_Business_Modal;
