import BottomSheet from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import Face_Pay_And_Description_Build from '../modal_builder/Face_Pay_And_Description_Build';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Face_Pay_And_Description_Modal = forwardRef<BottomSheet, any>(
  ({ extraction_details }, ref) => {
    return (
      <Slide_From_Down_Modal
        ref={ref}
        size={['90%']}
        indicator_slide="close"
        enableDynamicSizing={false}
        enableOverDrag={false}
        enablePanDownToClose={false}
        modalStyle={{
          alignSelf: 'center',
          // width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 15,
        }}
      >
        <Face_Pay_And_Description_Build
          extraction_details={extraction_details}
        />
      </Slide_From_Down_Modal>
    );
  },
);

export default Face_Pay_And_Description_Modal;
