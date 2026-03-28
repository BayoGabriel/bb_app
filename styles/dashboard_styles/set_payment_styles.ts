import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { Platform } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

export const set_payment_styles = ScaledSheet.create({
  parentStyle: {
    backgroundColor: COLORS.white,
    flex: 1,
  },

  contentWrapper: {
    flex: 1,
    position: 'relative',
  },

  contentWrapperView: {
    position: 'relative',
    // borderWidth: 1
  },

  body: {
    flex: 1,
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    paddingBottom: '20@ms',
    paddingHorizontal: '20@ms',
    // borderWidth: 1
  },

  parent: {
    paddingVertical: '40@ms',
    width: '100%',
    backgroundColor: COLORS.white,
    paddingHorizontal: '20@ms',
  },

  topContentsContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
    paddingVertical: 20,
    marginBottom: '15@ms',
  },

  inputRow: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0,
    marginBottom: '15@ms',
  },

  bottomInputRow: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16@s',
    marginBottom: '15@ms',
  },

  nairaStyle: {
    margin: 0,
    padding: 0,
    fontSize: SIZES.maxLarge,
    marginTop: -9,
  },

  input: {
    marginBottom: '7@ms',
    paddingHorizontal: '3@ms',
    fontSize: SIZES.maxLarge,
    fontWeight: '600',
  },

  unselectedInputColor: {
    color: COLORS.inputDefaultColor,
  },

  selectedInputColor: {
    color: COLORS.midnightBlue,
  },

  selectedMuchInputColor: {
    color: COLORS.steelBlue,
  },

  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  descriptionTitle: {
    color: COLORS.lightBlack,
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    // lineHeight: '22@ms'
  },

  switchIconBg: {
    backgroundColor: COLORS.currencyBg,
  },
  switchDetails: {
    alignItems: 'center',
    gap: '10@ms',
    backgroundColor: COLORS.silverCloud,
    borderRadius: '20@s',
    paddingVertical: '5@ms',
    marginBottom: '20@ms',
    paddingHorizontal: '10@ms',
  },

  containerStyle: {
    gap: '30@ms',
  },

  containerStyleAdv: {
    paddingHorizontal: '20@ms',
    gap: '30@ms',
  },

  profileImageStyle: {
    width: '40@ms',
    height: '40@ms',
  },

  headerTextStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  numberStyle: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  bottomWrapper: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    paddingHorizontal: '20@ms',
  },

  remarkStyle: {
    backgroundColor: COLORS.Secondary,
    width: '100%',
    borderRadius: 100,
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyLigthText,
    paddingHorizontal: '19@ms',
    paddingVertical: Platform.OS === 'android' ? '10@ms' : '13@ms',
  },

  imageStyle: {
    width: '40@ms',
    height: '40@ms',
    borderRadius: 200,
  },

  imageStyleAlt: {
    width: '40@ms',
    height: '40@ms',
    borderRadius: 200,
  },

  balanceStyleAmount: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },
});
