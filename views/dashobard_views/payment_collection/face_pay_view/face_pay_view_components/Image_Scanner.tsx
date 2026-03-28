import { Overlay_Circle } from '@/components/overlay/Shape_Overlay';
import App_Text from '@/components/ui/Text';
import { face_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/face_pay_styles';
import { scanner_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_and_pay_styles';
import { image_scanner_props } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import Account_Image_Tab from './Account_Image_Tab';

const Image_Scanner = ({ onCapture }: image_scanner_props) => {
  const { width } = useWindowDimensions();

  return (
    <Fragment>
      <Overlay_Circle />

      <View style={[scanner_styles.topWrapper, { width }]}>
        <Account_Image_Tab />
      </View>

      <View style={[face_pay_styles.buttonWrapper, { width, gap: 50 }]}>
        <View
          style={{
            alignItems: 'center',
            marginBottom: 12,
            height: 20,
          }}
        >
          <App_Text
            title="Capture the face within the frame to pay"
            style={face_pay_styles.text_stater}
          />
        </View>

        <View style={{ alignItems: 'center', width: '100%', gap: 8 }}>
          {/* <View
            style={{
              width: '80%'
            }}
          >
            <Zoom_Slider zoom={zoom} setZoom={setZoom} />
          </View> */}

          <Pressable onPress={onCapture}>
            <View style={scanner_styles.buttonWrapperIndicator} />
          </Pressable>
        </View>
      </View>
    </Fragment>
  );
};

export default Image_Scanner;
