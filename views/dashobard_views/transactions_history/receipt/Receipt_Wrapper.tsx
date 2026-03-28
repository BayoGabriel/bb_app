import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React, { ReactNode } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

interface Reciept_Wrapper {
  children: ReactNode;
}

const Reciept_Wrapper = ({ children }: Reciept_Wrapper) => {
  return (
    <View style={styles.container}>
      <View style={styles.containerWrapper}>
        <View style={styles.containerTop}>
          <View style={{ width: 130 }}>
            <Image
              //   source={IMAGES.TextualBoldSwitch}
              style={styles.containerTopLogo}
            />
          </View>

          <Text style={styles.containerTopTitle}>Transaction Receipt</Text>
        </View>

        <View>{children}</View>
      </View>

      <View style={styles.containerBottom}>
        <View style={styles.containerBottomTop}>
          <App_Text
            title={'Customer support'}
            style={styles.containerBottomTopTitle}
          />

          <App_Text
            title={'support@boldswitch.ng'}
            style={styles.containerBottomTopDescription}
          />
        </View>

        <View style={styles.containerBottomBottom}>
          <App_Text
            title={
              'Upgrade your lifestyle with BoldSwitch! Experience zero transfer fees, seamless bill payments, instant low-collateral loans, savings options, virtual services, and much more.'
            }
            style={styles.containerBottomBottomTitle}
          />
        </View>
      </View>
    </View>
  );
};

export default Reciept_Wrapper;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 18,
  },

  containerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  containerTopLogo: {
    width: '100%',
    height: 40,
    objectFit: 'contain',
  },

  containerTopTitle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS?.lightBlack,
  },

  containerWrapper: {
    gap: 14,
  },

  containerBottom: {
    width: '100%',
  },

  containerBottomTop: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 3,
  },

  containerBottomTopTitle: {
    fontSize: SIZES.majorSmall,
    fontWeight: '400',
    color: COLORS?.lightBlack,
  },

  containerBottomTopDescription: {
    fontSize: SIZES.xSmall,
    fontWeight: '500',
    color: COLORS?.Primary,
  },

  containerBottomBottom: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    borderTopWidth: 0.908,
    borderStyle: 'dashed',
    borderTopColor: COLORS.brandDarkColorWinner,
  },

  containerBottomBottomTitle: {
    textAlign: 'center',
    fontSize: SIZES.majorSmall,
    color: COLORS.steelBlue,
    fontWeight: '400',
  },
});
