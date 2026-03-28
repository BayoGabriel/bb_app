import { delete_modal_reusable_build_props } from '@/types/components_types/widget_type';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import Delete_Modal_Reusable_Build from '../modal_builder/Delete_Modal_Reusable_Build';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Delete_Reusable_Modal = forwardRef<
  BottomSheetModal,
  delete_modal_reusable_build_props
>(
  (
    {
      closeDeleteModal,
      onPress,
      color,
      title,
      sub_title,
      firstText,
      secondText,
      size,
      info_icon,
      titleColor,
    },
    ref
  ) => {
    return (
      <Slide_From_Down_Modal
        ref={ref}
        size={[size || '35%']}
        indicator_slide="close"
        modalStyle={{
          alignSelf: 'center',
          width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 30,
        }}
      >
        <Delete_Modal_Reusable_Build
          closeDeleteModal={closeDeleteModal}
          onPress={onPress}
          color={color}
          title={title}
          sub_title={sub_title}
          firstText={firstText}
          secondText={secondText}
          info_icon={info_icon}
          titleColor={titleColor}
        />
      </Slide_From_Down_Modal>
    );
  }
);

export default Delete_Reusable_Modal;
