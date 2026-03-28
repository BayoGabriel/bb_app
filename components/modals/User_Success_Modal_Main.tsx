import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';
import User_Success_Modal from './User_Success_Modal';
import { user_success_modal_main_type } from '@/types/components_types/modal_type';


const User_Success_Modal_Main = forwardRef<
  BottomSheetModal,
  user_success_modal_main_type
>(({ onPress, amount }, ref) => {
  return (
    <Slide_From_Down_Modal
      ref={ref}
      size={['50%']}
      indicator_slide="close"
      modalStyle={{
        alignSelf: 'center',
        width: '95%',
        marginHorizontal: 10,
        marginBottom: 30,
        borderRadius: 30,
      }}
    >
      <User_Success_Modal
        onPress={onPress}
        amount={amount}
      />
    </Slide_From_Down_Modal>
  );
});

export default User_Success_Modal_Main;
