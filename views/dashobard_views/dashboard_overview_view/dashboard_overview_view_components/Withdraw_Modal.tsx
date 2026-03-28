import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import Slide_From_Modal_Down_Modal from '@/components/modals/Slide_From_Modal_Down_Modal';
import Send_Money_Item from '@/components/widget/Send_Money_Item';
import { COLORS } from '@/constants/Colors';
import { withdrawal_modal_details } from '@/constants/data/dashboard_data/dashboard_data';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import React, { forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';

const WIthdraw_Modal = forwardRef<BottomSheetModal>((props, ref) => {
  const { handleCloseSendMoneyModalRef, removeItem } =
    dashboard_overview_model();

  return (
    <Slide_From_Modal_Down_Modal
      ref={ref}
      size={['38%']}
      indicator_slide="close"
      modalStyle={{
        alignSelf: 'center',
        width: '95%',
        marginHorizontal: 10,
        marginBottom: 30,
        borderRadius: 15,
      }}
    >
      <View style={styles.content}>
        {withdrawal_modal_details.map((item: any, index: any) => {
          return (
            <Send_Money_Item
              key={index}
              icon={item.icon}
              title={item.title}
              image={item.image}
              tag={item.description}
              onPress={() => {
                if (
                  item?.title?.toLowerCase() === 'bulk transfer to boldswitch'
                ) {
                  removeItem();
                }

                router.push(`/dashboard/${item.route}` as any);
                handleCloseSendMoneyModalRef();
              }}
            />
          );
        })}
      </View>
    </Slide_From_Modal_Down_Modal>
  );
});

export default WIthdraw_Modal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.black,
  },
});
