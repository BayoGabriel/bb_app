import { COLORS } from '@/constants/Colors';
import { account_modal_styles } from '@/styles/components_styles/modal_styles/account_modal_styles';
import { account_modal_interface } from '@/types/components_types/modal_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
  TouchableOpacity,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback } from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import Account_Menu_Item from '../widget/Account_Menu_Item';

const Account_Modal = forwardRef<BottomSheet, account_modal_interface>(
  (
    {
      ComponentStyle,
      onDismiss,
      onPress,
      style,
      menuLeftContainer,
      leadingStyle,
      dataMenu,
      bottomButton = true,
      trailingIcon = false,
      title,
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
        onClose={onDismiss}
        containerStyle={{ margin: 10, borderRadius: 30, marginBottom: 110 }}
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
      >
        <BottomSheetView style={account_modal_styles.ComponentStyle}>
          <>
            <View style={account_modal_styles.titleContainer}>
              <App_Text title={title} style={account_modal_styles.titleStyle} />
            </View>

            <View style={account_modal_styles.accountsAndManageBtnContainer}>
              <View>
                {dataMenu?.map((item: any, index: any) => (
                  <Account_Menu_Item
                    key={index}
                    Icon={item?.icon}
                    title={item?.title}
                    tag={item?.tag}
                    balance={item?.balance}
                    press={() => console.log('Item Pressed')}
                    onPress={onPress}
                    style={style}
                    menuLeftContainer={menuLeftContainer}
                    leadingStyle={leadingStyle}
                    trailingIcon={trailingIcon}
                  />
                ))}
              </View>

              {bottomButton && (
                <TouchableOpacity style={account_modal_styles.manageBtn}>
                  <App_Text
                    title="Manage Accounts"
                    style={account_modal_styles.manageBtnText}
                  />
                </TouchableOpacity>
              )}
            </View>
          </>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default Account_Modal;
