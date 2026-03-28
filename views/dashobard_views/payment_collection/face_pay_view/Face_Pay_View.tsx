import face_pay_model from '@/api/models/dashboard_model/collect_payment_model/face_pay_model';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { face_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/face_pay_styles';
import { scanner_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_and_pay_styles';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { CameraView } from 'expo-camera';
import React, { Fragment, useEffect } from 'react';
import {
  Alert,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import Image_Scanner from './face_pay_view_components/Image_Scanner';

const Face_Pay_View = () => {
  const { height } = useWindowDimensions();

  const isFocused = useIsFocused();

  const { zoom, setZoom, cameraRef, howItWorksModalRef, handle_take_picture } =
    face_pay_model();

  useEffect(() => {
    const timer = setTimeout(() => {
      setZoom(0);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Fragment>
      <Body_Container
        navTitle="Pay with Face"
        scroll={false}
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.main_advanced_Container_Style}
        customView={
          <TouchableOpacity
            onPress={() => howItWorksModalRef.current?.expand()}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name={'alert-circle-outline'}
              size={24}
              color={COLORS.draftColor}
            />
          </TouchableOpacity>
        }
        custom={true}
        children={
          <View style={[face_pay_styles.container, { height }]}>
            <View style={[scanner_styles.containerWrapper, { height }]}>
              {/* {isFocused && ( */}
              <CameraView
                ref={cameraRef}
                facing="back"
                style={{
                  width: '100%',
                  height: '100%',
                }}
                //onMountError={e => Alert.alert(e.message)}
                zoom={zoom}
                active={isFocused}
                onMountError={(error) => {
                  Alert.alert(
                    'Camera Error',
                    error?.message || 'Something went wrong',
                  );
                }}
              ></CameraView>
              {/* )} */}
            </View>

            <Image_Scanner onCapture={handle_take_picture} />
          </View>
        }
      />
    </Fragment>
  );
};

export default Face_Pay_View;
