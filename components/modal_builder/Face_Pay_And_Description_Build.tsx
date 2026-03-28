import { privacy_first_layout_modal_styles } from '@/styles/components_styles/widget_styles/privacy_modal_styles';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';
import Document_Details_List from '../widget/Document_Details_List';

const Face_Pay_And_Description_Build = ({ extraction_details }: any) => {
  return (
    <Fragment>
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        style={privacy_first_layout_modal_styles.ComponentStyle}
      >
        <View style={privacy_first_layout_modal_styles.allContent}>
          <View style={privacy_first_layout_modal_styles.top_container}>
            <App_Text
              title="Snap & Pay: How It Works"
              style={privacy_first_layout_modal_styles.top_title}
            />
          </View>

          <View>
            <Document_Details_List data={extraction_details} />
          </View>
        </View>
      </BottomSheetScrollView>
    </Fragment>
  );
};

export default Face_Pay_And_Description_Build;
