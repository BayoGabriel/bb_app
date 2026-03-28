import { PROFILE_SELFIE_MASK } from '@/assets';
import { qr_code_styles } from '@/styles/dashboard_styles/payment_collection_styles/qr_code_styles';
import { BlurView } from 'expo-blur';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import QRCodeStyled from 'react-native-qrcode-styled';

const Qr_Code = ({
  data,
  isBlurred,
}: {
  data: string;
  isBlurred?: boolean;
}) => {
  return (
    <View style={[qr_code_styles.container]}>
      <QRCodeStyled
        data={data}
        style={{
          backgroundColor: 'white',
          width: '100%',
          height: '100%',
          filter: isBlurred ? `blur(0px)` : `blur(35px)`,
        }}
        padding={10}
        // pieceSize={8}
        // backgroundImage={
        //   <Image
        //     source={PROFILE_SELFIE_MASK}
        //     style={qr_code_styles.logo}
        //     resizeMode="contain"
        //   />
        // }
        logo={{
          onLayout() {
            return (
              <Image
                source={PROFILE_SELFIE_MASK}
                style={qr_code_styles.logo}
                resizeMode="contain"
              />
            );
          },
        }}
      />

      <BlurView
        intensity={!isBlurred ? 29 : 0}
        tint="light"
        blurReductionFactor={90}
        style={[qr_code_styles.blur, StyleSheet.absoluteFill]}
      />

      {!isBlurred && (
        <View
          style={[
            qr_code_styles.blur,
            StyleSheet.absoluteFillObject,
            { backgroundColor: 'rgba(255,255,255,0.65)' },
          ]}
        />
      )}
    </View>
  );
};

export default Qr_Code;
